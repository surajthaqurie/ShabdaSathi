import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import EXAMPLES from "../content/examples.js";
import { GUIDES } from "../content/guides.js";
import { TESTS } from "../content/mock/index.js";
import { scoreItem, spokenText, transcriptWords } from "../lib/exam.js";
import { createSpeller } from "../lib/spelling.js";
import { itemProblems, testProblems } from "../scripts/quality.js";

const speller = createSpeller(readFileSync(new URL("../content/words.txt", import.meta.url), "utf8"));
test("no problem is found in any question", () => {
  for (const t of TESTS) assert.deepEqual(testProblems(t, { pattern: TESTS[0], others: [EXAMPLES, ...TESTS.filter((o) => o !== t)], speller }), [], t.title);
  for (const item of EXAMPLES.parts.flatMap((p) => p.items)) assert.deepEqual(itemProblems(item, speller), [], `${item.type} ${item.title ?? item.topic ?? item.text}`);
});

test("wrong choices lose marks, but never below zero", () => {
  const many = { type: "chooseMany", answers: [0, 2], options: ["a", "b", "c", "d"] };
  assert.deepEqual([[0, 2], [0, 1], [0, 1, 2], [1, 3]].map((r) => scoreItem(many, r).got), [2, 0, 1, 0]);
  const order = { type: "reorder", sentences: ["a", "b", "c", "d"] };
  assert.deepEqual([[0, 1, 2, 3], [2, 3, 0, 1], [3, 2, 1, 0]].map((r) => scoreItem(order, r).got), [3, 2, 0]);
});

test("the recording for Highlight incorrect words differs from the text", () => {
  const item = { type: "wrongWords", text: "They cannot [[run|swim]], but [[walk|fly]]." };
  assert.equal(spokenText(item), "They cannot swim, but fly.");
  assert.deepEqual(transcriptWords(item.text).map((w) => w.text), ["They", "cannot", "run,", "but", "walk."]);
});

test("question counts are at least the minimum in the score guide", () => {
  for (const { parts } of TESTS) for (const part of parts) {
    const guides = GUIDES.find((g) => g.part === part.name).items;
    const expected = guides.reduce((n, g) => n + parseInt(g.count, 10), 0);
    assert.ok(part.items.length >= expected, `${part.name}: ${part.items.length} of ${expected}`);
  }
});

test("every question type in the guide has an example with steps and a weak answer", () => {
  for (const { part, items: guides } of GUIDES) {
    const examples = EXAMPLES.parts.find((p) => p.name === part).items;
    assert.equal(examples.length, guides.filter((g) => g.name !== "Personal introduction").length, part);
    for (const e of examples) assert.ok(e.steps.length >= 3 && e.weak.length === 2, `${part} ${e.type}`);
  }
});
