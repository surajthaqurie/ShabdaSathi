// Marks mock test answers. Mark counts follow Pearson's score guide where a rule can be checked
// by a computer. For open speaking tasks it counts key points found, which is not a PTE mark.

import { compare, repeatSentenceContent, splitWords } from "./score.js";
import { checkEssay, checkSpokenSummary, checkSummary, covers } from "./writing.js";

/** Splits "text [[gap]] text" into strings and arrays of the words inside each gap. */
export const parseGaps = (text) =>
  text.split(/(\[\[.+?\]\])/).filter(Boolean).map((part) => (part.startsWith("[[") ? part.slice(2, -2).split("|") : part));
export const gapsOf = (text) => parseGaps(text).filter(Array.isArray);

/** What the recording says: in a [[shown|spoken]] pair the second word, otherwise the answer. */
export const spokenText = (item) =>
  item.audio ?? parseGaps(item.text).map((p) => (Array.isArray(p) ? (item.type === "wrongWords" ? p[1] : p[0]) : p)).join("");

/** The words of a "find the wrong words" transcript: [{ text, wrong, spoken }]. */
export function transcriptWords(text) {
  const words = [];
  let glue = false; // punctuation straight after a gap belongs to that word
  for (const part of parseGaps(text)) {
    if (Array.isArray(part)) {
      words.push({ text: part[0], wrong: true, spoken: part[1] });
      glue = true;
      continue;
    }
    const tokens = part.split(/\s+/).filter(Boolean);
    if (glue && !/^\s/.test(part)) words.at(-1).text += tokens.shift() ?? "";
    words.push(...tokens.map((t) => ({ text: t, wrong: false })));
    glue = false;
  }
  return words;
}

export const SINGLE_CHOICE = ["chooseOne", "pickSummary", "missingWord"];
const same = (a, b) => splitWords(a ?? "").join(" ") === splitWords(b ?? "").join(" ");

/**
 * @param response what the person said, typed or chose; null when there was no answer
 * @returns { got, of } and, depending on the type, compare, ideas, writing or right (per gap)
 */
export function scoreItem(item, response, speller) {
  const text = typeof response === "string" ? response : "";
  const list = Array.isArray(response) ? response : [];
  const ideas = () => {
    const found = item.ideas.map(({ idea, words }) => ({ idea, ok: covers(text, words) }));
    return { ideas: found, got: found.filter((i) => i.ok).length, of: found.length };
  };
  const byGap = (answers, matches = (a, b) => a === b) => {
    const right = answers.map((a, i) => matches(a, list[i]));
    return { right, got: right.filter(Boolean).length, of: answers.length };
  };

  switch (item.type) {
    case "intro":
      return { got: 0, of: 0 };
    case "read": {
      const result = compare(item.text, text, { spoken: true });
      return { compare: result, got: Math.max(0, result.total - result.mistakes.length), of: result.total };
    }
    case "repeat": {
      const result = compare(item.text, text, { spoken: true });
      return { compare: result, got: repeatSentenceContent(result), of: 3 };
    }
    case "dictation": {
      const result = compare(item.text, text, { isWord: speller.isWord });
      return { compare: result, got: result.correct, of: result.total };
    }
    case "image": case "lecture": case "discussion": case "situation":
      return ideas();
    case "short": {
      const said = ` ${splitWords(text).join(" ")} `;
      return { got: Number(item.answers.some((a) => said.includes(` ${splitWords(a).join(" ")} `))), of: 1 };
    }
    case "summary": case "essay": case "spokenSummary": {
      const writing = { summary: checkSummary, essay: checkEssay, spokenSummary: checkSpokenSummary }[item.type](text, item, speller);
      const sum = (key) => writing.marks.reduce((n, m) => n + m[key], 0);
      return { writing, got: sum("got"), of: sum("of") };
    }
    case "dropdown": case "dragGaps":
      return byGap(gapsOf(item.text).map((g) => g[0]));
    case "typeGaps":
      return byGap(gapsOf(item.text).map((g) => g[0]), same);
    case "chooseMany": {
      const right = list.filter((i) => item.answers.includes(i)).length;
      return { got: Math.max(0, right - (list.length - right)), of: item.answers.length };
    }
    case "reorder": {
      const pairs = list.slice(1).filter((s, i) => s === list[i] + 1).length;
      return { got: pairs, of: item.sentences.length - 1 };
    }
    case "wrongWords": {
      const words = transcriptWords(item.text);
      const right = list.filter((i) => words[i].wrong).length;
      return { got: Math.max(0, right - (list.length - right)), of: words.filter((w) => w.wrong).length };
    }
    default:
      return { got: Number(response === item.answer), of: 1 };
  }
}

/** All questions of the chosen parts, in order: [{ key, part, item }]. */
export const questionsOf = (test, partIds) =>
  test.parts.filter((p) => partIds.includes(p.id)).flatMap((part) => part.items.map((item, i) => ({ key: `${part.id}-${i}`, part, item, number: i + 1 })));

/** Whether a stored answer has the form that this question needs, so that it can be marked and shown. */
function isValidResponse(item, response) {
  const index = (size) => (i) => Number.isInteger(i) && i >= 0 && i < size;
  const isList = (check) => Array.isArray(response) && response.every(check) && new Set(response).size === response.length;
  if (response === null) return true;
  switch (item.type) {
    case "dropdown": case "dragGaps": case "typeGaps":
      return Array.isArray(response) && response.length === gapsOf(item.text).length && response.every((r) => typeof r === "string");
    case "chooseMany":
      return isList(index(item.options.length));
    case "reorder":
      return isList(index(item.sentences.length)) && response.length === item.sentences.length;
    case "wrongWords":
      return isList(index(transcriptWords(item.text).length));
    default:
      return SINGLE_CHOICE.includes(item.type) ? index(item.options.length)(response) : typeof response === "string";
  }
}

/** Only the answers that fit the questions, for answers from a file or from an earlier version of a test. */
export const validResponses = (test, partIds, responses) =>
  Object.fromEntries(questionsOf(test, partIds)
    .filter(({ key, item }) => Object.hasOwn(responses, key) && isValidResponse(item, responses[key]))
    .map(({ key }) => [key, responses[key]]));
