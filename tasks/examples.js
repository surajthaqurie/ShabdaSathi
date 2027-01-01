// A guided example for every question type: how to handle it, a try with exam timing, then the answer explained.

import EXAMPLES from "../content/examples.js";
import { consentPanel } from "../lib/consent.js";
import { button, el } from "../lib/dom.js";
import { scoreItem } from "../lib/exam.js";
import { askForMicrophone, canListen, speechError } from "../lib/speech.js";
import { loadSpeller } from "../lib/spelling.js";
import { getSettings } from "../lib/store.js";
import { TYPES, buildItem } from "./mock-items.js";
import { review } from "./mock-report.js";
import { actions, go, newScreen, show, timerNode } from "./shared.js";

const LABEL = "Question examples";
const INTRO = "One example of every PTE Academic question. Learn the steps, try the question, then see a good answer, a weak answer and the reasons.";

const ALL = EXAMPLES.parts.flatMap((part) => part.items.map((item, i) => ({ part, item, number: i + 1, path: `${part.id}-${item.type}` })));

/** The address of the example for a question type, such as "examples/reading-reorder". */
export const exampleFor = (partName, typeName) => {
  const found = ALL.find(({ part, item }) => part.name === partName && TYPES[item.type].name.toLowerCase() === typeName.toLowerCase());
  return found && `examples/${found.path}`;
};

function showList() {
  show(...EXAMPLES.parts.flatMap((part) => {
    const list = el("div", "answers");
    list.append(...ALL.filter((q) => q.part === part).map((q) => button(TYPES[q.item.type].name, () => go(`examples/${q.path}`), "secondary row")));
    return [el("h2", "section", part.name), list];
  }));
}

function steps(item) {
  const box = el("section", "how");
  const list = el("ol", "plain");
  list.append(...item.steps.map((s) => el("li", "", s)));
  box.append(el("h2", "", "How to handle it"), list);
  return box;
}

function showExample(question) {
  const { item, part, number } = question;
  const screen = newScreen();
  const type = TYPES[item.type];
  document.title = `${type.name} example | ShabdaSathi`;
  document.getElementById("title").textContent = type.name;
  document.getElementById("intro").textContent = type.how;
  const message = el("p", "hint error");
  const start = button("Try it", async () => {
    if (!(await getSettings()).agreed) return screen.current && show(consentPanel(() => showExample(question)));
    if (type.answer) {
      if (!canListen) return (message.textContent = "This browser doesn't support speech recognition. Use Chrome for speaking questions.");
      const problem = await askForMicrophone();
      if (problem) return (message.textContent = speechError(problem));
    }
    if (screen.current) tryIt(question);
  }, "primary");
  show(
    steps(item),
    actions(start, button("Show the answer", () => showAnswer(question, null), "secondary"), button("All examples", () => go("examples"), "secondary")),
    message,
    el("p", "hint", `${part.name}, question type ${number} of ${part.items.length}. The clock works as in the test.`),
  );
  scrollTo(0, 0);
}

async function tryIt(question) {
  const screen = newScreen();
  const timer = timerNode();
  const next = button("Check my answer", () => {}, "primary");
  const { nodes, run } = buildItem(question.item, { screen, next, timer, voice: question.number });
  show(steps(question.item), timer, ...nodes, actions(next, button("Stop", () => showExample(question), "secondary")));
  const response = await run();
  if (screen.current) showAnswer(question, response);
}

/** `response` is null when the person went straight to the answer. */
async function showAnswer(question, response) {
  const screen = newScreen();
  const speller = await loadSpeller();
  if (!screen.current) return;
  const { item } = question;
  const following = ALL[ALL.indexOf(question) + 1];
  const nodes = [];
  if (response === null) nodes.push(el("h2", "section", "The question and its answer"), ...review(item, null, scoreItem(item, null, speller), { example: true }));
  else {
    const score = scoreItem(item, response, speller);
    nodes.push(el("h2", "section", `Your answer: ${score.got} of ${score.of}`), ...review(item, response, score));
  }
  const [answer, why] = item.weak;
  const weak = el("section", "how");
  weak.append(el("h2", "", "A typical weak answer"), el("p", "no", answer), el("p", "", why));
  nodes.push(weak, actions(
    ...(following ? [button(`Next: ${TYPES[following.item.type].name}`, () => go(`examples/${following.path}`), "primary")] : []),
    button(response === null ? "Try it" : "Try again", () => showExample(question), "secondary"),
    button("All examples", () => go("examples"), "secondary"),
  ));
  show(...nodes);
  scrollTo(0, 0);
}

export default {
  label: LABEL,
  intro: INTRO,
  show() {
    const question = ALL.find((q) => q.path === location.hash.split("/")[1]);
    if (question) showExample(question);
    else showList();
  },
};
