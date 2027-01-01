import { button, el } from "../lib/dom.js";
import { askForMicrophone, englishVoices, speak, speechError } from "../lib/speech.js";
import { changeSettings, deleteEverything, getSaved, getSettings } from "../lib/store.js";
import { QUESTIONS_URL } from "../lib/config.js";
import { allTests, getLastCheck, updateTests } from "../lib/tests.js";
import { isAllowed, turnOff, turnOn } from "../lib/webpages.js";
import { backupControl, download } from "./backup.js";
import { actions, newScreen, show } from "./shared.js";

const ACCENTS = { "en-US": "American", "en-GB": "British", "en-AU": "Australian", "en-IN": "Indian" };

function section(title, text, ...nodes) {
  const box = el("section", "setting");
  box.append(el("h2", "", title), el("p", "hint", text), ...nodes);
  return box;
}

function picker(label, options, value, onChange) {
  const select = el("select");
  select.setAttribute("aria-label", label);
  for (const [id, name] of options) {
    const option = el("option", "", name);
    option.value = id;
    select.append(option);
  }
  select.value = value;
  select.addEventListener("change", () => onChange(select.value));
  return select;
}

/** Turns word lookup on web pages on or off. Also used on the welcome screen. */
export async function webPagesControl() {
  const row = actions();
  const draw = async (message = "") => {
    const on = await isAllowed();
    row.replaceChildren(
      button(on ? "Turn off" : "Turn on", async () => {
        if (on) await turnOff();
        else if (!(await turnOn())) return draw("Chrome's permission is needed for this.");
        draw(on ? "" : "Refresh the pages you already have open.");
      }, on ? "secondary" : "primary"),
      el("span", "hint", message || (on ? "On. Select a word on a page, then click the red अ button." : "Off")),
    );
  };
  await draw();
  return row;
}

export function microphoneControl() {
  const message = el("span", "hint");
  return actions(button("Allow microphone", async () => {
    const problem = await askForMicrophone();
    message.textContent = problem ? speechError(problem) : "The microphone is ready.";
  }, "secondary"), message);
}

const UPDATE_MESSAGES = {
  offline: "ShabdaSathi's website can't be reached right now. Check your connection, or try again later.",
  broken: "Some new tests couldn't be downloaded. ShabdaSathi will try again later.",
  outdated: "The newest tests need a newer version of ShabdaSathi. Chrome updates it by itself, usually within a few days.",
};

/** How many mock tests there are, when ShabdaSathi last looked for new ones, and a button to look now. */
async function testsControl() {
  const status = el("p", "backup-status");
  status.setAttribute("role", "status");
  const describe = async () => {
    const [tests, { checkedAt }] = await Promise.all([allTests(), getLastCheck()]);
    const when = checkedAt ? ` Last checked on ${new Date(checkedAt).toLocaleString("en", { day: "numeric", month: "long", hour: "numeric", minute: "2-digit" })}.` : "";
    return `You have ${tests.filter((t) => !t.retired).length} mock tests.${when}`;
  };
  const check = button("Check now", async () => {
    check.disabled = true;
    status.textContent = "Checking…";
    const { status: result, added } = await updateTests({ force: true });
    const news = added ? `${added} new mock ${added === 1 ? "test" : "tests"} added. ` : result === "ok" ? "No new tests. " : "";
    status.textContent = `${news}${UPDATE_MESSAGES[result] ?? (await describe())}`;
    check.disabled = false;
  }, "secondary");
  status.textContent = await describe();
  const box = el("div");
  box.append(actions(check), status);
  return box;
}

// Quotes every cell, and stops spreadsheets from running text that looks like a formula.
const csvCell = (value) => `"${String(value ?? "").replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;

async function downloadWords() {
  const rows = (await getSaved()).map((s) => [s.word, s.translation, s.definition]);
  const csv = [["English", "Nepali", "Meaning"], ...rows].map((r) => r.map(csvCell).join(",")).join("\r\n");
  // The mark at the start makes Excel read Nepali letters correctly.
  download("shabdasathi-words.csv", "text/csv", "\ufeff", csv);
}

async function showSettings() {
  const screen = newScreen();
  // Chrome loads its voice list a moment after the page opens.
  if (!englishVoices().length) {
    await Promise.race([
      new Promise((resolve) => speechSynthesis.addEventListener("voiceschanged", resolve, { once: true })),
      new Promise((resolve) => setTimeout(resolve, 800)),
    ]);
  }
  const [settings, webPages, backup, newTests] = await Promise.all([getSettings(), webPagesControl(), backupControl(), testsControl()]);
  if (!screen.current) return;

  const voices = [["", "Browser's choice"], ["mix", "A different accent each time"], ...englishVoices().map((v) => [v.voiceURI, `${v.name} (${v.lang})`])];
  const voice = picker("Voice", voices, settings.voice, async (value) => {
    await changeSettings({ voice: value });
    setTimeout(() => speak("This is how sentences will sound."), 100);
  });
  if (voice.selectedIndex === -1) voice.value = "";

  const privacy = el("a", "", "Privacy policy");
  privacy.href = "privacy.html";
  const licenses = el("a", "", "Licenses");
  licenses.href = "licenses.html";

  const erase = button("Delete all my data", () => {
    eraseRow.replaceChildren(
      el("span", "", "Delete your words, results, writing and settings? This can't be undone."),
      button("Delete everything", async () => {
        await deleteEverything();
        location.hash = "welcome";
        location.reload(); // forget what this page still holds in memory
      }, "primary"),
      button("Cancel", () => eraseRow.replaceChildren(erase), "secondary"),
    );
  }, "secondary");
  const eraseRow = actions(erase);

  show(
    section("Look up words on web pages", "Chrome will ask for permission to read the sites you visit. ShabdaSathi uses it only to notice the word you select. Nothing is sent until you click the button.", webPages),
    section("Voice", "The voice for words and sentences. PTE uses different accents, so a mix is good practice.", voice),
    section("Your English", "The accent the microphone listens for. Choose the one closest to yours.",
      picker("Your English", Object.entries(ACCENTS), settings.accent, (accent) => changeSettings({ accent }))),
    section("Microphone", "Needed for speaking a word, Read aloud and Repeat sentence.", microphoneControl()),
    ...(QUESTIONS_URL && settings.agreed ? [section("New mock tests", "About once a day, ShabdaSathi looks for new tests and downloads them by itself. They also work without internet.", newTests)] : []),
    section("Backup", "Your words, results and writing are only in this browser. Save them in a file to keep them safe, or to move them to another computer.", backup),
    section("Word list", "Your words as a table for Excel or Google Sheets. To keep or move your progress, use a backup instead.", actions(button("Download my words", downloadWords, "secondary"))),
    section("Delete my data", "Removes everything that ShabdaSathi keeps in this browser. Save a backup first if you may need it again.", eraseRow),
    section("About", "ShabdaSathi is an independent study tool. It is not connected with or approved by Pearson. PTE Academic is a trademark of Pearson.", actions(privacy, licenses)),
  );
}

export default { label: "Settings", intro: "", show: showSettings };
