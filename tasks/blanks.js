import { BLANKS } from "../content/bank.js";
import { button, el } from "../lib/dom.js";
import { addAttempt } from "../lib/store.js";
import { actions, add, choices, deck, feedback, guideBox, newScreen, show } from "./shared.js";

const TASK = "blanks";
const next = deck(BLANKS);
let answered = 0;
let right = 0;

async function ask() {
  const screen = newScreen();
  const guide = await guideBox(TASK);
  if (!screen.current) return;
  const [sentence, answer, wrong, phrase] = next();
  const prompt = el("p", "prompt", sentence.replace("___", "_____"));
  show(
    guide,
    el("p", "progress", answered ? `${right} of ${answered} correct so far` : "Choose one word"),
    prompt,
    choices([answer, ...wrong], answer, "en", (correct, chosen) => {
      answered++;
      if (correct) right++;
      addAttempt({ task: TASK, correct: Number(correct), total: 1, mistakes: correct ? [] : [{ type: "blank", word: phrase }] });
      prompt.textContent = sentence.replace("___", answer);
      const again = button("Next", ask, "primary");
      const why = correct ? [] : [el("p", "", `“${chosen}” doesn't go with the words around the gap.`)];
      add(feedback(el("p", "score", correct ? "Correct" : "Not this time"), ...why, el("p", "", `Remember: ${phrase}`), actions(again)));
      again.focus();
    }),
  );
}

export default { label: "Fill in the blanks", intro: "Choose the word that fits. These use words that often appear together.", show: ask };
