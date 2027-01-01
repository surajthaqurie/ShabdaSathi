import { button, el } from "../lib/dom.js";
import { MISTAKES, adviceFor } from "../lib/mistakes.js";
import { getAttempts } from "../lib/store.js";
import { actions, go, newScreen, openLookup, show } from "./shared.js";

const TASKS = {
  read: "Read aloud", repeat: "Repeat sentence", summary: "Summarize written text",
  essay: "Write essay", blanks: "Fill in the blanks", dictation: "Write from dictation",
};
const WORD_TYPES = ["missed", "ending", "spelling", "replaced"];
const DAYS = 30;
const RECENT = 5;

const average = (attempts) => {
  const total = attempts.reduce((sum, a) => sum + a.total, 0);
  return total ? Math.round((100 * attempts.reduce((sum, a) => sum + a.correct, 0)) / total) : 0;
};
const mostCommon = (values) => {
  const counts = new Map();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1]);
};

async function showProgress() {
  const screen = newScreen();
  const attempts = (await getAttempts()).filter((a) => Date.now() - a.at < DAYS * 24 * 60 * 60 * 1000);
  if (!screen.current) return;
  if (!attempts.length) {
    show(
      el("p", "", "Nothing here yet. Do a few exercises, and your most common mistakes will be listed here with how to fix them."),
      actions(button("Start with dictation", () => go("dictation"), "primary"), button("Read the guide", () => go("guide"), "secondary")),
    );
    return;
  }

  const nodes = [];
  const all = attempts.flatMap((a) => a.mistakes.map((m) => ({ ...m, task: a.task })));
  const types = mostCommon(all.map((m) => m.type)).slice(0, 3);
  if (types.length) {
    nodes.push(el("h2", "section", "Work on these first"));
    for (const [type, count] of types) {
      const [task] = mostCommon(all.filter((m) => m.type === type).map((m) => m.task))[0];
      const box = el("div", "mistake");
      box.append(
        el("h3", "", `${MISTAKES[type].label}: ${count} ${count === 1 ? "time" : "times"}`),
        el("p", "", adviceFor(type, task)),
        actions(button(`Practice: ${TASKS[task]}`, () => go(task), "secondary")),
      );
      nodes.push(box);
    }
  }

  const words = mostCommon(all.filter((m) => m.word && !m.word.includes(" ") && WORD_TYPES.includes(m.type)).map((m) => m.word.toLowerCase())).slice(0, 12);
  if (words.length) {
    const chips = el("div", "chips");
    chips.append(...words.map(([word, count]) => button(count > 1 ? `${word} (${count})` : word, () => openLookup(word), "chip")));
    nodes.push(el("h2", "section", "Words you get wrong"), el("p", "hint", "Click a word to see its meaning, hear it and save it."), chips);
  }

  const table = el("table");
  const head = el("tr");
  head.append(...["Exercise", "Done", `Last ${RECENT}`, "Before that"].map((t) => el("th", "", t)));
  table.append(head);
  for (const [task, name] of Object.entries(TASKS)) {
    const mine = attempts.filter((a) => a.task === task);
    if (!mine.length) continue;
    const row = el("tr");
    const before = mine.slice(0, -RECENT);
    row.append(el("td", "", name), el("td", "", String(mine.length)), el("td", "", `${average(mine.slice(-RECENT))}%`), el("td", "", before.length ? `${average(before)}%` : "Not enough yet"));
    table.append(row);
  }
  nodes.push(el("h2", "section", "Your results"), table,
    el("p", "hint", "Correct words or answers. For writing, the share of checks passed. These are not PTE scores."));
  show(...nodes);
}

export default { label: "My mistakes", intro: `What you get wrong most often in the last ${DAYS} days, and how to fix it.`, show: showProgress };
