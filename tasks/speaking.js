// Read aloud and Repeat sentence.

import { PASSAGES, SENTENCES } from "../content/bank.js";
import { consentPanel } from "../lib/consent.js";
import { button, el } from "../lib/dom.js";
import { compare, repeatSentenceContent, splitWords } from "../lib/score.js";
import { askForMicrophone, beep, canListen, listen, speak, speechError, stopSpeaking } from "../lib/speech.js";
import { getSettings } from "../lib/store.js";
import { actions, countdown, deck, feedback, guideBox, newScreen, onLeave, resultNodes, show, timerNode, timingSwitch } from "./shared.js";

const NOTE = "This compares words only. It can't judge your pronunciation or fluency, and your browser may mishear a word or quietly correct one, so it is not a PTE score.";
const READ_PREPARE = 35; // the test gives 30 to 40 seconds
const REPEAT_WAIT = 3;
const REPEAT_ANSWER = 15;
// The test gives more time for longer texts. 60 words get about 40 seconds.
const readingTime = (text) => Math.max(15, Math.round(splitWords(text).length * 0.67));

/**
 * `before` gives nodes to show above the exercise, and `onNext` replaces the next text from the deck.
 */
function speakingTask({ task, label, intro, texts, visible, timing, note = "", before = () => [], onNext }) {
  const next = deck(texts);
  const forward = () => (onNext ?? ask)();

  const score = (result) => {
    if (task === "repeat") return `Content: about ${repeatSentenceContent(result)} of 3 (${result.correct} of ${result.total} words)`;
    const errors = result.mistakes.length;
    return `${errors} ${errors === 1 ? "error" : "errors"} in ${result.total} words`;
  };

  async function ask() {
    const screen = newScreen();
    const [settings, guide] = await Promise.all([getSettings(), guideBox(task)]);
    if (!screen.current) return;
    if (!canListen) return show(el("p", "error", "This browser doesn't support speech recognition. Use Chrome for this exercise."));
    if (!settings.agreed) return show(consentPanel(ask));

    const text = next();
    if (onNext) guide.open = false; // the article comes first
    const passage = el("p", "passage", text);
    const status = el("p", "hint");
    status.setAttribute("role", "status");
    const output = el("div");
    const fail = (code) => {
      status.className = "hint error";
      status.textContent = speechError(code);
    };

    /** Records until stopped, then shows the result. Returns false when nothing was heard. */
    let session = null;
    onLeave(() => session?.abort());
    const record = async () => {
      output.replaceChildren();
      status.className = "hint";
      status.textContent = "Recording. Speak now.";
      session = listen({ long: true });
      const { guesses, error } = await session.done;
      session = null;
      if (!screen.current) return false;
      status.textContent = "";
      if (!guesses.length) {
        fail(error);
        return false;
      }
      const result = compare(text, guesses[0], { spoken: true });
      output.replaceChildren(feedback(...resultNodes(task, result, guesses[0], { spoken: true, score: score(result) }), el("p", "hint", [note, NOTE].filter(Boolean).join(" "))));
      return true;
    };

    const timingBox = timingSwitch(settings, timing, ask);
    if (settings.timed) showTimed();
    else showFree();

    function showFree() {
      const players = visible
        ? [button("Hear an example", () => speak(text, 0.95), "secondary")]
        : [button("Play sentence", () => speak(text, 1), "secondary"), button("Play slowly", () => speak(text, 0.7), "secondary")];
      const skip = button("Skip", forward, "secondary");
      const recordButton = button("Record", async () => {
        if (session) return session.stop();
        stopSpeaking(); // so the microphone doesn't pick it up
        for (const b of players) b.disabled = true;
        recordButton.textContent = "Stop";
        await record();
        for (const b of players) b.disabled = false;
        recordButton.textContent = "Record again";
        skip.textContent = "Next";
      }, "primary");
      show(...before(), guide, timingBox, ...(visible ? [passage] : []), actions(...players), actions(recordButton, skip), status, output);
    }

    function showTimed() {
      const timer = timerNode();
      const row = actions(button("Start", run, "primary"));
      show(...before(), guide, timingBox, row, status, output);

      async function run() {
        const problem = await askForMicrophone();
        if (!screen.current) return;
        if (problem) return fail(problem);
        status.textContent = "";
        guide.open = false;
        row.replaceChildren();
        row.before(timer, ...(visible ? [passage] : []));

        if (!(await countdown(timer, visible ? READ_PREPARE : REPEAT_WAIT, visible ? "Prepare. Recording starts in" : "The sentence starts in").done)) return;
        if (!visible) {
          timer.textContent = "Listen";
          const played = await speak(text, 1);
          if (!screen.current) return;
          if (!played) {
            timer.textContent = "";
            row.replaceChildren(button("Try another", ask, "primary"));
            status.className = "hint error";
            status.textContent = "The sentence couldn't be played. Check your sound, then choose another voice in Settings.";
            return;
          }
        }
        await beep();
        if (!screen.current) return;

        const limit = countdown(timer, visible ? readingTime(text) : REPEAT_ANSWER, "Recording. Time left");
        limit.done.then((timeUp) => timeUp && session?.stop());
        row.replaceChildren(button("Finish", () => session?.stop(), "secondary"));
        await record();
        if (!screen.current) return;
        limit.stop();
        timer.textContent = "";
        row.replaceChildren(button("Next", forward, "primary"));
      }
    }
  }

  return { label, intro, show: ask };
}

const READ = {
  task: "read", label: "Read aloud", visible: true,
  intro: "Read the text aloud and see which words were not heard correctly.",
  timing: "35 seconds to prepare, then one recording.",
};
export const readAloud = speakingTask({ ...READ, texts: PASSAGES });
/** Read aloud with one given text. */
export const readAloudText = (text, options) => speakingTask({ ...READ, texts: [text], ...options }).show();
export const repeatSentence = speakingTask({
  task: "repeat", label: "Repeat sentence", texts: SENTENCES, visible: false,
  intro: "Listen to a sentence, then say it back.",
  timing: "You hear the sentence once, then have 15 seconds.",
});
