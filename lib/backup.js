// Backup files: what goes in, checking a file before it is used, and adding it to what is already saved.

import { TESTS } from "../content/mock/index.js";
import { questionsOf, validResponses } from "./exam.js";
import { MISTAKES } from "./mistakes.js";
import { LIMITS } from "./store.js";

const APP = "shabda"; // the first name of ShabdaSathi. Changing it would make old backup files useless.
const FORMAT = 1; // raise this when older versions of ShabdaSathi could no longer read the file
const MAX_WORDS = 20_000;
const TASKS = ["read", "repeat", "summary", "essay", "blanks", "dictation"];
const DRAFTS = ["summary", "essay"];
const MAX_LEVEL = 5;
const MONTH_MS = 30 * 24 * 60 * 60 * 1000;

/** `data` is { saved, attempts, results, run, drafts }, as it is stored. */
export const createBackup = (data, now = Date.now()) => JSON.stringify({ app: APP, format: FORMAT, savedAt: now, ...data });

// ---------- Reading a file. Everything that doesn't look right is left out. ----------

const isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
const list = (v) => (Array.isArray(v) ? v.filter(isObject) : []);
const text = (v, max = 20_000) => (typeof v === "string" ? v.slice(0, max) : "");
const isCount = (v) => Number.isInteger(v) && v >= 0;
const isTime = (v) => Number.isFinite(v) && v > 0;

const readWord = (w) => ({
  word: text(w.word, 80).trim(),
  translation: text(w.translation, 300),
  definition: text(w.definition, 2000),
  level: isCount(w.level) ? Math.min(w.level, MAX_LEVEL) : 0,
  due: isTime(w.due) ? Math.min(w.due, Date.now() + MONTH_MS) : Date.now(),
});

const readAttempt = ({ task, correct, total, mistakes, at }) => ({
  task, correct, total, at,
  mistakes: list(mistakes).filter((m) => Object.hasOwn(MISTAKES, m.type)).map((m) => ({ type: m.type, word: text(m.word, 200) })),
});
const isAttempt = (a) => TASKS.includes(a.task) && isCount(a.correct) && isCount(a.total) && a.correct <= a.total && isTime(a.at);

/** The parts and answers of a mock test, or null when the test is unknown. */
function readTest(value, tests) {
  const test = isObject(value) && tests.find((t) => t.id === value.testId);
  if (!test || !Array.isArray(value.parts) || !isObject(value.responses)) return null;
  const parts = test.parts.map((p) => p.id).filter((id) => value.parts.includes(id));
  if (!parts.length) return null;
  return { testId: test.id, parts, responses: validResponses(test, parts, value.responses) };
}

function readRun(value, tests) {
  const run = readTest(value, tests);
  if (!run || !isCount(value.index)) return null;
  const test = tests.find((t) => t.id === run.testId);
  if (value.index >= questionsOf(test, run.parts).length) return null;
  const clocks = test.parts.filter((p) => p.clock && isCount(value.clocks?.[p.id])).map((p) => [p.id, Math.min(value.clocks[p.id], p.clock)]);
  return { ...run, index: value.index, clocks: Object.fromEntries(clocks) };
}

const readDraft = (draft) => ({
  id: text(draft.id, 80),
  texts: Object.fromEntries(Object.entries(isObject(draft.texts) ? draft.texts : {}).filter(([, t]) => typeof t === "string" && t.trim()).map(([id, t]) => [id, text(t)])),
});

/**
 * Returns { savedAt, data, missing }, where `missing` counts mock tests that this browser doesn't have.
 * Throws an error with a message for the person when the file can't be used.
 */
export function readBackup(content, tests = TESTS) {
  let file;
  try {
    file = JSON.parse(content);
  } catch {
    file = null;
  }
  if (!isObject(file) || file.app !== APP || !isCount(file.format)) throw new Error("This isn't a ShabdaSathi backup file. Its name usually starts with “shabdasathi-backup”.");
  if (file.format > FORMAT) throw new Error("This backup comes from a newer version of ShabdaSathi. Update ShabdaSathi, then try again.");
  const isMissing = (r) => /^test-\d+$/.test(r?.testId) && !tests.some((t) => t.id === r.testId);
  return {
    missing: [...list(file.results), file.run].filter(isMissing).length,
    savedAt: isTime(file.savedAt) ? file.savedAt : null,
    data: {
      saved: list(file.saved).map(readWord).filter((w) => w.word).slice(0, MAX_WORDS),
      attempts: list(file.attempts).filter(isAttempt).map(readAttempt),
      results: list(file.results).filter((r) => isTime(r.at)).flatMap((r) => { const t = readTest(r, tests); return t ? [{ ...t, at: r.at }] : []; }),
      run: readRun(file.run, tests),
      drafts: Object.fromEntries(DRAFTS.filter((t) => isObject(file.drafts?.[t])).map((t) => [t, readDraft(file.drafts[t])])),
    },
  };
}

// ---------- Adding it to what is there ----------

/** Nothing in `current` is lost. Returns { data, added: { words, attempts, results, drafts, run } }. */
export function mergeBackup(current, incoming) {
  const words = new Map(current.saved.map((w) => [w.word.toLowerCase(), w]));
  for (const w of incoming.saved) {
    const key = w.word.toLowerCase();
    // For a word in both places, the one learned further counts.
    if (!words.has(key) || w.level > words.get(key).level) words.set(key, w);
  }

  const union = (a, b, id) => [...new Map([...b, ...a].map((x) => [id(x), x])).values()];
  const attempts = union(current.attempts, incoming.attempts, (a) => `${a.at} ${a.task}`).sort((a, b) => a.at - b.at).slice(-LIMITS.attempts);
  const results = union(current.results, incoming.results, (r) => `${r.at} ${r.testId}`).sort((a, b) => b.at - a.at).slice(0, LIMITS.results);

  const drafts = { ...current.drafts };
  let newDrafts = 0;
  for (const [task, draft] of Object.entries(incoming.drafts)) {
    const mine = drafts[task]?.texts ?? {};
    const fresh = Object.entries(draft.texts).filter(([id]) => !mine[id]?.trim());
    newDrafts += fresh.length;
    if (fresh.length) drafts[task] = { id: drafts[task]?.id ?? draft.id, texts: { ...mine, ...Object.fromEntries(fresh) } };
  }

  return {
    data: { saved: [...words.values()], attempts, results, run: current.run ?? incoming.run, drafts },
    added: {
      words: words.size - current.saved.length,
      attempts: Math.max(0, attempts.length - current.attempts.length),
      results: Math.max(0, results.length - current.results.length),
      drafts: newDrafts,
      run: !current.run && Boolean(incoming.run),
    },
  };
}
