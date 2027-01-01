import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { BLANKS, PASSAGES, SENTENCES, STARTER_WORDS } from "../content/bank.js";
import { GUIDES, guideFor } from "../content/guides.js";
import { ESSAYS, SUMMARIES } from "../content/writing-tasks.js";
import { checkGrammar } from "../lib/grammar.js";
import { MISTAKES, adviceFor } from "../lib/mistakes.js";
import { compare } from "../lib/score.js";
import { createSpeller } from "../lib/spelling.js";
import { checkEssay, checkSummary, countWords } from "../lib/writing.js";

const speller = createSpeller(readFileSync(new URL("../content/words.txt", import.meta.url), "utf8"));
const failed = (r) => r.checks.filter((c) => !c.ok).map((c) => c.text);
const fixes = (text) => checkGrammar(text).map((i) => i.fix);

test("every model answer passes its own checks with full marks", () => {
  for (const item of SUMMARIES) {
    const r = checkSummary(item.sample, item, speller);
    assert.deepEqual([failed(r), r.issues, r.marks[0].got], [[], [], 1], item.id);
  }
  for (const item of ESSAYS) {
    const r = checkEssay(item.sample, item, speller);
    assert.deepEqual([failed(r), r.issues, r.marks.map((m) => m.got)], [[], [], [2, 2]], item.id);
  }
});

test("correct English raises no language issues", () => {
  const texts = [
    ...SUMMARIES.map((s) => s.text), ...ESSAYS.map((e) => e.prompt), ...SENTENCES, ...PASSAGES, ...STARTER_WORDS.map((w) => w.definition),
    "Does it have a cost? Let him go. The number of people is rising. It is an hour away, and a European university is a useful place.",
    "He had had enough. I know that that is true. The effect of pollution on people is serious. Many country roads are narrow.",
    "There is more healthy food now, and they do it well.",
    "We started in 2019, e.g. in Nepal. It costs 3,000 dollars, or 2.5 percent. She insisted that he go home.",
    // A noun before a verb is not always its subject.
    "Users of technology have many choices. Advances in education have helped. Science and technology are important. People with money have a choice.",
    "If technology were free, we would use it. Experts recommend that education become free. Technology use has risen. The government have a plan.",
    "One of the students is absent. The number of cars is rising. Solving these problems is hard. Helping other countries has a cost.",
    // These look like "is depend", but the verb form is right.
    "All he can do is agree. What they do is go home. He is known for it. They are work colleagues. Is work important? The solution is needed.",
    "This need to belong is human. This change is good. Each benefits from it. Each country is different, and every student is here.",
    "There is the political will to succeed. Doing what we can makes a difference. This is a must to see. Objects made from it exist.",
  ];
  for (const text of texts) assert.deepEqual([checkGrammar(text), speller.check(text)], [[], []], text);
});

test("common learner mistakes are found and corrected", () => {
  for (const [wrong, right] of [
    ["We should discuss about this.", "discuss"], ["According to me, it is good.", "in my opinion"], ["He gave many informations.", "information"],
    ["It is more better now.", "better"], ["You will able to see.", "will be able to"], ["I could able to see.", "could"],
    ["He have a car.", "He has"], ["Everyone have a car.", "Everyone has"], ["Many people is poor.", "people are"],
    ["She did went home.", "did go"], ["They have went home.", "have gone"], ["I lived here since five years.", "for five years"],
    ["It is a important idea.", "an important"], ["He goes to an university.", "a university"], ["There is less students.", "fewer students"],
    ["It is bigger and better then before.", "better than"], ["It has a bad affect on us.", "bad effect"], ["I saw the the car.", "the"],
    ["They needs help.", "They need"], ["It save time.", "It saves"], ["It is more healthy than before.", "healthier"], ["Yes, i agree.", "I"], ["It is good , but slow.", "good,"], ["Alot of people came.", "a lot"],
    // One subject, or many
    ["Technology have many advantages.", "Technology has"], ["In my opinion, modern technology have changed life.", "modern technology has"], ["I think that education play an important role.", "education plays"],
    ["Nowadays information are everywhere.", "information is"], ["Pollution cause many diseases.", "Pollution causes"], ["This affect our life.", "This affects"],
    ["Students is busy.", "Students are"], ["Some teachers was absent.", "Some teachers were"], ["Many student are poor.", "Many students"], ["Many city are big.", "Many cities"],
    ["Every students must study.", "Every student"], ["Each countries is different.", "Each country"],
    // "Be" before a base form
    ["It is depend on the weather.", "It depends"], ["Success is depend on effort.", "Success depends"], ["Students is depend on it.", "Students depend"], ["Peoples is depend on it.", "people depend"],
    ["I am agree with this.", "I agree"], ["He is not agree with me.", "He does not agree"], ["They was agree.", "They agreed"], ["They are believe in it.", "They believe"], ["She is work in a bank.", "She is working"],
    // After a helping verb
    ["He didn't goes there.", "didn't go"], ["It can helps us.", "can help"], ["We should to go.", "should"],
  ]) assert.ok(fixes(wrong).includes(right), `${wrong} gave ${JSON.stringify(fixes(wrong))}`);
  assert.ok(checkGrammar("Although it is good, but it is slow.").length);
  assert.ok(checkGrammar("This is one of the reason for it.").length);
  assert.ok(checkGrammar("I don't like kids.").length === 2);
});

test("one mistake is listed once", () => {
  for (const text of ["It is depend on us.", "Peoples is depend on us.", "They is depend on us.", "People is depend on us.", "Students is depend on us."]) assert.equal(checkGrammar(text).length, 1, text);
});

test("form marks follow the score guide", () => {
  const essay = (n) => checkEssay(Array(n).fill("word").join(" ") + ".", ESSAYS[0], speller).marks[0].got;
  assert.deepEqual([119, 120, 199, 200, 300, 301, 380, 381].map(essay), [0, 1, 1, 2, 2, 1, 1, 0]);
  const summary = (text) => checkSummary(text, SUMMARIES[0], speller).marks[0].got;
  const words = (n) => Array(n).fill("tree").join(" ") + ".";
  assert.deepEqual([summary(words(4)), summary(words(5)), summary(words(75)), summary(words(76))], [0, 1, 1, 0]);
  assert.equal(summary("Trees cool cities in summer. They need care."), 0);
  assert.equal(summary("According to Dr. Evans, trees cool cities, e.g. in summer."), 1);
  assert.equal(summary("TREES COOL CITIES IN THE SUMMER."), 0);
});

test("copying a text is noticed", () => {
  const item = SUMMARIES[0];
  assert.ok(failed(checkSummary(item.text.split(".")[0] + ".", item, speller)).some((t) => t.includes("copied")));
});

test("spelling finds the intended word quickly, and accepts British and American forms", () => {
  const start = Date.now();
  for (const [wrong, right] of [["goverment", "government"], ["enviroment", "environment"], ["acomodation", "accommodation"], ["recieve", "receive"]]) {
    assert.equal(speller.suggest(wrong)[0], right);
  }
  assert.ok(Date.now() - start < 2000);
  for (const w of ["behaviour", "behavior", "organise", "organize", "programme", "nowadays", "smartphone"]) assert.ok(speller.isWord(w), w);
  assert.deepEqual(speller.check("My friend Suraaj lives in Kathmandu."), []);
});

test("practice content is well formed", () => {
  for (const s of [...SENTENCES, ...PASSAGES]) {
    assert.ok(!/[\d-]/.test(s), s);
    assert.equal(compare(s, s).mistakes.length, 0);
  }
  for (const p of PASSAGES) assert.ok(countWords(p) <= 60, p);
  for (const s of SUMMARIES) assert.ok(countWords(s.text) <= 300, s.id);
  for (const [s, a, wrong] of BLANKS) {
    assert.equal(s.split("___").length, 2, s);
    assert.equal(new Set([a, ...wrong]).size, 4, s);
  }
  for (const key of ["word", "translation"]) assert.equal(new Set(STARTER_WORDS.map((w) => w[key])).size, STARTER_WORDS.length);
});

test("every practice task has a guide, and every mistake has advice", () => {
  for (const task of ["read", "repeat", "summary", "essay", "blanks", "dictation"]) assert.ok(guideFor(task), task);
  for (const g of GUIDES.flatMap((p) => p.items)) assert.ok(g.what && g.scoring && g.count && g.dos.length && g.donts.length, g.name);
  for (const type of Object.keys(MISTAKES)) for (const task of ["read", "repeat", "essay"]) assert.ok(adviceFor(type, task), type);
});

test("a name is not a spelling mistake, even at the start of a sentence", () => {
  assert.deepEqual(speller.check("I met Sanjib. Sanjib's house is big. Goverment is a word.").map((s) => s.word), ["Goverment"]);
  assert.deepEqual(speller.check("The café was Conté's idea."), []);
});
