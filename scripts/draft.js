// Asks Claude to write a new mock test. The result is only a draft: a person has to read it before it is published.

import { TESTS } from "../content/mock/index.js";
import { gapsOf, scoreItem } from "../lib/exam.js";
import { PARTS, readItem, readTest } from "../lib/question-format.js";
import { shuffle } from "../lib/score.js";
import { testProblems } from "./quality.js";

const MODEL = "claude-opus-5-6";
const MAX_TOKENS = 64_000;
const REPAIRS = 3;

const RULES = `You write practice questions for people who prepare for an English exam like PTE Academic. Many of them are from Nepal. Your questions are published, so quality matters more than speed.

- Everything must be original. Never copy or closely follow real exam questions, books, websites or the example questions you are shown.
- Use clear, natural American English at B2 to C1 level, and facts that are true and well known. Prefer general statements to exact numbers that may be wrong. Invented places, studies and people must not look like real ones.
- Choose neutral topics from study, work, science, nature, history and daily life. Avoid politics, religion, violence and anything that could hurt a group of people.
- Exactly the marked answers must be right. Every wrong option must be clearly wrong for someone who understood the text, and still sound possible to someone who did not. In gaps, no wrong word may fit both grammar and meaning.
- Spread the position of the right option evenly. The right option must not always be the longest.
- "why" explains briefly why the answer is right, using the text.
- "ideas" are the key points of a good answer. Each has "words": a list of groups. An idea is found when the answer has a word that begins with one entry of every group, so add word beginnings and common synonyms. Use only letters, digits, spaces, apostrophes, hyphens and %. The sample must contain all ideas.
- Gaps: [[answer|wrong|wrong|wrong]] in dropdown, [[answer]] in dragGaps and typeGaps, [[shown|spoken]] in wrongWords.
- read, repeat and dictation contain no digits, hyphens or unusual names.

Word limits: read 30 to 60, repeat 7 to 20, dictation 8 to 16, situation up to 60, summary text 180 to 300, dropdown 80 to 200, dragGaps 50 to 80, reorder up to 110 in all, reading chooseMany and chooseOne 120 to 300.
Recordings: lecture 150 to 220, discussion 250 to 430 in all, spokenSummary 155 to 220, listening chooseMany 205 to 295, chooseOne 80 to 145, typeGaps 80 to 145, pickSummary 90 to 215, missingWord 60 to 165, wrongWords 45 to 120.
Sample answers: image, lecture, discussion and situation 50 to 110; summary one sentence of 25 to 70 words; spokenSummary 50 to 70; essay 200 to 300 in four paragraphs separated by an empty line.`;

/** Finds the JSON in an answer, also when there is text around it. */
export function parseAnswer(text) {
  const from = text.search(/[[{]/);
  const to = Math.max(text.lastIndexOf("]"), text.lastIndexOf("}"));
  if (from === -1 || to < from) throw new Error("Claude's answer has no JSON.");
  return JSON.parse(text.slice(from, to + 1));
}

/** Questions that a computer can mark, without their answers, and how to turn a reply into a response. */
export function asPuzzle(item) {
  const source = item.audio ? { recording: item.audio } : { text: item.text };
  const letters = (list) => Object.fromEntries(list.map((x, i) => [String.fromCharCode(65 + i), x]));
  const at = (letter) => String(letter).trim().toUpperCase().charCodeAt(0) - 65;
  const words = (v) => (Array.isArray(v) ? v.map(String) : []);
  switch (item.type) {
    case "chooseOne": case "pickSummary": case "missingWord":
      return {
        question: { ...source, question: item.question ?? { pickSummary: "Which option is the best summary?", missingWord: "Which option completes the recording?" }[item.type], options: letters(item.options), answer: "one letter" },
        read: at,
      };
    case "chooseMany":
      return { question: { ...source, question: item.question, options: letters(item.options), answer: "a list of all correct letters" }, read: (v) => words(v).map(at) };
    case "dropdown": case "dragGaps": {
      let n = 0;
      const text = item.text.replace(/\[\[.+?\]\]/g, () => `(${++n})`);
      const gaps = gapsOf(item.text);
      const choices = item.type === "dropdown" ? { wordsForEachGap: gaps.map((g) => shuffle(g)) } : { words: shuffle([...gaps.map(([w]) => w), ...item.extra]) };
      return { question: { text, ...choices, answer: "a list with one word for every gap, in order" }, read: words };
    }
    case "reorder": {
      const order = shuffle(item.sentences.map((_, i) => i));
      return { question: { sentences: letters(order.map((i) => item.sentences[i])), answer: "a list of letters in the right order" }, read: (v) => words(v).map((l) => order[at(l)]) };
    }
    case "short":
      return { question: { question: item.text, answer: "one or a few words" }, read: String };
    default:
      return null;
  }
}

/** Sends one request and returns the JSON of the answer. */
async function ask(client, prompt, { usage, effort = "high" }) {
  const stream = client.beta.messages.stream({
    model: MODEL,
    max_tokens: MAX_TOKENS,
    output_config: { effort },
    system: RULES,
    // When a safety check stops a harmless question by mistake, another model answers.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    messages: [{ role: "user", content: prompt }],
  });
  const message = await stream.finalMessage();
  usage.input += message.usage.input_tokens;
  usage.output += message.usage.output_tokens;
  if (message.stop_reason === "refusal") throw new Error("Claude declined to write this. Try other topics.");
  if (message.stop_reason === "max_tokens") throw new Error("Claude's answer was too long and was cut off. Try again.");
  return parseAnswer(message.content.filter((b) => b.type === "text").map((b) => b.text).join(""));
}

/** The Claude library is needed only here, so it is not installed until someone wants a draft. */
const loadLibrary = async () => {
  try {
    return (await import("@anthropic-ai/sdk")).default;
  } catch {
    throw new Error('Run "npm install" first. Drafts need the Claude library.');
  }
};

const withHelp = (error, Anthropic) => {
  if (!Anthropic) return error;
  if (error instanceof Anthropic.AuthenticationError) return new Error("Claude didn't accept the sign-in. Run \"ant auth login\" or set ANTHROPIC_API_KEY. See questions/README.md.");
  if (error instanceof Anthropic.RateLimitError) return new Error("Too many requests to Claude right now. Wait a few minutes and try again.");
  if (error instanceof Anthropic.APIConnectionError) return new Error("Claude can't be reached. Check your internet connection.");
  if (error instanceof Anthropic.APIError) return new Error(`Claude reported an error (${error.status}): ${error.message}`);
  return error;
};

/**
 * Writes the three parts at the same time, lets Claude repair what the checks find, and then lets it solve
 * the finished questions without seeing the answers. Returns { file, notes }; notes are for the reviewer.
 */
export async function draftTest({ id, topics = "", others, speller, log, client }) {
  const Anthropic = client ? null : await loadLibrary();
  const usage = { input: 0, output: 0 };
  const [pattern] = TESTS;
  const usedTopics = others.flatMap((t) => t.parts.flatMap((p) => p.items.map((i) => i.title ?? i.topic ?? i.chart?.title))).filter((t) => typeof t === "string");

  const problemsOf = (part, items) => {
    const found = items.flatMap((item, i) => {
      try {
        readItem(part.id, item);
        return [];
      } catch (error) {
        return [{ key: `${part.id}-${i}`, message: error.message }];
      }
    });
    if (found.length) return found;
    const only = (t) => ({ ...t, parts: t.parts.filter((p) => p.id === part.id) });
    return testProblems({ id, title: id, parts: [{ ...part, items: items.map((i) => readItem(part.id, i)) }] }, { pattern: only(pattern), others, speller });
  };

  const writePart = async (part) => {
    const example = pattern.parts.find((p) => p.id === part.id).items;
    log(`${part.name}: writing ${example.length} questions…`);
    const items = await ask(client, `Write the part "${part.name}" of a new practice test.

These example questions show the form and the level. Don't reuse their topics or sentences:
${JSON.stringify(example)}

Topics that are already used: ${usedTopics.join("; ")}
${topics ? `Wishes for the topics: ${topics}\n` : ""}
Write exactly ${example.length} questions with these types, in this order: ${example.map((i) => i.type).join(", ")}.
Each question has the same fields as the example of its type. In charts, use the kinds columns, lines (2 series), pie (4 parts, sum 100), steps and table once each.
Reply only with the JSON list of questions.`, { usage });
    if (!Array.isArray(items) || items.length !== example.length) throw new Error(`${part.name}: Claude wrote ${items?.length ?? "no"} questions instead of ${example.length}. Try again.`);

    for (let round = 1; round <= REPAIRS; round++) {
      const problems = problemsOf(part, items);
      const wrong = [...new Set(problems.map((p) => p.key).filter(Boolean))];
      if (!wrong.length) break;
      log(`${part.name}: repairing ${wrong.length} questions (round ${round} of ${REPAIRS})…`);
      const fixed = await ask(client, `These questions of the part "${part.name}" have problems. Correct them and keep everything else.
${wrong.map((key) => JSON.stringify({ key, problems: problems.filter((p) => p.key === key).map((p) => p.message), question: items[Number(key.split("-")[1])] })).join("\n")}

Reply only with a JSON object that has each key with the complete corrected question: {"${wrong[0]}": {...}}.`, { usage });
      for (const key of wrong) if (fixed[key]?.type === items[Number(key.split("-")[1])].type) items[Number(key.split("-")[1])] = fixed[key];
    }
    return [part.id, items];
  };

  try {
    client ??= new Anthropic();
    const file = { id, ...Object.fromEntries(await Promise.all(PARTS.map(writePart))) };

    // Someone who doesn't know the answers must reach the same ones. Otherwise the question may be unclear.
    const notes = {};
    const test = (() => {
      try {
        return readTest(file);
      } catch {
        return null; // still has mistakes, which the check shows
      }
    })();
    if (test) {
      log("Solving the questions without the answers…");
      const puzzles = test.parts.flatMap((part) => part.items.map((item, i) => ({ key: `${part.id}-${i}`, item, puzzle: asPuzzle(item) }))).filter((q) => q.puzzle);
      const replies = await ask(client, `Solve these questions of an English test. Judge each one only by its own text.
${puzzles.map(({ key, puzzle }) => JSON.stringify({ key, ...puzzle.question })).join("\n")}

Reply only with a JSON object: {"key": {"answer": ..., "doubt": "why another answer could be right too, or an empty text"}}.`, { usage });
      for (const { key, item, puzzle } of puzzles) {
        const reply = replies[key];
        const score = scoreItem(item, puzzle.read(reply?.answer), speller);
        const remarks = [
          ...(score.got < score.of ? [`without seeing the answers, Claude answered ${JSON.stringify(reply?.answer ?? "nothing")}`] : []),
          ...(typeof reply?.doubt === "string" && reply.doubt.trim() ? [reply.doubt.trim()] : []),
        ];
        if (remarks.length) notes[key] = remarks.join(". ");
      }
    }
    log(`Used ${usage.input} input and ${usage.output} output tokens.`);
    return { file, notes };
  } catch (error) {
    throw withHelp(error, Anthropic);
  }
}
