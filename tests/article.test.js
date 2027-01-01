import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { hardWords, isEnglish, makeBlanks, splitSentences, toPassages } from "../lib/article.js";
import { gapsOf, scoreItem } from "../lib/exam.js";
import { PASSAGES } from "../content/bank.js";
import { TESTS } from "../content/mock/index.js";
import { createSpeller } from "../lib/spelling.js";

const speller = createSpeller(readFileSync(new URL("../content/words.txt", import.meta.url), "utf8"));
const count = (t) => t.split(" ").length;
const texts = [...PASSAGES, ...TESTS.flatMap((t) => t.parts[1].items).filter((i) => i.type === "chooseMany").flatMap((i) => i.text.split("\n\n"))];

test("sentences are not cut after a title or an initial", () => {
  assert.deepEqual(splitSentences("We met Dr. Evans in St. Louis. It rained. J. K. Rowling was there."), ["We met Dr. Evans in St. Louis.", "It rained.", "J. K. Rowling was there."]);
});

test("passages have 30 to 60 words and consist of whole sentences of the article", () => {
  const passages = toPassages(["Share this story", ...texts, "Photo: a lake at night", "Too short."]);
  assert.ok(passages.length > 15, String(passages.length));
  const all = texts.join(" ").replace(/\s+/g, " ");
  for (const p of passages) {
    assert.ok(count(p) >= 30 && count(p) <= 60, `${count(p)}: ${p}`);
    assert.match(p, /^["“]?[A-Z].*[.!?]["”]?$/);
    assert.ok(all.includes(p), p);
  }
});

test("footnotes, brackets and odd spaces are removed", () => {
  const text = `The river[1] is long and very old.[citation needed]\u00a0 ${"It flows through many quiet villages and green fields every day. ".repeat(3)}`;
  const [passage] = toPassages([text]);
  assert.doesNotMatch(passage, /[[\]|]|\s{2}|\u00a0/);
});

test("brackets with pronunciation or another alphabet are removed, and normal ones stay", () => {
  const rest = "It is popular in many countries and people often drink it with milk and sugar in the morning before they go to work or school.";
  const [passage] = toPassages([`Tea (US: /ˈtiː/; Nepali: चिया) is a hot drink (often with milk) made from leaves. ${rest}`]);
  assert.equal(passage, `Tea is a hot drink (often with milk) made from leaves. ${rest}`);
});

test("every passage gives a question that can be solved and has no double answers", () => {
  const passages = toPassages(texts);
  for (let round = 0; round < 20; round++) passages.forEach((p, i) => {
    const item = makeBlanks(p, passages.filter((_, k) => k !== i), speller);
    assert.ok(item, p);
    const answers = gapsOf(item.text).map(([w]) => w);
    assert.ok(answers.length >= 3 && answers.length <= 4);
    assert.equal(item.text.replace(/\[\[(.+?)\]\]/g, "$1"), p);
    assert.equal(new Set([...answers, ...item.extra]).size, answers.length + 3);
    for (const w of item.extra) assert.ok(!p.toLowerCase().split(/\W+/).includes(w), w);
    assert.equal(scoreItem(item, answers, speller).got, answers.length);
  });
  assert.equal(makeBlanks("They were there and so were we.", [], speller), null);
  assert.equal(makeBlanks(passages[0], [], speller).extra.length, 3, "one passage alone still works");
});

test("other languages are recognized", () => {
  assert.ok(isEnglish(texts));
  for (const text of ["El niño fue a la escuela con su madre y después volvió a casa para comer con la familia.", "नेपाल एउटा सुन्दर देश हो। यहाँ धेरै हिमालहरू छन्।", "Der Mann ging in die Stadt und kaufte ein Buch, das er lange gesucht hatte.", ""]) assert.ok(!isEnglish([text]), text);
});

test("hard words are less common words in their base form, without names", () => {
  const words = hardWords(["The cactus has sharp needles. In Kathmandu, scientists examined glaciers, and the glacier was shrinking rapidly."], speller).map((w) => w.word);
  assert.ok(words.includes("glacier") && words.includes("needle") && words.includes("cactus"), words.join());
  for (const w of ["glaciers", "needles", "kathmandu", "scientists", "sharp"]) assert.ok(!words.includes(w), w);
});
