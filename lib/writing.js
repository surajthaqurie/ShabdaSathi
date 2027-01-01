// Checks for the two writing tasks. Form rules come from Pearson's PTE Academic score guide;
// the rest are signs of a strong or weak answer, not marks.

import { checkGrammar } from "./grammar.js";
import { splitWords } from "./score.js";

const LINKING = `however|therefore|moreover|furthermore|in addition|additionally|as a result|consequently|for example|for instance|
on the other hand|in contrast|although|even though|while|whereas|because|since|despite|in spite of|firstly|first of all|secondly|
finally|in conclusion|to conclude|overall|similarly|thus|hence|nevertheless|which|so that|as well as|not only|but also|but|yet|so`
  .replace(/\n/g, "").split("|");
const COMMON = new Set(
  ("about after again also although always among another because become been before being between both cannot could does down each " +
   "even ever every example first from have having however into itself just like made make many more most much must only other " +
   "over people same should since some such than that their them then there therefore these they thing things this those through " +
   "under very want well were what when where which while will with within without would your").split(" "),
);

export const countWords = (text) => (text.match(/[A-Za-z0-9][\w'’-]*/g) ?? []).length;
const sentencesOf = (text) => text.split(/(?<=[.!?])(?<!\b(?:Dr|Mr|Mrs|Ms|Prof|St|vs|e\.g|i\.e)\.)["”]?\s+|\n+/).map((s) => s.trim()).filter((s) => /\w/.test(s));
const inCapitals = (text) => /[A-Z]{3}/.test(text) && text === text.toUpperCase();
const linkingIn = (text) => LINKING.filter((l) => new RegExp(`\\b${l}\\b`, "i").test(text));

/** An idea is covered when the text has at least one word start from every group. */
export const covers = (text, groups) =>
  groups.every((starts) => starts.some((s) => new RegExp(`\\b${s}`, "i").test(text)));

/** Share of the text's words that sit in runs of `run` or more words copied from the source. */
function copiedShare(text, source, run = 6) {
  const words = splitWords(text);
  const from = ` ${splitWords(source).join(" ")} `;
  const copied = new Set();
  for (let i = 0; i + run <= words.length; i++) {
    if (from.includes(` ${words.slice(i, i + run).join(" ")} `)) for (let k = 0; k < run; k++) copied.add(i + k);
  }
  return words.length ? copied.size / words.length : 0;
}

const spellingIssues = (text, speller) =>
  speller.check(text).map(({ word, suggestions }) => ({
    type: "spelling", text: word, fix: suggestions.join(" or "), why: "This word is not in the dictionary.",
  }));

// A word caught by a grammar rule (such as "informations") should not be listed again as a misspelling.
function languageIssues(text, speller) {
  const grammar = checkGrammar(text);
  const spelling = spellingIssues(text, speller).filter(
    (s) => !grammar.some((g) => new RegExp(`\\b${s.text}\\b`, "i").test(g.text)),
  );
  return [...spelling, ...grammar];
}

const check = (type, ok, good, bad) => ({ type, ok, text: ok ? good : bad });

/** Summarize Written Text. `item` has { text, ideas: [{ idea, words }] }. */
export function checkSummary(answer, item, speller) {
  const text = answer.trim();
  const words = countWords(text);
  const sentences = sentencesOf(text).length;
  const ended = /[.!?]["”]?$/.test(text);
  const ideas = item.ideas.map(({ idea, words: groups }) => ({ idea, ok: covers(text, groups) }));
  const coveredCount = ideas.filter((i) => i.ok).length;
  const copied = copiedShare(text, item.text);
  const formOk = sentences === 1 && words >= 5 && words <= 75 && !inCapitals(text);

  return {
    words,
    marks: [{ name: "Form", got: formOk ? 1 : 0, of: 1, note: formOk ? "" : "Form is 0, so PTE would give no marks for the whole answer." }],
    ideas,
    checks: [
      check("structure", sentences === 1, "One sentence.", `You wrote ${sentences} sentences. Join them into one with “and”, “which”, “while” or “because”.`),
      check("length", words >= 5 && words <= 75, `${words} words, inside the limit of 5 to 75.`, `${words} words. The limit is 5 to 75.`),
      check("punctuation", ended && /^["“]?[A-Z0-9]/.test(text) && !inCapitals(text), "Starts with a capital letter and ends with a full stop.", "Start with a capital letter, end with a full stop, and don't write everything in capitals."),
      check("content", coveredCount === ideas.length, "All the main ideas seem to be there.", `${coveredCount} of ${ideas.length} main ideas found. See the list below.`),
      check("repetition", copied <= 0.5, "Mostly your own words.", "More than half is copied from the text. Keep the key terms, but change the phrasing."),
      check("linking", linkingIn(text).length >= 1, "Ideas are linked.", "Link the ideas with a word such as “although”, “which” or “because”."),
      check("content", !/\b(?:i think|i believe|in my opinion|i agree)\b/i.test(text), "No personal opinion.", "Leave out your own opinion. Report only what the text says."),
    ],
    issues: languageIssues(text, speller),
  };
}

/** Summarize Spoken Text. `item` has { ideas }. */
export function checkSpokenSummary(answer, item, speller) {
  const text = answer.trim();
  const words = countWords(text);
  const ideas = item.ideas.map(({ idea, words: groups }) => ({ idea, ok: covers(text, groups) }));
  const coveredCount = ideas.filter((i) => i.ok).length;
  const issues = languageIssues(text, speller);
  const misspelled = issues.filter((i) => i.type === "spelling").length;
  const form = inCapitals(text) || !/[.!?]/.test(text) || words < 40 || words > 100 ? 0 : words >= 50 && words <= 70 ? 2 : 1;

  return {
    words,
    marks: [
      { name: "Form", got: form, of: 2, note: form === 2 ? "" : form === 1 ? "Full marks need 50 to 70 words." : "Under 40 or over 100 words, all capitals, or no punctuation scores 0, and PTE then gives no marks for the whole answer." },
      { name: "Spelling", got: words ? Math.max(0, 2 - misspelled) : 0, of: 2, note: misspelled ? "One mistake scores 1. Two or more score 0." : "" },
    ],
    ideas,
    checks: [
      check("length", words >= 50 && words <= 70, `${words} words.`, `${words} words. Aim for 50 to 70.`),
      check("content", coveredCount === ideas.length, "All the main ideas seem to be there.", `${coveredCount} of ${ideas.length} main ideas found. See the list below.`),
      check("linking", linkingIn(text).length >= 2, "Ideas are linked.", "Link the ideas with words such as “however”, “because” or “as a result”."),
    ],
    issues,
  };
}

/** Write Essay. `item` has { prompt, topic: [[word starts], ...] }. */
export function checkEssay(answer, item, speller) {
  const text = answer.trim();
  const words = countWords(text);
  const paragraphs = text.split(/\n+/).map((p) => p.trim()).filter(Boolean);
  const sentences = sentencesOf(text);
  const last = paragraphs.at(-1) ?? "";
  const issues = languageIssues(text, speller);
  const misspelled = issues.filter((i) => i.type === "spelling").length;
  const links = linkingIn(text).filter((l) => !["but", "so", "which", "because"].includes(l));
  const long = sentences.filter((s) => countWords(s) > 40);
  const topicFound = item.topic.filter((group) => covers(text, [group])).length;

  const counts = new Map();
  for (const w of splitWords(text)) if (w.length > 4 && !COMMON.has(w)) counts.set(w, (counts.get(w) ?? 0) + 1);
  const overused = [...counts]
    .filter(([w, n]) => n >= 5 && !item.topic.flat().some((start) => w.startsWith(start)))
    .sort((x, y) => y[1] - x[1])
    .slice(0, 3);

  const form = inCapitals(text) || !/[.!?]/.test(text) || words < 120 || words > 380 ? 0 : words >= 200 && words <= 300 ? 2 : 1;
  const formNote = form === 2 ? "" : form === 1
    ? "Full marks need 200 to 300 words."
    : "Under 120 or over 380 words, all capitals, or no punctuation scores 0, and PTE then gives no marks for the whole essay.";

  return {
    words,
    marks: [
      { name: "Form", got: form, of: 2, note: formNote },
      { name: "Spelling", got: words ? Math.max(0, 2 - misspelled) : 0, of: 2, note: misspelled ? "One mistake scores 1. Two or more score 0." : "" },
    ],
    ideas: [],
    checks: [
      check("length", words >= 200 && words <= 300, `${words} words.`, `${words} words. Aim for 200 to 300.`),
      check("structure", paragraphs.length >= 4 && paragraphs.length <= 5, `${paragraphs.length} paragraphs.`, `${paragraphs.length} ${paragraphs.length === 1 ? "paragraph" : "paragraphs"}. Use four: introduction, two body paragraphs, conclusion. Press Enter between them.`),
      check("structure", /\b(?:i (?:\w+ )?(?:agree|disagree|believe|think|argue)|i would argue|in my (?:view|opinion)|my view|this essay)\b/i.test(`${paragraphs[0] ?? ""} ${last}`), "Your opinion is clear.", "Say what you think in the introduction and again in the conclusion: “I believe that…”."),
      check("structure", paragraphs.length > 1 && /\b(?:in conclusion|to conclude|to sum up|in summary|overall)\b/i.test(last), "There is a conclusion.", "End with a short conclusion that starts with “In conclusion” or “Overall”."),
      check("content", topicFound >= Math.ceil(item.topic.length * 0.6), "You write about the question.", "Some key words of the question are missing. Make sure you answer every part of it."),
      check("content", /\b(?:for example|for instance|such as)\b/i.test(text), "You give an example.", "Support each main idea with a specific example: “For example, …”."),
      check("linking", links.length >= 4, `${links.length} different linking words.`, `${links.length ? `Only ${links.length}` : "No"} linking ${links.length === 1 ? "word" : "words"} found. Add words such as “however”, “therefore” and “in addition”.`),
      check("repetition", !overused.length, "No word is used too often.", `Used many times: ${overused.map(([w, n]) => `“${w}” (${n})`).join(", ")}. Try synonyms.`),
      check("repetition", copiedShare(text, item.prompt, 7) < 0.08, "The question is in your own words.", "Parts of the question are copied. Say it in your own words."),
      check("structure", !long.length, "No sentence is too long.", `${long.length} ${long.length === 1 ? "sentence has" : "sentences have"} more than 40 words. Split long sentences so they are easy to follow.`),
    ],
    issues,
  };
}
