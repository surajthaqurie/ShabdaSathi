// The form of a mock test in a JSON file: { id: "test-4", speaking: [...], reading: [...], listening: [...] }.
// Files come from the internet, so every field is checked and unknown fields are left out.

import { parseGaps } from "./exam.js";

export const FORMAT = 1; // raise this when older versions of ShabdaSathi could no longer read the files

export const PARTS = [
  {
    id: "speaking", name: "Speaking and writing", time: "about 76 to 84 minutes",
    types: ["intro", "read", "repeat", "image", "lecture", "short", "discussion", "situation", "summary", "essay"],
  },
  { id: "reading", name: "Reading", time: "27 minutes", clock: 27 * 60, types: ["dropdown", "chooseMany", "reorder", "dragGaps", "chooseOne"] },
  {
    id: "listening", name: "Listening", time: "about 35 minutes", clock: 25 * 60,
    types: ["spokenSummary", "chooseMany", "typeGaps", "pickSummary", "chooseOne", "missingWord", "wrongWords", "dictation"],
  },
];

// ---------- Checks for single values. Each returns the value or throws. ----------

const fail = (message) => {
  throw new Error(message);
};
const isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);

const anyText = (max) => (v) => (typeof v === "string" && v.trim() && v.length <= max ? v : fail(`needs text of up to ${max} characters`));
const text = (max = 3000) => (v) => (anyText(max)(v).includes("[[") ? fail("can't have gaps here") : v);
const number = (v) => (Number.isFinite(v) && v >= 0 && v <= 1e9 ? v : fail("needs a number of 0 or more"));
const index = (size) => (v) => (Number.isInteger(v) && v >= 0 && v < size ? v : fail(`needs a whole number from 0 to ${size - 1}`));
const list = (check, min, max) => (v) => {
  if (!Array.isArray(v) || v.length < min || v.length > max) fail(`needs a list of ${min} to ${max}`);
  return v.map((x, i) => at(`number ${i + 1}`, () => check(x)));
};
const at = (place, run) => {
  try {
    return run();
  } catch (error) {
    throw new Error(`${place}: ${error.message}`);
  }
};
const fields = (shape) => (v) => {
  if (!isObject(v)) fail("needs an object");
  return Object.fromEntries(Object.entries(shape).map(([key, check]) => [key, at(key, () => check(v[key]))]));
};

// Starts of words become search patterns, so nothing with a special meaning may get through.
const start = (v) => (typeof v === "string" && /^[\p{L}\p{N}][\p{L}\p{N}' %-]{0,39}$/u.test(v) ? v : fail("needs a short word or phrase without special characters"));
const groups = list(list(start, 1, 40), 1, 12);
const ideas = list(fields({ idea: text(200), words: groups }), 1, 8);

/** Text with [[gaps]] that each have `size` words. */
const gapText = (size) => (v) => {
  let gaps = 0;
  for (const part of parseGaps(anyText(3000)(v))) {
    if (!Array.isArray(part)) {
      if (/\[\[|\]\]/.test(part)) fail("has a gap that isn't closed");
      continue;
    }
    gaps++;
    if (part.length !== size || part.some((w) => !w.trim() || w.length > 60 || /[[\]]/.test(w))) fail(`every gap needs ${size} ${size === 1 ? "word" : "words"}`);
  }
  return gaps && gaps <= 20 ? v : fail("needs 1 to 20 gaps");
};

// The limits follow the colors and the space in lib/chart.js.
const CHARTS = {
  columns: { title: text(120), unit: text(60), labels: list(text(40), 2, 8), values: list(number, 2, 8) },
  lines: { title: text(120), unit: text(60), labels: list(text(40), 2, 10), series: list(fields({ name: text(30), values: list(number, 2, 10) }), 1, 2) },
  pie: { title: text(120), labels: list(text(40), 2, 4), values: list(number, 2, 4) },
  steps: { title: text(120), labels: list(text(80), 2, 8) },
  table: { title: text(120), columns: list(text(40), 2, 6), rows: list(list((v) => (typeof v === "number" ? number(v) : text(40)(v)), 2, 6), 1, 8) },
};
function chart(v) {
  if (!isObject(v) || !Object.hasOwn(CHARTS, v.kind)) fail("needs a known kind of chart");
  const result = { kind: v.kind, ...fields(CHARTS[v.kind])(v) };
  const rows = result.series?.map((s) => s.values) ?? (result.values ? [result.values] : []);
  if (rows.some((r) => r.length !== result.labels.length)) fail("needs one value for every label");
  if (rows.length && !rows.some((r) => r.some(Boolean))) fail("needs a value above 0");
  if (result.rows?.some((r) => r.length !== result.columns.length)) fail("needs the same number of cells in every row");
  if (v.kind === "pie" && Math.round(result.values.reduce((a, b) => a + b, 0)) !== 100) fail("needs values that add up to 100");
  return result;
}

// ---------- Question types ----------

const options = list(text(400), 2, 10);
const choice = { title: text(120), options, why: text(600) };
const SHAPES = {
  intro: { text: text() }, read: { text: text() }, repeat: { text: text(300) }, dictation: { text: text(300) },
  image: { chart, ideas, sample: text() },
  lecture: { topic: text(120), audio: text(), ideas, sample: text() },
  short: { text: text(300), answers: list(text(60), 1, 12) },
  discussion: { topic: text(120), lines: list((v) => (Array.isArray(v) && v.length === 2 ? [index(3)(v[0]), text(1000)(v[1])] : fail("needs a speaker and a text")), 2, 16), ideas, sample: text() },
  situation: { text: text(), ideas, sample: text() },
  summary: { id: text(60), title: text(120), text: text(), ideas, sample: text() },
  essay: { id: text(60), title: text(120), prompt: text(600), topic: groups, plan: list(text(300), 1, 8), sample: text(4000) },
  spokenSummary: { title: text(120), audio: text(), ideas, sample: text() },
  dropdown: { title: text(120), text: gapText(4) },
  dragGaps: { title: text(120), text: gapText(1), extra: list(text(60), 1, 8) },
  typeGaps: { title: text(120), text: gapText(1) },
  wrongWords: { title: text(120), text: gapText(2) },
  reorder: { title: text(120), sentences: list(text(600), 3, 8) },
  chooseOne: { ...choice, question: text(300) }, chooseMany: { ...choice, question: text(300) },
  pickSummary: choice, missingWord: choice,
};

/** Checks one question of a part. Returns it without unknown fields, or throws an error that says what is wrong. */
export function readItem(partId, value) {
  const part = PARTS.find((p) => p.id === partId);
  if (!isObject(value) || !part.types.includes(value.type)) fail(`needs one of these types: ${part.types.join(", ")}`);
  const { type } = value;
  const item = { type, ...fields(SHAPES[type])(value) };
  if (["chooseOne", "chooseMany"].includes(type)) {
    // Reading questions have a text, listening questions a recording.
    const source = partId === "reading" ? "text" : "audio";
    item[source] = at(source, () => text()(value[source]));
  }
  if (["pickSummary", "missingWord"].includes(type)) item.audio = at("audio", () => text()(value.audio));
  if (item.options) {
    const one = index(item.options.length);
    if (type === "chooseMany") {
      item.answers = at("answers", () => list(one, 1, item.options.length)(value.answers));
      if (new Set(item.answers).size !== item.answers.length) fail("answers: the same answer is there twice");
    } else item.answer = at("answer", () => one(value.answer));
  }
  return item;
}

/** Makes a test from a file, in the form that the mock test screen uses. Throws when anything is wrong. */
export function readTest(value) {
  if (!isObject(value) || !/^test-[1-9]\d{0,3}$/.test(value.id)) fail("id: needs a name such as “test-4”");
  return {
    id: value.id,
    title: `Mock test ${value.id.slice(5)}`,
    parts: PARTS.map(({ types, ...part }) => ({
      ...part,
      items: at(part.name, () => list((item) => readItem(part.id, item), 1, 60)(value[part.id])),
    })),
  };
}
