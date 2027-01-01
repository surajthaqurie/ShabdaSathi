// Question screens for the mock test. Times follow Pearson's test format pages.

import { button, el } from "../lib/dom.js";
import { drawChart } from "../lib/chart.js";
import { gapsOf, parseGaps, spokenText, transcriptWords } from "../lib/exam.js";
import { shuffle, splitWords } from "../lib/score.js";
import { beep, listen, speak, speechError } from "../lib/speech.js";
import { countWords } from "../lib/writing.js";
import { countdown, onLeave } from "./shared.js";

// wait: seconds before the recording plays. prepare and answer: seconds before and while the microphone is on.
export const TYPES = {
  intro: { name: "Personal introduction", how: "Read the prompt, then speak. This is not marked.", prepare: 25, answer: 30 },
  read: { name: "Read aloud", how: "Look at the text. When the microphone opens, read it aloud.", prepare: 35, answer: (i) => Math.max(15, Math.round(splitWords(i.text).length * 0.67)) },
  repeat: { name: "Repeat sentence", how: "You will hear a sentence. Repeat it exactly.", wait: 3, answer: 15 },
  image: { name: "Describe image", how: "Study the image. When the microphone opens, describe it in detail.", prepare: 25, answer: 40 },
  lecture: { name: "Retell lecture", how: "You will hear a lecture. Retell it in your own words.", wait: 3, prepare: 10, answer: 40 },
  short: { name: "Answer short question", how: "You will hear a question. Answer with one or a few words.", wait: 3, answer: 10 },
  discussion: { name: "Summarize group discussion", how: "You will hear three people. Summarize what they say.", wait: 3, prepare: 10, answer: 120 },
  situation: { name: "Respond to a situation", how: "Read and listen to the situation. Then say what you would say.", wait: 3, prepare: 10, answer: 40 },
  summary: { name: "Summarize written text", how: "Read the text and summarize it in one sentence of 5 to 75 words.", minutes: 10, rows: 5 },
  essay: { name: "Write essay", how: "Write 200 to 300 words about the question.", minutes: 20, rows: 16 },
  dropdown: { name: "Fill in the blanks (dropdown)", how: "Choose the right word for each gap." },
  chooseMany: { name: "Multiple choice, multiple answers", how: "Choose all the correct answers. Wrong choices lose marks.", wait: 7 },
  reorder: { name: "Reorder paragraph", how: "Put the sentences in the right order. Drag them, or use the arrows." },
  dragGaps: { name: "Fill in the blanks (drag and drop)", how: "Drag a word into each gap, or click the word and it goes into the next gap. Click a gap to empty it." },
  chooseOne: { name: "Multiple choice, single answer", how: "Choose the correct answer.", wait: 5 },
  spokenSummary: { name: "Summarize spoken text", how: "Listen, then write a summary of 50 to 70 words.", wait: 5, minutes: 10, rows: 6 },
  typeGaps: { name: "Fill in the blanks (type in)", how: "Listen and type the missing words.", wait: 7 },
  pickSummary: { name: "Highlight correct summary", how: "Listen, then choose the paragraph that summarizes the recording best.", wait: 10 },
  missingWord: { name: "Select missing word", how: "The end of the recording is replaced by a beep. Choose the missing words.", wait: 7 },
  wrongWords: { name: "Highlight incorrect words", how: "Follow the text and click the words that are different from the recording.", wait: 10 },
  dictation: { name: "Write from dictation", how: "You will hear a sentence once. Type it exactly.", wait: 5 },
};

const isSpoken = (item) => Boolean(TYPES[item.type].answer);
const hasAudio = (item) => Boolean(item.audio || item.lines || ["repeat", "short", "situation", "typeGaps", "wrongWords", "dictation"].includes(item.type));

/**
 * Builds one question. Returns { nodes, run }: run() plays and records, and resolves to the answer.
 * `next` is the Next button, `timer` the clock line, `voice` a number that picks the speaker.
 */
export function buildItem(item, { screen, next, timer, voice }) {
  const type = TYPES[item.type];
  const status = el("p", "hint");
  status.setAttribute("role", "status");
  const clicked = new Promise((resolve) => next.addEventListener("click", resolve, { once: true }));

  async function play() {
    next.disabled = true;
    if (!(await countdown(timer, type.wait ?? 3, "The recording starts in").done)) return;
    timer.textContent = "Listen";
    let played = true;
    if (item.lines) for (const [who, line] of item.lines) played = screen.current && (await speak(line, 1, voice + who)) && played;
    else played = await speak(spokenText(item), 1, voice);
    if (!screen.current) return;
    if (item.type === "missingWord") await beep();
    if (!screen.current) return;
    timer.textContent = "";
    if (!played) status.textContent = "The recording couldn't be played to the end. Check your sound in Settings.";
  }

  if (isSpoken(item)) {
    const run = async () => {
      next.disabled = true;
      if (hasAudio(item)) await play();
      if (!screen.current) return;
      if (type.prepare && !(await countdown(timer, type.prepare, "Prepare. Recording starts in").done)) return;
      await beep();
      if (!screen.current) return;

      const session = listen({ long: true, restart: true });
      onLeave(() => session.abort());
      const limit = countdown(timer, typeof type.answer === "function" ? type.answer(item) : type.answer, "Recording. Time left");
      limit.done.then((timeUp) => timeUp && session.stop());
      clicked.then(() => session.stop());
      next.disabled = false;
      const { guesses, error } = await session.done;
      if (!screen.current) return;
      limit.stop();
      timer.textContent = "Recording finished. Click Next.";
      if (error && !guesses.length) status.textContent = speechError(error);
      await clicked;
      return guesses[0] ?? "";
    };
    return { nodes: [...promptFor(item), status], run };
  }

  const input = { ...WRITTEN, chooseOne: pickOne, pickSummary: pickOne, missingWord: pickOne }[item.type](item, type);
  const run = async () => {
    if (hasAudio(item)) await play();
    if (!screen.current) return;
    next.disabled = false;
    input.focus?.();
    if (type.minutes) {
      const limit = countdown(timer, type.minutes * 60, "Time left");
      await Promise.race([clicked, limit.done]);
      limit.stop();
    } else await clicked;
    return input.value();
  };
  return { nodes: [...input.nodes, status], run, value: input.value };
}

function promptFor(item) {
  if (item.type === "image") return [drawChart(item.chart)];
  if (item.topic && !Array.isArray(item.topic)) return [el("p", "prompt", item.topic)];
  if (["intro", "read", "situation"].includes(item.type)) return [el("p", "passage", item.text)];
  return [];
}

// ---------- Typed and chosen answers: each returns { nodes, value } ----------

export function passage(text) {
  const box = el("div", "source");
  box.append(...text.split("\n\n").map((p) => el("p", "", p)));
  return box;
}

function writing(item, type) {
  const input = el("textarea", "long");
  input.rows = type.rows ?? 2;
  input.setAttribute("aria-label", "Your answer");
  input.spellcheck = false;
  const count = el("p", "progress", "0 words");
  input.addEventListener("input", () => {
    const words = countWords(input.value);
    count.textContent = `${words} ${words === 1 ? "word" : "words"}`;
  });
  const question = item.type === "summary" ? [passage(item.text)] : item.type === "essay" ? [el("p", "prompt", item.prompt)] : [];
  return { nodes: [...question, input, count], value: () => input.value.trim(), focus: () => input.focus() };
}

function options(item, kind) {
  const box = el("div", "answers");
  const inputs = item.options.map((text, i) => {
    const label = el("label");
    const input = el("input");
    input.type = kind;
    input.name = "answer";
    input.value = i;
    label.append(input, el("span", "", text));
    box.append(label);
    return input;
  });
  const nodes = [];
  if (item.text) nodes.push(passage(item.text));
  if (item.question) nodes.push(el("p", "question", item.question));
  return { nodes: [...nodes, box], chosen: () => inputs.filter((i) => i.checked).map((i) => Number(i.value)) };
}

function pickOne(item) {
  const { nodes, chosen } = options(item, "radio");
  return { nodes, value: () => chosen()[0] ?? null };
}

function gapText(item, makeGap) {
  const line = el("p", "gap-text");
  let n = 0;
  for (const part of parseGaps(item.text)) line.append(Array.isArray(part) ? makeGap(part, n++) : part);
  return line;
}

const WRITTEN = {
  summary: writing,
  essay: writing,
  spokenSummary: writing,
  dictation: writing,

  chooseMany(item) {
    const { nodes, chosen } = options(item, "checkbox");
    return { nodes, value: chosen };
  },

  dropdown(item) {
    const selects = [];
    const line = gapText(item, (words, i) => {
      const select = el("select");
      select.setAttribute("aria-label", `Gap ${i + 1}`);
      select.append(...["", ...shuffle(words)].map((w) => {
        const option = el("option", "", w);
        option.value = w;
        return option;
      }));
      selects.push(select);
      return select;
    });
    return { nodes: [line], value: () => selects.map((s) => s.value) };
  },

  typeGaps(item) {
    const inputs = [];
    const line = gapText(item, (_, i) => {
      const input = el("input");
      input.type = "text";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.setAttribute("aria-label", `Gap ${i + 1}`);
      inputs.push(input);
      return input;
    });
    return { nodes: [line], value: () => inputs.map((i) => i.value.trim()) };
  },

  dragGaps(item) {
    const answers = gapsOf(item.text).map(() => null); // the word button placed in each gap
    const gaps = [];
    const bank = el("div", "bank");
    let dragged = null;

    const draw = () => gaps.forEach((gap, i) => {
      gap.textContent = answers[i]?.textContent ?? "";
      gap.setAttribute("aria-label", `Gap ${i + 1}: ${answers[i]?.textContent ?? "empty"}`);
    });
    const place = (word, i) => {
      if (i === -1 || !word) return;
      if (answers[i]) answers[i].disabled = false;
      answers[i] = word;
      word.disabled = true;
      draw();
    };
    const line = gapText(item, (_, i) => {
      const gap = button("", () => {
        if (answers[i]) answers[i].disabled = false;
        answers[i] = null;
        draw();
      }, "gap");
      gap.addEventListener("dragover", (event) => event.preventDefault());
      gap.addEventListener("drop", (event) => {
        event.preventDefault();
        place(dragged, i);
        dragged = null;
      });
      gaps.push(gap);
      return gap;
    });
    for (const text of shuffle([...gapsOf(item.text).map((g) => g[0]), ...item.extra])) {
      const word = button(text, () => place(word, answers.indexOf(null)), "chip");
      word.draggable = true;
      word.addEventListener("dragstart", (event) => {
        event.dataTransfer.setData("text/plain", text);
        dragged = word;
      });
      bank.append(word);
    }
    draw();
    return { nodes: [line, bank], value: () => answers.map((a) => a?.textContent ?? "") };
  },

  reorder(item) {
    let order = item.sentences.map((_, i) => i);
    while (order.every((n, i) => n === i)) order = shuffle(order);
    const list = el("ol", "reorder");
    let dragged = null;

    const move = (from, to) => {
      if (to < 0 || to >= order.length) return;
      order.splice(to, 0, ...order.splice(from, 1));
      draw();
    };
    const draw = () => list.replaceChildren(...order.map((n, place) => {
      const row = el("li");
      row.draggable = true;
      row.addEventListener("dragstart", (event) => {
        event.dataTransfer.setData("text/plain", item.sentences[n]);
        dragged = place;
      });
      const arrow = (sign, label, to) => {
        const b = button(sign, () => {
          move(place, to);
          list.children[to].querySelector(`[aria-label="${label}"]`).focus();
        }, "arrow");
        b.setAttribute("aria-label", label);
        b.disabled = to < 0 || to >= order.length;
        return b;
      };
      row.append(el("span", "", item.sentences[n]), arrow("↑", "Move up", place - 1), arrow("↓", "Move down", place + 1));
      return row;
    }));
    list.addEventListener("dragover", (event) => event.preventDefault());
    list.addEventListener("drop", (event) => {
      event.preventDefault();
      // Between two rows, the nearest one below counts.
      const to = [...list.children].findIndex((row) => event.clientY <= row.getBoundingClientRect().bottom);
      if (dragged !== null) move(dragged, to === -1 ? order.length - 1 : to);
      dragged = null;
    });
    draw();
    return { nodes: [list], value: () => [...order] };
  },

  wrongWords(item) {
    const chosen = new Set();
    const line = el("p", "gap-text pick-words");
    transcriptWords(item.text).forEach(({ text }, i) => {
      const word = button(text, () => {
        if (!chosen.delete(i)) chosen.add(i);
        word.setAttribute("aria-pressed", String(chosen.has(i)));
      });
      word.setAttribute("aria-pressed", "false");
      line.append(word, " ");
    });
    return { nodes: [line], value: () => [...chosen].sort((a, b) => a - b) };
  },
};
