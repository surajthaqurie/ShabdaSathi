import { QUESTIONS_URL } from "./config.js";
import { button, el } from "./dom.js";
import { changeSettings } from "./store.js";

/** Explains what leaves the computer, and asks for agreement before anything is sent. */
export function consentPanel(onAgree) {
  const panel = el("section", "consent");
  const list = el("ul");
  for (const [what, where] of [
    ["Words you look up", "go to dictionaryapi.dev for the English meaning, and to Google Translate or MyMemory for Nepali."],
    ["Your voice", "goes to your browser's own speech service while the microphone is on. We don't record it."],
    ...(QUESTIONS_URL ? [["New mock tests", "are downloaded from ShabdaSathi's website about once a day. Nothing about you or your results is sent."]] : []),
    ["Everything else", "stays on this computer: saved words, practice results and your writing."],
  ]) {
    const item = el("li");
    item.append(el("strong", "", what), ` ${where}`);
    list.append(item);
  }
  const privacy = el("a", "", "Privacy policy");
  privacy.href = chrome.runtime.getURL("privacy.html");
  privacy.target = "_blank";
  const row = el("div", "actions");
  row.append(button("Agree and continue", async () => {
    await changeSettings({ agreed: true });
    onAgree();
  }, "primary"), privacy);
  panel.append(el("h2", "", "Before you start"), list, row);
  return panel;
}
