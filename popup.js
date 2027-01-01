import { isEnglish, toPassages } from "./lib/article.js";
import { consentPanel } from "./lib/consent.js";
import { button, el } from "./lib/dom.js";
import { TARGET, cleanQuery, define, translateLines, translateWord } from "./lib/lookup.js";
import { readOpenTab, setArticle } from "./lib/pagetext.js";
import { canListen, listen, speak, speechError } from "./lib/speech.js";
import { cacheLookup, getCached, getSaved, getSettings, isDue, isSaved, removeWord, saveWords } from "./lib/store.js";

const RECENT_LIMIT = 12;
const $ = (id) => document.getElementById(id);

let latestLookup = 0; // lets a newer lookup overrule one still loading
let current = { word: "", audio: "", translation: "", definition: "" };
let listening = null;

// ---------- Lookup ----------

async function lookUp(text, heard = []) {
  const word = cleanQuery(text);
  if (!word) return;
  const id = ++latestLookup;
  const isStale = () => id !== latestLookup;

  $("query").value = word;
  $("result").hidden = true;
  $("home").hidden = true;
  showStatus(`Looking up “${word}”…`);

  const cached = await getCached(word);
  if (isStale()) return;
  if (cached) {
    showStatus("");
    render(word, cached.entry, cached.translation, false);
    fillTranslatedLines(cached.lines);
    showHeard(heard);
    saveRecent(word, cached.translation.text);
    return;
  }

  const [entryResult, translationResult] = await Promise.allSettled([define(word), translateWord(word)]);
  if (isStale()) return;

  const entry = entryResult.value ?? null;
  let translation = translationResult.value ?? null;
  // Unknown words come back unchanged, which is not a translation.
  if (translation?.text.toLowerCase() === word.toLowerCase()) translation = null;

  if (!entry && !translation) {
    const offline = entryResult.status === "rejected" || translationResult.status === "rejected";
    showStatus(
      offline
        ? "Couldn't reach the dictionary. Check your connection and try again."
        : `No meaning found for “${word}”. Check the spelling or say it again.`,
      true,
    );
    showHeard(heard);
    return;
  }

  showStatus("");
  render(word, entry, translation, entryResult.status === "rejected");
  showHeard(heard);
  saveRecent(word, translation?.text ?? "");

  const definitions = entry?.parts.flatMap((p) => p.definitions.map((d) => d.text)) ?? [];
  const lines = definitions.length ? await translateLines(definitions).catch(() => null) : [];
  if (isStale()) return;
  fillTranslatedLines(lines);
  // Keep only complete results, so a temporary failure isn't remembered.
  if (translation && lines && entryResult.status === "fulfilled") cacheLookup({ word, entry, translation, lines });
}

function fillTranslatedLines(lines) {
  document.querySelectorAll("#parts .translated-line").forEach((node, i) => {
    if (lines?.[i]) node.textContent = lines[i];
    else node.remove();
  });
}

function render(word, entry, translation, dictionaryFailed) {
  current = {
    word,
    audio: entry?.audio ?? "",
    translation: translation?.text ?? "",
    definition: entry?.parts[0]?.definitions[0]?.text ?? "",
  };
  $("save").hidden = !entry && !translation;
  isSaved(word).then(showSaved);
  $("word").textContent = word;
  $("ipa").textContent = entry?.ipa ?? "";

  $("translation").hidden = !translation;
  $("translated").textContent = translation?.text ?? "";
  $("roman").textContent = translation?.roman ?? "";
  $("others").textContent = translation?.others.join(", ") ?? "";

  const note = !entry
    ? dictionaryFailed
      ? "The English dictionary didn't respond, so only the translation is shown."
      : "The English dictionary doesn't have this, so only the translation is shown."
    : !translation
      ? `No ${TARGET.nativeName} translation available right now.`
      : "";
  $("note").textContent = note;
  $("note").hidden = !note;

  $("parts").replaceChildren(...(entry?.parts ?? []).map(renderPart));
  $("synonym-words").replaceChildren(...(entry?.synonyms ?? []).map((s) => wordChip(s)));
  $("synonyms").hidden = !entry?.synonyms.length;
  $("credit").textContent = [
    entry && "Definitions: Wiktionary, CC BY-SA 3.0.",
    translation && `Nepali: machine translation by ${translation.service}. It can be wrong.`,
  ].filter(Boolean).join(" ");
  $("result").hidden = false;
  window.scrollTo(0, 0);
}

function renderPart({ partOfSpeech, definitions }) {
  const section = el("section", "part");
  const list = el("ol");
  for (const d of definitions) {
    const item = el("li");
    const translated = el("p", "translated-line");
    translated.lang = TARGET.code;
    item.append(el("p", "", d.text), translated);
    if (d.example) item.append(el("p", "example", `“${d.example}”`));
    list.append(item);
  }
  section.append(el("h2", "", partOfSpeech), list);
  return section;
}

// Other things the microphone may have heard, for words that sound alike.
function showHeard(alternatives) {
  $("heard-words").replaceChildren(
    ...alternatives.map((alt) => wordChip(alt, alternatives.filter((a) => a !== alt).concat(current.word))),
  );
  $("heard").hidden = !alternatives.length;
  if (alternatives.length && $("result").hidden) {
    // Nothing was found for the first guess, so the other guesses are all there is to show.
    render($("query").value, null, null, false);
    $("note").hidden = true;
  }
}

function wordChip(word, heard = []) {
  return button(word, () => lookUp(word, heard), "chip");
}

function showStatus(message, isError = false) {
  $("status").textContent = message;
  $("status").hidden = !message;
  $("status").classList.toggle("error", isError);
}

// ---------- Pronunciation ----------

async function playPronunciation() {
  const { word, audio } = current;
  if (audio) {
    try {
      await new Audio(audio).play();
      return;
    } catch {
      // The recording is missing or blocked: use the computer's voice.
    }
  }
  speak(word);
}

// ---------- Saving ----------

async function toggleSaved() {
  const { word, translation, definition } = current;
  if (await isSaved(word)) await removeWord(word);
  else await saveWords([{ word, translation, definition }]);
  showSaved(await isSaved(word));
}

function showSaved(saved) {
  $("save").setAttribute("aria-pressed", String(saved));
  $("save").textContent = saved ? "Saved" : "Save";
}

// ---------- Microphone ----------

async function toggleMic() {
  if (listening) {
    listening.stop();
    return;
  }
  if (!canListen) {
    showStatus("This browser doesn't support speech recognition. Type the word instead.", true);
    return;
  }
  // Browsers don't show the microphone prompt inside a popup, so ask in a tab the first time.
  const permission = await navigator.permissions.query({ name: "microphone" });
  if (permission.state !== "granted") {
    openPermissionPage();
    return;
  }

  latestLookup++; // drop any lookup still loading
  $("query").value = "";
  $("result").hidden = true;
  $("home").hidden = true;
  setListening(true);

  listening = listen({ onText: (text) => ($("query").value = text) });
  const { guesses, error } = await listening.done;
  listening = null;
  setListening(false);

  const words = [...new Set(guesses.map((g) => cleanQuery(g).toLowerCase()))].filter(Boolean);
  if (words.length) lookUp(words[0], words.slice(1));
  else if (error === "not-allowed") openPermissionPage();
  else if (error !== "aborted") showStatus(speechError(error), true);
}

function setListening(on) {
  $("mic").setAttribute("aria-pressed", String(on));
  showStatus(on ? "Listening. Say one word." : "");
}

function openPermissionPage() {
  chrome.tabs.create({ url: chrome.runtime.getURL("permission.html") });
  window.close();
}

// ---------- Recent words ----------

const loadRecent = async () => (await chrome.storage.local.get({ recent: [] })).recent;

async function saveRecent(word, translation) {
  const others = (await loadRecent()).filter((r) => r.word.toLowerCase() !== word.toLowerCase());
  await chrome.storage.local.set({ recent: [{ word, translation }, ...others].slice(0, RECENT_LIMIT) });
}

async function showHome() {
  const [recent, saved] = await Promise.all([loadRecent(), getSaved()]);
  const due = saved.filter(isDue).length;
  $("due").textContent = due ? `${due} ${due === 1 ? "word" : "words"} to review` : "";

  $("recent-words").replaceChildren(
    ...recent.map(({ word, translation }) => {
      const row = button("", () => lookUp(word));
      const translated = el("span", "", translation);
      translated.lang = TARGET.code;
      row.append(el("span", "", word), translated);
      const item = el("li");
      item.append(row);
      return item;
    }),
  );
  $("recent").hidden = !recent.length;
  $("home").hidden = false;
  if (!recent.length) showStatus("Click the microphone and say a word, or type one and press Enter.");
}

// ---------- Practice with the open page ----------

async function practiceWithPage() {
  const article = await readOpenTab();
  const problem = !article
    ? "Chrome doesn't let extensions read this page. Open an article, then try again."
    : !toPassages(article.paragraphs).length
      ? "There isn't enough text here. Open an article, or select a few sentences first."
      : !isEnglish(article.paragraphs)
        ? "This page doesn't seem to be in English. Open an English article, then try again."
        : "";
  if (problem) return showStatus(problem, true);
  await setArticle(article);
  await chrome.tabs.create({ url: chrome.runtime.getURL("practice.html#page") });
  window.close();
}

// ---------- Setup ----------

for (const id of ["translated", "others"]) $(id).lang = TARGET.code;
$("search").addEventListener("submit", (event) => {
  event.preventDefault();
  listening?.abort();
  lookUp($("query").value);
});
$("query").addEventListener("input", () => {
  if ($("query").value || listening) return;
  latestLookup++;
  $("result").hidden = true;
  showStatus("");
  showHome();
});
$("mic").addEventListener("click", toggleMic);
$("listen").addEventListener("click", playPronunciation);
$("save").addEventListener("click", toggleSaved);
$("practice").addEventListener("click", () => chrome.tabs.create({ url: chrome.runtime.getURL("practice.html") }));
$("use-page").addEventListener("click", practiceWithPage);
$("clear").addEventListener("click", async () => {
  await chrome.storage.local.remove("recent");
  showHome();
});

// With ?word=, this page is the card shown on web pages and in practice: one result, no search box.
const cardWord = new URLSearchParams(location.search).get("word");
if (cardWord) {
  document.body.classList.add("card");
  addEventListener("keydown", (event) => event.key === "Escape" && parent.postMessage("shabdasathi:close", "*"));
}

const start = () => (cardWord ? lookUp(cardWord) : showHome());
if ((await getSettings()).agreed) {
  start();
} else {
  // Nothing may be sent before the person agrees.
  $("search").hidden = true;
  const panel = consentPanel(() => {
    panel.remove();
    $("search").hidden = false;
    start();
  });
  document.body.prepend(panel);
}
