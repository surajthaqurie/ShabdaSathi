import { consentPanel } from "../lib/consent.js";
import { button, el } from "../lib/dom.js";
import { getSettings } from "../lib/store.js";
import { restoreControl } from "./backup.js";
import { microphoneControl, webPagesControl } from "./settings.js";
import { actions, go, newScreen, show } from "./shared.js";

function step(title, text, ...nodes) {
  const box = el("section", "setting");
  box.append(el("h2", "", title), el("p", "hint", text), ...nodes);
  return box;
}

async function showWelcome() {
  const screen = newScreen();
  const [settings, webPages] = await Promise.all([getSettings(), webPagesControl()]);
  if (!screen.current) return;
  if (!settings.agreed) return show(consentPanel(showWelcome));
  show(
    step("Look up a word", "Click the ShabdaSathi icon in the toolbar, then say or type an English word. If you can't see the icon, open the puzzle piece menu and pin it."),
    step("Turn on the microphone", "Needed to say words and for the speaking exercises.", microphoneControl()),
    step("Look up words on web pages", "Optional. Chrome will ask for permission to read the sites you visit. ShabdaSathi uses it only to notice the word you select.", webPages),
    step("Practice for PTE", "Read how each question is marked, then practice and see your mistakes explained.",
      actions(button("Open the PTE guide", () => go("guide"), "primary"), button("Get academic words", () => go("words"), "secondary"))),
    step("Used ShabdaSathi before?", "If you saved a backup on another computer or browser, bring back your words and results.", restoreControl()),
  );
}

export default { label: "Welcome to ShabdaSathi", intro: "English words with Nepali meanings, and practice for the PTE exam.", show: showWelcome };
