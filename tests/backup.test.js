import assert from "node:assert/strict";
import test from "node:test";
import { TESTS } from "../content/mock/index.js";
import { createBackup, mergeBackup, readBackup } from "../lib/backup.js";
import { questionsOf, scoreItem } from "../lib/exam.js";

const empty = { saved: [], attempts: [], results: [], run: null, drafts: {} };
const word = (name, level = 0) => ({ word: name, translation: "नदी", definition: "", level, due: 1000 });
const attempt = (at) => ({ task: "read", correct: 8, total: 10, mistakes: [{ type: "ending", word: "students" }], at });
const full = {
  saved: [word("river", 2), word("resilient")],
  attempts: [attempt(1), attempt(2)],
  results: [{ testId: "test-1", parts: ["reading"], responses: { "reading-0": ["support", "allow", "by", ""], "reading-5": [0, 2], "reading-7": [4, 3, 2, 1, 0], "reading-13": 2, "reading-14": null }, at: 5 }],
  run: { testId: "test-2", parts: ["speaking", "listening"], index: 3, responses: { "speaking-1": "Wind has been used" }, clocks: { listening: 900 } },
  drafts: { essay: { id: "a", texts: { a: "My draft", b: "Another" } } },
};
const roundTrip = (data) => readBackup(createBackup(data, 99)).data;

test("a backup brings everything back to an empty browser", () => {
  const { savedAt, data } = readBackup(createBackup(full, 99));
  assert.equal(savedAt, 99);
  assert.deepEqual(data, full);
  const merged = mergeBackup(empty, data);
  assert.deepEqual(merged.data, full);
  assert.deepEqual(merged.added, { words: 2, attempts: 2, results: 1, drafts: 2, run: true });
});

test("restoring the same backup twice changes nothing", () => {
  const merged = mergeBackup(full, roundTrip(full));
  assert.deepEqual(merged.data, full);
  assert.deepEqual(merged.added, { words: 0, attempts: 0, results: 0, drafts: 0, run: false });
});

test("restoring never removes or replaces what is there", () => {
  const mine = { ...empty, saved: [word("River", 4), word("new")], attempts: [attempt(7)], run: { ...full.run, index: 9 }, drafts: { essay: { id: "a", texts: { a: "Newer text" } } } };
  const { data } = mergeBackup(mine, roundTrip(full));
  assert.deepEqual(data.saved.map((w) => [w.word, w.level]), [["River", 4], ["new", 0], ["resilient", 0]]);
  assert.deepEqual(data.attempts.map((a) => a.at), [1, 2, 7]);
  assert.equal(data.run.index, 9);
  assert.deepEqual(data.drafts.essay.texts, { a: "Newer text", b: "Another" });
});

test("a word learned further in the backup keeps that progress", () => {
  assert.equal(mergeBackup({ ...empty, saved: [word("river", 0)] }, roundTrip(full)).data.saved[0].level, 2);
});

test("other files are refused with a clear message", () => {
  for (const content of ["", "hello", "[]", "null", "{}", '{"app":"other","format":1}', '"English","Nepali"']) assert.throws(() => readBackup(content), /isn't a ShabdaSathi backup/, content);
  assert.throws(() => readBackup('{"app":"shabda","format":2}'), /newer version/);
});

test("damaged entries are left out, and the rest can still be marked", () => {
  const bad = { ...full,
    saved: [null, 5, { word: 7 }, { word: " " }, { word: "ok", translation: {}, level: 99, due: "x" }],
    attempts: [attempt(3), { ...attempt(4), task: "__proto__" }, { ...attempt(5), correct: 11 }, { ...attempt(6), mistakes: [{ type: "constructor" }, 3] }],
    results: [{ testId: "nope", parts: [], responses: {}, at: 1 }, { testId: "test-1", parts: ["reading", "x"], at: 2, responses: { "reading-0": "text", "reading-5": [0, 77], "reading-7": [0, 0, 1, 2, 3], "reading-13": 9, "reading-14": 1, __proto__: 1 } },
      { testId: "test-1", parts: ["listening"], at: 3, responses: { "listening-10": [9999], "listening-12": 5 } }],
    run: { ...full.run, index: 9999 }, drafts: { essay: { texts: 3 }, other: {} } };
  const { data } = readBackup(createBackup(bad));
  assert.deepEqual(data.saved.map((w) => [w.word, w.translation, w.level]), [["ok", "", 5]]);
  assert.deepEqual(data.attempts.map((a) => [a.at, a.mistakes.length]), [[3, 1], [6, 0]]);
  assert.deepEqual(data.results.map((r) => r.responses), [{ "reading-14": 1 }, {}]);
  assert.equal(data.run, null);
  const speller = { isWord: () => true, check: () => [] };
  for (const r of data.results) for (const { key, item } of questionsOf(TESTS[0], r.parts)) assert.ok(Number.isFinite(scoreItem(item, r.responses[key], speller).got));
});
