// Summarize written text and Write essay.

import { ESSAYS, SUMMARIES } from "../content/writing-tasks.js";
import { button, el } from "../lib/dom.js";
import { adviceFor } from "../lib/mistakes.js";
import { loadSpeller } from "../lib/spelling.js";
import { addAttempt, getDraft, getSettings, saveDraft } from "../lib/store.js";
import { checkEssay, checkSummary, countWords } from "../lib/writing.js";
import { actions, bullets, countdown, details, guideBox, newScreen, onLeave, show, timerNode, timingSwitch } from "./shared.js";

const NOTE = "These checks follow fixed rules. They can miss mistakes or question correct English, and they can't judge your ideas, so this is not a PTE score.";

/** Everything the checks found in a piece of writing. `model` shows a good answer. */
export function writingReport(result, task, model) {
  const box = el("div", "feedback");
  box.setAttribute("role", "status");

  for (const { name, got, of, note } of result.marks) {
    box.append(el("p", "score", `${name}: ${got} of ${of}`));
    if (note) box.append(el("p", "hint", note));
  }

  const todo = result.checks.filter((c) => !c.ok);
  const done = result.checks.filter((c) => c.ok);
  if (todo.length) box.append(el("h3", "", "Improve these first"), bullets(todo.map((c) => c.text), "todo"));

  if (result.issues.length) {
    const list = el("ul", "examples");
    for (const { text, fix, why } of result.issues) {
      const row = el("li");
      const no = el("p", "no");
      no.append(el("span", "tag", "You wrote"), " ", text);
      row.append(no);
      if (fix) {
        const yes = el("p", "yes");
        yes.append(el("span", "tag", "Try"), " ", fix);
        row.append(yes);
      }
      row.append(el("p", "hint", why));
      list.append(row);
    }
    box.append(el("h3", "", `Language to check (${result.issues.length})`), list);
    const types = [...new Set(result.issues.map((i) => i.type))];
    box.append(el("h3", "", "How to avoid these mistakes"), bullets(types.map((t) => adviceFor(t, task))));
  } else {
    box.append(el("p", "", "No language mistakes found by these checks."));
  }

  if (result.ideas.length) {
    box.append(el("h3", "", "Main ideas in the text"), bullets(result.ideas.map(({ idea, ok }) => `${ok ? "Found" : "Not found"}: ${idea}`)));
  }
  if (done.length) box.append(el("h3", "", "What you did well"), bullets(done.map((c) => c.text), "done"));
  box.append(model, el("p", "hint", NOTE));
  return box;
}

/** One finished piece of writing, as an entry for My mistakes. */
export function writingAttempt(task, result) {
  const failed = result.checks.filter((c) => !c.ok);
  return {
    task,
    correct: result.checks.length - failed.length,
    total: result.checks.length,
    mistakes: [
      ...failed.map(({ type }) => ({ type, word: "" })),
      ...result.issues.map(({ type, text, fix }) => ({ type, word: type === "spelling" && fix ? fix.split(" or ")[0] : text })),
    ],
  };
}

function writingTask({ task, label, intro, items, minutes, rows, limit, check, question, model }) {
  let startTimed = false;
  let draft = null; // { id, texts }: the open topic, and the unfinished answer for each topic
  const keepDraft = () => saveDraft(task, draft);

  async function open() {
    const screen = newScreen();
    const [settings, guide, speller, stored] = await Promise.all([getSettings(), guideBox(task), loadSpeller(), getDraft(task)]);
    if (!screen.current) return;
    draft ??= { id: items[0].id, texts: {}, ...stored };
    const item = items.find((i) => i.id === draft.id) ?? items[0];
    const nextItem = () => {
      draft.id = items[(items.indexOf(item) + 1) % items.length].id;
      keepDraft();
      open();
    };

    const timing = timingSwitch(settings, `${minutes} minutes, then your answer is checked.`, open);
    const topic = el("p", "progress", `${items.indexOf(item) + 1} of ${items.length}: ${item.title}`);
    if (settings.timed && !startTimed) {
      show(guide, timing, topic,
        el("p", "", `The ${task === "essay" ? "question" : "text"} and the clock appear when you start.${draft.texts[item.id] ? " You begin with an empty page, and your earlier answer to this topic is replaced." : ""}`),
        actions(
          button("Start", () => {
            startTimed = true;
            open();
          }, "primary"),
          button("Another topic", nextItem, "secondary"),
        ));
      return;
    }
    const timed = startTimed;
    startTimed = false;
    if (timed) guide.open = false;

    const input = el("textarea", "long");
    input.rows = rows;
    input.setAttribute("aria-label", "Your answer");
    input.spellcheck = false; // the test doesn't check spelling for you
    input.value = timed ? "" : (draft.texts[item.id] ?? "");

    const count = el("p", "progress");
    const report = el("div");
    let saving;
    const update = () => {
      const words = countWords(input.value);
      count.textContent = `${words} ${words === 1 ? "word" : "words"} (${limit})`;
    };
    input.addEventListener("input", () => {
      update();
      draft.texts[item.id] = input.value;
      clearTimeout(saving);
      saving = setTimeout(keepDraft, 400);
    });
    onLeave(() => {
      clearTimeout(saving);
      keepDraft();
    });

    const timer = timerNode();
    const clock = timed ? countdown(timer, minutes * 60, "Time left") : null;
    clock?.done.then((timeUp) => timeUp && screen.current && finish(true));

    const checkButton = button("Check my answer", () => finish(false), "primary");
    const other = button("Another topic", nextItem, "secondary");
    const row = actions(checkButton, other);

    function finish(timeUp) {
      if (!countWords(input.value)) {
        if (timeUp) timer.textContent = "Time is up, and nothing was written.";
        input.focus();
        return;
      }
      clock?.stop();
      timer.textContent = timeUp ? "Time is up. Here is what you wrote." : "";
      input.readOnly = true;
      row.remove();
      const result = check(input.value, item, speller);
      addAttempt(writingAttempt(task, result));
      report.replaceChildren(writingReport(result, task, model(item)), actions(
        button("Edit and check again", () => {
          input.readOnly = false;
          report.replaceChildren();
          input.after(count, row);
          input.focus();
        }, "primary"),
        button("Next topic", nextItem, "secondary"),
      ));
      report.scrollIntoView({ block: "start", behavior: "smooth" });
    }

    show(guide, ...(timed ? [] : [timing]), topic, question(item), timer, input, count, row, report);
    update();
  }

  return { label, intro, show: () => ((startTimed = false), open()) };
}

export const paragraphs = (text, className) => text.split("\n\n").map((p) => el("p", className, p));

export const summary = writingTask({
  task: "summary", label: "Summarize written text", items: SUMMARIES, minutes: 10, rows: 5, limit: "5 to 75, one sentence", check: checkSummary,
  intro: "Read the text and write its main ideas in one sentence.",
  question: (item) => {
    const box = el("div", "source");
    box.append(...paragraphs(item.text, ""));
    return box;
  },
  model: (item) => details("See one good answer", el("p", "", item.sample)),
});

export const essay = writingTask({
  task: "essay", label: "Write essay", items: ESSAYS, minutes: 20, rows: 16, limit: "200 to 300 is best", check: checkEssay,
  intro: "Write an essay that answers the question, with reasons and examples.",
  question: (item) => el("p", "prompt", item.prompt),
  model: (item) => details("See a plan and one good answer", bullets(item.plan), ...paragraphs(item.sample, "sample")),
});
