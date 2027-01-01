import assert from "node:assert/strict";
import test from "node:test";
import { compare, repeatSentenceContent } from "../lib/score.js";

const types = (expected, answer, options) => compare(expected, answer, options).mistakes.map((m) => `${m.type}:${m.word}`);

test("a perfect answer has no mistakes, whatever the capitals and punctuation", () => {
  const r = compare("The cat sat.", "the cat sat");
  assert.deepEqual([r.correct, r.total, r.mistakes.length], [3, 3, 0]);
});
test("each kind of mistake is named", () => {
  assert.deepEqual(types("The old cat sat", "the cat sat"), ["missed:old"]);
  assert.deepEqual(types("The cat sat on the mat", "the cat sat on mat"), ["small:the"]);
  assert.deepEqual(types("Students changed the plan", "student change the plan"), ["ending:students", "ending:changed"]);
  assert.deepEqual(types("Public transport is cheap", "public transpot is cheap"), ["spelling:transport"]);
  assert.deepEqual(types("They close early", "they clothes early", { spoken: true }), ["replaced:close"]);
  assert.deepEqual(types("They close early", "they clothes early", { isWord: () => true }), ["replaced:close"]);
  assert.deepEqual(types("The cat sat", "the big cat sat"), ["added:big"]);
});
test("typed words in the wrong order still earn the mark, spoken ones don't", () => {
  assert.equal(compare("one red apple", "red one apple").correct, 3);
  assert.equal(compare("one red apple", "red one apple", { spoken: true }).correct, 2);
  assert.deepEqual(types("one red apple", "red one apple").map((t) => t.split(":")[0]), ["order"]);
});
test("empty answers miss everything", () => assert.equal(compare("The cat sat", "").correct, 0));
test("Repeat Sentence content follows the score guide", () => {
  const s = "a b c d e f g h i j";
  const content = (answer) => repeatSentenceContent(compare(s, answer, { spoken: true }));
  assert.deepEqual([content(s), content("a b c d e"), content("a b c"), content("a"), content("")], [3, 2, 1, 0, 0]);
});
