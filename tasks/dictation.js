import { SENTENCES } from "../content/bank.js";
import { button, el } from "../lib/dom.js";
import { compare } from "../lib/score.js";
import { speak, stopSpeaking } from "../lib/speech.js";
import { loadSpeller } from "../lib/spelling.js";
import { getSettings } from "../lib/store.js";
import { actions, add, countdown, deck, feedback, guideBox, newScreen, resultNodes, show, timerNode, timingSwitch } from "./shared.js";

const TASK = "dictation";
const WAIT = 3;
const next = deck(SENTENCES);

async function ask() {
  const screen = newScreen();
  const [settings, guide, speller] = await Promise.all([getSettings(), guideBox(TASK), loadSpeller()]);
  if (!screen.current) return;
  const sentence = next();

  const input = el("textarea");
  input.rows = 2;
  input.placeholder = "Type the sentence";
  input.setAttribute("aria-label", "Type the sentence");
  input.spellcheck = false; // the test doesn't check spelling for you
  input.autocomplete = "off";

  const check = button("Check", () => {
    const answer = input.value.trim();
    if (!answer) return input.focus();
    stopSpeaking();
    input.readOnly = true;
    checkRow.remove();
    const result = compare(sentence, answer, { isWord: speller.isWord });
    const again = button("Next sentence", ask, "primary");
    add(feedback(
      ...resultNodes(TASK, result, answer, { spoken: false, score: `${result.correct} of ${result.total} marks` }),
      actions(again, button("Hear it again", () => speak(sentence, 1), "secondary")),
    ));
    again.focus();
  }, "primary");
  const checkRow = actions(check);
  input.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || event.isComposing) return;
    event.preventDefault();
    if (!input.readOnly) check.click();
  });

  const timing = timingSwitch(settings, "You hear the sentence only once.", ask);
  if (!settings.timed) {
    show(
      guide, timing,
      actions(button("Play sentence", () => speak(sentence, 1), "secondary"), button("Play slowly", () => speak(sentence, 0.7), "secondary")),
      input, checkRow,
    );
    return;
  }

  const timer = timerNode();
  const start = button("Start", async () => {
    guide.open = false;
    startRow.replaceWith(timer, input, checkRow);
    input.focus();
    if (!(await countdown(timer, WAIT, "The sentence starts in").done)) return;
    timer.textContent = "Listen";
    const played = await speak(sentence, 1);
    if (!screen.current || input.readOnly) return;
    timer.textContent = played ? "Type the sentence. There is no separate limit, but in the test the listening time keeps running." : "The sentence couldn't be played. Check your sound, then choose another voice in Settings.";
  }, "primary");
  const startRow = actions(start);
  show(guide, timing, startRow);
}

export default { label: "Write from dictation", intro: "Listen to a sentence and type exactly what you hear.", show: ask };
