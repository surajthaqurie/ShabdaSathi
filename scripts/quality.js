// Finds mistakes in questions that a computer can find: wrong answer keys, lengths, language and copies.
// It can't tell whether a question is clear or a fact is true. A person has to read every new test.

import { SINGLE_CHOICE, gapsOf, scoreItem, spokenText, transcriptWords } from "../lib/exam.js";
import { checkGrammar } from "../lib/grammar.js";
import { splitWords } from "../lib/score.js";
import { countWords } from "../lib/writing.js";

const WORD_LIMITS = { read: 60, situation: 60, summary: 300, dropdown: 200, dragGaps: 80, reorder: 110 };
/** Length of the recordings in seconds, at 150 words a minute. */
const SECONDS = {
  repeat: [2.5, 9], lecture: [0, 90], discussion: [0, 180], spokenSummary: [60, 90], typeGaps: [30, 60],
  pickSummary: [30, 90], missingWord: [20, 70], wrongWords: [15, 50], dictation: [3, 7], chooseMany: [80, 120], chooseOne: [30, 60],
};

const withoutGaps = (text) => text.replace(/\[\[(.+?)(\|.*?)?\]\]/g, "$1");
const isRecording = (item) => Boolean(item.audio || item.lines || ["repeat", "dictation", "typeGaps", "wrongWords"].includes(item.type));

/** The best possible answer to a question. */
export function perfectAnswer(item) {
  if (["read", "repeat", "dictation"].includes(item.type)) return item.text;
  if (item.type === "short") return item.answers[0];
  if (item.sample) return item.sample;
  if (["dropdown", "dragGaps", "typeGaps"].includes(item.type)) return gapsOf(item.text).map((g) => g[0]);
  if (item.type === "chooseMany") return item.answers;
  if (item.type === "reorder") return item.sentences.map((_, i) => i);
  if (item.type === "wrongWords") return transcriptWords(item.text).flatMap((w, i) => (w.wrong ? [i] : []));
  return item.answer;
}

/** The words that make a question unique, to find copies. */
const keyText = (i) => splitWords(i.text ?? i.audio ?? i.chart?.title ?? (typeof i.topic === "string" ? i.topic : i.prompt ?? i.sentences.join(" "))).join(" ");

/** Examples on the "Question examples" page may be shorter, so this applies only to tests. */
function lengthProblems(item) {
  if (!isRecording(item) || !SECONDS[item.type]) return [];
  const [from, to] = SECONDS[item.type];
  const words = countWords(item.lines?.map((l) => l[1]).join(" ") ?? spokenText({ text: "", ...item }));
  const [least, most] = [Math.ceil(from * 2.5), Math.floor(to * 2.5)];
  return words >= from * 2.5 && words <= to * 2.5 ? [] : [`The recording has ${words} words. It should have ${least} to ${most}, which is ${from} to ${to} seconds.`];
}

/** Problems of one question, as sentences. An empty list means that nothing was found. */
export function itemProblems(item, speller) {
  const problems = [];
  const expect = (ok, message) => ok || problems.push(message);

  if (item.type !== "intro") {
    const best = scoreItem(item, perfectAnswer(item), speller);
    const missing = best.ideas?.filter((i) => !i.ok).map((i) => i.idea) ?? [];
    expect(best.of > 0 && best.got === best.of, `The correct answer gets only ${best.got} of ${best.of} marks.${missing.length ? ` Not found in the sample: ${missing.join("; ")}.` : ""}`);
    for (const c of best.writing?.checks.filter((c) => !c.ok) ?? []) problems.push(`The sample answer fails a check: ${c.text ?? c.name ?? JSON.stringify(c)}`);
    for (const i of best.writing?.issues ?? []) problems.push(`The sample answer has a language mistake: ${i.text ?? i.word ?? JSON.stringify(i)}`);
    for (const nothing of [null, undefined]) expect(scoreItem(item, nothing, speller).got === 0, "An empty answer gets marks.");
  }

  const text = item.sentences?.join(" ") ?? withoutGaps(item.text ?? "");
  const limit = WORD_LIMITS[item.type];
  if (limit) expect(countWords(text) <= limit, `The text has ${countWords(text)} words. The limit is ${limit}.`);
  if (["repeat", "dictation", "read"].includes(item.type)) expect(!/[\d-]/.test(text), "Write numbers as words and avoid hyphens, because speech recognition writes them in different ways.");

  if (item.options) {
    expect(new Set(item.options).size === item.options.length, "Two options are the same.");
    const keys = SINGLE_CHOICE.includes(item.type) ? [item.answer] : item.answers;
    expect(keys.every((a) => item.options[a]), "The answer points to an option that doesn't exist.");
    if (!SINGLE_CHOICE.includes(item.type)) expect(keys.length >= 2 && keys.length < item.options.length, "There should be at least 2 correct options and 1 wrong one.");
    expect(item.why, "The explanation is missing.");
  }
  if (item.type === "dropdown") for (const g of gapsOf(item.text)) expect(new Set(g).size === 4, `The gap needs 4 different words: ${g.join(", ")}.`);
  if (item.type === "dragGaps" && item.extra) {
    const all = [...gapsOf(item.text).map(([w]) => w), ...item.extra];
    expect(new Set(all).size === all.length, "The same word is in the word box twice.");
  }

  // Speakers may use short forms. An explanation may quote the words of a question.
  const informal = ["lecture", "discussion", "situation"].includes(item.type) || item.audio;
  const explanations = [item.why, item.weak?.[1]];
  for (const t of [item.text && withoutGaps(item.text), item.audio, item.sample, item.why, item.question, item.weak?.[1], ...(item.sentences ?? []), ...(item.lines ?? []).map((l) => l[1])].filter(Boolean)) {
    for (const { word } of speller.check(t)) problems.push(`Spelling: “${word}”`);
    for (const i of checkGrammar(t)) if (!((informal || explanations.includes(t)) && i.type === "informal")) problems.push(`Language: “${i.text}”. ${i.why}`);
  }
  return problems;
}

/**
 * Problems of a whole test: [{ key, message }], where `key` is like "reading-3" or "".
 * @param pattern a finished test with the number and order of questions that are expected
 * @param others tests whose questions must not be used again
 */
export function testProblems(test, { pattern, others, speller }) {
  const problems = [];
  const used = new Map(others.flatMap((t) => t.parts.flatMap((p) => p.items.map((i) => [keyText(i), t.title ?? "another test"]))));
  for (const part of test.parts) {
    const expected = pattern.parts.find((p) => p.id === part.id).items.map((i) => i.type).join(", ");
    const found = part.items.map((i) => i.type).join(", ");
    if (found !== expected) problems.push({ key: "", message: `${part.name} needs these questions in this order: ${expected}. Found: ${found}.` });
    part.items.forEach((item, i) => {
      const key = `${part.id}-${i}`;
      for (const message of [...itemProblems(item, speller), ...lengthProblems(item)]) problems.push({ key, message });
      const text = keyText(item);
      if (used.has(text)) problems.push({ key, message: `This question is already in ${used.get(text)}.` });
      used.set(text, "this test");
    });
  }
  return problems;
}
