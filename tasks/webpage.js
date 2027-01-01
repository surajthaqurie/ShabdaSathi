// Practice with the article from a web page: fill in the blanks, read aloud, and hard words.

import { hardWords, makeBlanks, toPassages } from "../lib/article.js";
import { button, el } from "../lib/dom.js";
import { gapsOf, scoreItem } from "../lib/exam.js";
import { getArticle } from "../lib/pagetext.js";
import { loadSpeller } from "../lib/spelling.js";
import { addAttempt, getSaved } from "../lib/store.js";
import { buildItem } from "./mock-items.js";
import { review } from "./mock-report.js";
import { actions, lookupButton, newScreen, onLeave, show, timerNode } from "./shared.js";
import { readAloudText } from "./speaking.js";

const LABEL = "Practice with a web page";
const INTRO = "Turn an English article that you like into practice.";
const MODES = { blanks: "Fill in the blanks", read: "Read aloud", words: "Hard words" };

let mode = "blanks";
let index = 0;
let article = null;
let passages = [];

async function open() {
  const screen = newScreen();
  article = await getArticle();
  if (!screen.current) return;
  passages = article ? toPassages(article.paragraphs) : [];
  index = 0;
  if (passages.length) draw();
  else showHelp();
}

function showHelp() {
  const list = el("ol", "plain");
  list.append(
    el("li", "", "Open an English article, for example a news story or a Wikipedia page."),
    el("li", "", "Click the ShabdaSathi icon in the toolbar."),
    el("li", "", "Choose “Practice with this page”."),
  );
  const box = el("section", "how");
  box.append(el("h2", "", "How it works"), list);
  show(
    box,
    el("p", "hint", "To practice with one part of a page, select a few sentences first."),
    el("p", "hint", "ShabdaSathi reads the page only when you click. The article stays in this browser and is forgotten when you close it."),
  );
}

function draw() {
  ({ blanks: showBlanks, read: showRead, words: showWords })[mode]();
}

function goTo(place) {
  index = (place + passages.length) % passages.length;
  draw();
  scrollTo(0, 0);
}

/** The article, the three exercises, and the passage number. */
function header() {
  const source = el("p", "article-title", article.title);
  source.append(el("span", "", article.host));
  const tabs = el("div", "tabs");
  tabs.setAttribute("role", "group");
  tabs.setAttribute("aria-label", "Exercise");
  for (const [key, name] of Object.entries(MODES)) {
    const tab = button(name, () => {
      mode = key;
      draw();
    });
    tab.setAttribute("aria-pressed", String(key === mode));
    tabs.append(tab);
  }
  if (mode === "words" || passages.length === 1) return [source, tabs];
  const steps = el("div", "passage-steps");
  steps.append(
    el("span", "progress", `Passage ${index + 1} of ${passages.length}`),
    button("Previous", () => goTo(index - 1), "secondary"),
    button("Next", () => goTo(index + 1), "secondary"),
  );
  return [source, tabs, steps];
}

async function showBlanks() {
  const screen = newScreen();
  const speller = await loadSpeller();
  if (!screen.current) return;
  const item = makeBlanks(passages[index], passages.filter((_, i) => i !== index), speller);
  if (!item) return show(...header(), el("p", "", "This passage has too few suitable words for gaps. Try the next one, or read it aloud."));

  const check = button("Check", () => {}, "primary");
  const { nodes, run } = buildItem(item, { screen, next: check, timer: timerNode(), voice: 0 });
  show(...header(), el("p", "hint", "Click a word to put it in the next gap, or drag it. Click a gap to empty it."), ...nodes, actions(check));

  const response = await run();
  if (!screen.current) return;
  const score = scoreItem(item, response, speller);
  const wrong = gapsOf(item.text).filter((_, i) => !score.right[i]);
  addAttempt({ task: "blanks", correct: score.got, total: score.of, mistakes: wrong.map(([word]) => ({ type: "blank", word })) });
  const result = el("h2", "section", `${score.got} of ${score.of} correct`);
  result.setAttribute("role", "status");
  show(
    ...header(), result, ...review(item, response, score),
    el("p", "hint", "The green words are from the article. The gaps are made automatically, so sometimes another word could fit too."),
    actions(
      ...(passages.length > 1 ? [button("Next passage", () => goTo(index + 1), "primary")] : []),
      button("New gaps in this passage", draw, "secondary"),
    ),
  );
}

function showRead() {
  readAloudText(passages[index], {
    before: header,
    note: "Names and numbers may be written differently from the article, and then count as errors.",
    onNext: () => goTo(index + 1),
  });
}

async function showWords() {
  const screen = newScreen();
  const speller = await loadSpeller();
  const words = hardWords(article.paragraphs, speller);
  const rows = words.map(({ word, sentence }) => {
    const row = el("li");
    const mark = el("span", "due");
    row.append(lookupButton(word), mark, el("p", "definition", sentence));
    return { word, row, mark };
  });
  const list = el("ul", "word-list");
  list.append(...rows.map(({ row }) => row));
  const markSaved = async () => {
    const saved = new Set((await getSaved()).map((s) => s.word.toLowerCase()));
    for (const { word, mark } of rows) mark.textContent = saved.has(word) ? "Saved" : "";
  };
  // The Save button is inside the card with the meaning.
  const update = ({ saved }) => saved && markSaved();
  chrome.storage.local.onChanged.addListener(update);
  onLeave(() => chrome.storage.local.onChanged.removeListener(update));
  await markSaved();
  if (!screen.current) return;
  show(...header(), el("p", "hint", words.length ? "Click a word to see its Nepali meaning, hear it and save it." : "This article has no difficult words. Try a harder one."), list);
}

export default { label: LABEL, intro: INTRO, show: open };
