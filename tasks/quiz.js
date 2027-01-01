import { STARTER_WORDS } from "../content/bank.js";
import { button, el } from "../lib/dom.js";
import { TARGET } from "../lib/lookup.js";
import { shuffle } from "../lib/score.js";
import { speak } from "../lib/speech.js";
import { getSaved, isDue, recordAnswer } from "../lib/store.js";
import { actions, add, choices, feedback, go, newScreen, lookupButton, show, translated } from "./shared.js";

const QUIZ_LENGTH = 10;

async function showQuiz() {
  const screen = newScreen();
  const saved = (await getSaved()).filter((s) => s.translation);
  if (!screen.current) return;
  if (!saved.length) {
    show(
      el("p", "", "Save some words first, then come back to be quizzed on them."),
      actions(button("Go to My words", () => go("words"), "primary")),
    );
    return;
  }

  const due = saved.filter(isDue);
  if (due.length) return askQuestions(shuffle(due).slice(0, QUIZ_LENGTH), saved);
  show(
    el("p", "", "Nothing to review right now. You can still practice early."),
    actions(button("Practice anyway", () => askQuestions(shuffle(saved).slice(0, QUIZ_LENGTH), saved), "primary")),
  );
}

function askQuestions(questions, saved) {
  const missed = [];

  const ask = (index) => {
    const screen = newScreen();
    if (index === questions.length) return showResult(questions.length, missed);
    const item = questions[index];
    const [from, to] = Math.random() < 0.5 ? ["word", "translation"] : ["translation", "word"];
    const lang = (field) => (field === "translation" ? TARGET.code : "en");

    // Wrong options: other words whose meaning differs, topped up from the academic list.
    const wrong = new Set();
    for (const other of [...shuffle(saved), ...shuffle(STARTER_WORDS)]) {
      if (wrong.size === 3) break;
      if (other.word.toLowerCase() !== item.word.toLowerCase() && other.translation !== item.translation) wrong.add(other[to]);
    }

    const prompt = el("p", "big-word", item[from]);
    prompt.lang = lang(from);
    show(
      el("p", "progress", `Question ${index + 1} of ${questions.length}`),
      prompt,
      choices([item[to], ...wrong], item[to], lang(to), async (correct) => {
        if (!correct) missed.push(item);
        speak(item.word);
        await recordAnswer(item.word, correct);
        if (!screen.current) return;
        const next = button(index + 1 === questions.length ? "See result" : "Next", () => ask(index + 1), "primary");
        const box = feedback(el("p", "score", correct ? "Correct" : "Not this time"));
        if (item.definition) box.append(el("p", "", `${item.word}: ${item.definition}`));
        box.append(actions(next));
        add(box);
        next.focus();
      }),
    );
  };
  ask(0);
}

function showResult(total, missed) {
  const list = el("ul", "word-list");
  list.append(...missed.map((item) => {
    const row = el("li");
    const word = lookupButton(item.word);
    word.append(translated("span", "meaning", item.translation));
    row.append(word);
    return row;
  }));
  show(
    el("p", "big-word", `${total - missed.length} of ${total} correct`),
    el("p", "hint", missed.length ? "Look at these again:" : "All of these will come back later for review."),
    list,
    actions(button("New quiz", showQuiz, "primary"), button("My words", () => go("words"), "secondary")),
  );
}

export default {
  label: "Word quiz",
  intro: "Choose the right meaning. Words you get right come back after longer and longer gaps.",
  show: showQuiz,
};
