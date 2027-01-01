// Building blocks used by every practice screen.

import { button, el } from "../lib/dom.js";
import { TARGET } from "../lib/lookup.js";
import { MISTAKES, adviceFor } from "../lib/mistakes.js";
import { shuffle } from "../lib/score.js";
import { addAttempt, changeSettings, getAttempts } from "../lib/store.js";
import { stopSpeaking } from "../lib/speech.js";
import { guideFor } from "../content/guides.js";

const $ = (id) => document.getElementById(id);

// ---------- Screen and clean-up ----------

let cleanups = [];

/** Runs when the current exercise ends or another screen opens. */
export const onLeave = (fn) => cleanups.push(fn);

/** Stops timers, sound and recording, and returns a token that turns false on the next call. */
export function newScreen() {
  const old = cleanups;
  cleanups = [];
  for (const fn of old) fn();
  stopSpeaking();
  const screen = { current: true };
  onLeave(() => (screen.current = false));
  return screen;
}

/** Replaces the exercise on screen. */
export function show(...nodes) {
  $("view").replaceChildren(...nodes);
  $("lookup").hidden = true;
}
export const add = (...nodes) => $("view").append(...nodes);
export const go = (mode) => (location.hash = mode);

export function actions(...nodes) {
  const row = el("div", "actions");
  row.append(...nodes);
  return row;
}

export function translated(tag, className, text) {
  const node = el(tag, className, text);
  node.lang = TARGET.code;
  return node;
}

export function bullets(items, className = "") {
  const list = el("ul", className);
  list.append(...items.map((item) => {
    const li = el("li");
    li.append(item);
    return li;
  }));
  return list;
}

export function details(title, ...nodes) {
  const box = el("details");
  box.append(el("summary", "", title), ...nodes);
  return box;
}

/** Shows the meaning of a word below the exercise. */
export function openLookup(word) {
  const card = lookupCard(word);
  $("lookup").replaceChildren(card);
  $("lookup").hidden = false;
  $("lookup").scrollIntoView({ block: "nearest" });
}

function lookupCard(word) {
  const card = el("iframe", "lookup-card");
  card.src = `popup.html?word=${encodeURIComponent(word)}`;
  card.title = `Meaning of ${word}`;
  return card;
}

/** A word in a list. A click shows its meaning under it, and another click hides it. */
export function lookupButton(word) {
  const node = button(word, () => {
    const row = node.closest("li");
    const wasOpen = row.querySelector(".lookup-card");
    closeLookup();
    if (wasOpen) return;
    const card = lookupCard(word);
    row.append(card);
    node.setAttribute("aria-expanded", "true");
    card.scrollIntoView({ block: "nearest" });
  }, "word");
  node.setAttribute("aria-expanded", "false");
  return node;
}

/** Closes the open card and puts the focus back on its word. */
export function closeLookup() {
  $("lookup").hidden = true;
  const card = document.querySelector("#view .lookup-card");
  if (!card) return;
  const word = card.closest("li").querySelector(".word");
  word.setAttribute("aria-expanded", "false");
  card.remove();
  word.focus();
}

/** Endless items in random order, without repeats until all have been used. */
export function deck(items) {
  let left = [];
  return () => {
    if (!left.length) left = shuffle(items);
    return left.pop();
  };
}

// ---------- Guide ----------

export function guideContent(guide) {
  const box = el("div", "guide-body");
  const pair = el("div", "dos");
  for (const [title, items] of [["Do", guide.dos], ["Don't", guide.donts]]) {
    const column = el("div");
    column.append(el("h3", "", title), bullets(items));
    pair.append(column);
  }
  box.append(el("p", "", guide.what), el("p", "hint", guide.scoring), pair);
  if (guide.examples) {
    const list = el("ul", "examples");
    for (const [wrong, right, why] of guide.examples) {
      const item = el("li");
      const no = el("p", "no");
      no.append(el("span", "tag", "Mistake"), " ", wrong);
      const yes = el("p", "yes");
      yes.append(el("span", "tag", "Better"), " ", right);
      item.append(no, yes, el("p", "hint", why));
      list.append(item);
    }
    box.append(el("h3", "", "Common mistakes"), list);
  }
  if (guide.improve) box.append(el("h3", "", "How to improve"), el("p", "", guide.improve));
  return box;
}

/** The guide for a task, open until the first attempt has been made. */
export async function guideBox(task) {
  const box = details("How to do this well", guideContent(guideFor(task)));
  box.open = !(await getAttempts()).some((a) => a.task === task);
  return box;
}

// ---------- Exam timing ----------

export function timingSwitch(settings, explanation, onChange) {
  const label = el("label", "switch");
  const input = el("input");
  input.type = "checkbox";
  input.checked = settings.timed;
  input.addEventListener("change", async () => {
    await changeSettings({ timed: input.checked });
    onChange();
  });
  const text = el("span");
  text.append(el("strong", "", "Exam timing"), ` ${explanation}`);
  label.append(input, text);
  return label;
}

const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** Counts down in `node`. Resolves to true at zero, or false if stopped first. */
export function countdown(node, seconds, label) {
  const end = Date.now() + seconds * 1000;
  let finish;
  const done = new Promise((resolve) => (finish = resolve));
  const tick = () => {
    const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    node.textContent = `${label} ${clock(left)}`;
    node.classList.toggle("ending", left <= 10 && seconds > 30);
    if (!left) stop(true);
  };
  const timer = setInterval(tick, 200);
  const stop = (reachedZero = false) => {
    clearInterval(timer);
    finish(reachedZero);
  };
  onLeave(() => stop(false));
  tick();
  return { done, stop: () => stop(false) };
}

export function timerNode() {
  const node = el("p", "timer");
  node.setAttribute("role", "timer");
  return node;
}

// ---------- Questions with options ----------

/** Option buttons that mark the answer once, then call onAnswer(wasCorrect, chosen). */
export function choices(options, answer, lang, onAnswer) {
  const box = el("div", "options");
  const buttons = shuffle(options).map((option) =>
    button(option, (event) => {
      const correct = option === answer;
      for (const b of buttons) {
        b.disabled = true;
        if (b.textContent === answer) b.classList.add("right");
      }
      if (!correct) event.currentTarget.classList.add("wrong");
      onAnswer(correct, option);
    }, "option"),
  );
  for (const b of buttons) b.lang = lang;
  box.append(...buttons);
  return box;
}

export function feedback(...nodes) {
  const box = el("div", "feedback");
  box.setAttribute("role", "status");
  box.append(...nodes);
  return box;
}

// ---------- Explaining a compared answer ----------

const WORDS_SHOWN = 12;

function listMistakes(type, items) {
  const pairs = ["ending", "spelling", "replaced"].includes(type);
  const names = items.slice(0, WORDS_SHOWN).map((m) => (pairs ? `“${m.word}” became “${m.got}”` : `“${m.word}”`));
  const more = items.length - names.length;
  return names.join(", ") + (more ? ` and ${more} more` : "");
}

/** Groups mistakes by kind, each with what to do about it. */
function explainMistakes(mistakes, task) {
  const groups = Map.groupBy(mistakes, (m) => m.type);
  return [...groups].sort(([, a], [, b]) => b.length - a.length).map(([type, items]) => {
    const box = el("div", "mistake");
    box.append(
      el("h3", "", MISTAKES[type].label),
      el("p", "", listMistakes(type, items)),
      el("p", "hint", adviceFor(type, task)),
    );
    return box;
  });
}

/** Shows a dictation or speaking answer and saves the attempt. */
export function resultNodes(task, result, answer, options) {
  addAttempt({ task, ...result });
  return comparisonNodes(task, result, answer, options);
}

/** Score, marked sentence and explanations for a dictation or speaking answer. */
export function comparisonNodes(task, result, answer, { spoken, score }) {
  const line = el("p", "marked");
  for (const { text, plain, ok } of result.words) {
    const word = ok ? el("span", "ok", text) : button(text, () => openLookup(plain));
    if (!ok) word.title = "See the meaning";
    line.append(word, " ");
  }
  const nodes = [el("p", "score", score), line];
  if (result.correct < result.total) nodes.push(el("p", "hint", "Click an underlined word to see its meaning and save it."));
  nodes.push(el("p", "answer", `${spoken ? "You said" : "You typed"}: ${answer || "nothing"}`));
  if (result.mistakes.length) nodes.push(...explainMistakes(result.mistakes, task));
  else nodes.push(el("p", "", "No mistakes. Well done."));
  return nodes;
}
