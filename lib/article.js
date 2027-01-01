// Turns the text of a web page into exercises. Everything happens on this computer.

import { shuffle, splitWords } from "./score.js";

const MIN_WORDS = 30;
const MAX_WORDS = 60; // the longest Read aloud text in PTE
const GAPS = 4;
const EXTRA = 3;
const MAX_LEVEL = 3; // rarer words are mostly special terms (see lib/spelling.js)
const HARD_LIMIT = 15;

const ABBREVIATION = /\b(?:Dr|Mr|Mrs|Ms|Prof|St|vs|e\.g|i\.e|U\.S|No|Inc|Jr|Sr|[A-Z])\.$/;
const ENGLISH = new Set("the of and to in is that for was with are it on be by this from have not they which were their but".split(" "));
// Words that are too easy to guess, or where several others fit.
const FUNCTION_WORDS = new Set(`about above across after again against almost along already also although always among another
  around away back because been before behind being below between both came come could does doing done down during each either else
  enough even ever every from gave give goes going gone have having here himself however into itself just less like made make many
  might more most much must near never next none often once only onto other others over perhaps quite rather really same seem
  several shall should since some soon still such than that their them themselves then there therefore these they this those though
  through thus together took toward towards under until unless upon very want well went were what when where whether which while
  whom whose will with within without would your yours three four five seven eight nine eleven twelve fifteen twenty thirty
  ten tens hundreds thousands thirteen fourteen sixteen seventeen eighteen nineteen forty fifty sixty seventy eighty ninety hundred thousand million billion twenties thirties forties fifties sixties seventies
  eighties nineties first second third half`.split(/\s+/));

// Brackets with pronunciation signs or another alphabet, such as "(/ˈtiː/; Nepali: चिया)", can't be read aloud.
const FOREIGN = /\s*\((?=[^()]*(?:\/[^()/]+\/|[^\p{Script=Latin}\p{N}\p{P}\p{S}\p{Z}\p{M}]))[^()]*\)/gu;
const clean = (text) => text.replace(/[\u00ad\u200b-\u200f\ufeff]/g, "").replace(FOREIGN, "").replace(/\[[^\]]{0,20}\]|[[\]|]/g, "").replace(/\s+/g, " ").trim();
const wordCount = (text) => text.split(" ").filter((w) => /[\p{L}\d]/u.test(w)).length;

export function splitSentences(text) {
  const out = [];
  for (const { segment } of new Intl.Segmenter("en", { granularity: "sentence" }).segment(text)) {
    if (out.length && ABBREVIATION.test(out.at(-1).trim())) out[out.length - 1] += segment;
    else out.push(segment);
  }
  return out.map((s) => s.trim()).filter(Boolean);
}

export function isEnglish(paragraphs) {
  const text = paragraphs.join(" ");
  const letters = text.match(/\p{L}/gu)?.length ?? 0;
  const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
  return words.join("").length > letters * 0.8 && words.filter((w) => ENGLISH.has(w)).length > words.length * 0.15;
}

/** Cuts an article into passages of 30 to 60 words, made of whole sentences that follow each other. */
export function toPassages(paragraphs) {
  const passages = [];
  let current = [];
  const size = () => wordCount(current.join(" "));
  const finish = () => {
    if (size() >= MIN_WORDS) passages.push(current.join(" "));
    current = [];
  };
  for (const paragraph of paragraphs) {
    for (const sentence of splitSentences(clean(paragraph))) {
      // Headings, captions and cut-off lines are not sentences.
      if (!/^["'“‘(]?[\p{Lu}\d]/u.test(sentence) || !/[.!?]["'”’)]*$/.test(sentence) || wordCount(sentence) > MAX_WORDS) {
        finish();
        continue;
      }
      if (size() + wordCount(sentence) > MAX_WORDS) finish();
      current.push(sentence);
    }
    if (size() >= MIN_WORDS) finish();
  }
  finish();
  return passages;
}

/** Lowercase words with their place. Names, short forms and parts of hyphenated words are left out. */
const plainWords = (text) =>
  [...text.matchAll(/[\p{L}\d][\p{L}\d'’-]*/gu)].map((m, position) => ({ word: m[0], at: m.index, position })).filter(({ word }) => /^[a-z]{4,}$/.test(word));

const ending = (word) => /(?:ing|ed|ly|ion|ment|ness|ity|ous|ful|ive|able|al|s)$/.exec(word)?.[0] ?? "";

/**
 * A "fill in the blanks" question in the same form as in the mock tests, or null when the passage has too few
 * suitable words. `others` are passages that the wrong words may come from.
 */
export function makeBlanks(passage, others, speller) {
  const inPassage = splitWords(passage);
  const suits = ({ word }) => !FUNCTION_WORDS.has(word) && speller.level(word) <= MAX_LEVEL;
  const candidates = plainWords(passage).filter((w) => w.position >= 3 && suits(w) && inPassage.filter((x) => x === w.word).length === 1);

  // One gap in each part of the text, and never two close together.
  const gaps = [];
  for (let part = 0; part < GAPS; part++) {
    const inPart = ({ position }) => Math.floor((position / inPassage.length) * GAPS) === part;
    const [pick] = shuffle(candidates.filter((c) => inPart(c) && (!gaps.length || c.position - gaps.at(-1).position >= 4)));
    if (pick) gaps.push(pick);
  }
  if (gaps.length < 3) return null;

  // Wrong words with another ending than the answers are less likely to fit by accident.
  const endings = new Set(gaps.map((g) => ending(g.word)));
  const pool = [...new Set(others.flatMap((o) => plainWords(o).filter(suits).map((w) => w.word)))].filter((w) => !inPassage.includes(w));
  const backup = ["carefully", "decision", "traveling", "expensive", "suggested", "mountains"].filter((w) => !inPassage.includes(w) && !pool.includes(w));
  const ranked = [...shuffle(pool.filter((w) => !endings.has(ending(w)))), ...shuffle(backup), ...shuffle(pool.filter((w) => endings.has(ending(w))))];

  let text = passage;
  for (const { word, at } of [...gaps].reverse()) text = `${text.slice(0, at)}[[${word}]]${text.slice(at + word.length)}`;
  return { type: "dragGaps", text, extra: ranked.slice(0, EXTRA) };
}

/** "needles" to "needle", when the short form is at least as common. */
function baseForm(word, speller) {
  const forms = [
    [/ies$/, "y"], [/ves$/, "f"], [/ves$/, "fe"], [/ie(?:r|st)$/, "y"], [/(.)\1est$/, "$1"], [/est$/, ""], [/(s|x|z|ch|sh)es$/, "$1"], [/s$/, ""], [/ied$/, "y"],
    [/(.)\1(?:ed|ing)$/, "$1"], [/(?:ed|ing)$/, "e"], [/(?:ed|ing)$/, ""],
  ].filter(([end]) => end.test(word)).map(([end, to]) => word.replace(end, to));
  return forms.find((w) => w.length >= 3 && speller.level(w) <= speller.level(word)) ?? word;
}

/** Less common words of the article, in the order of the text: [{ word, sentence }]. Repeated words are chosen first. */
export function hardWords(paragraphs, speller) {
  const found = new Map();
  for (const sentence of paragraphs.flatMap((p) => splitSentences(clean(p)))) {
    for (const { word } of plainWords(sentence)) {
      const base = baseForm(word, speller);
      const level = speller.level(base);
      if (level === 1 || level > MAX_LEVEL || FUNCTION_WORDS.has(base)) continue;
      const entry = found.get(base) ?? { word: base, sentence, level, count: 0, place: found.size };
      entry.count++;
      found.set(base, entry);
    }
  }
  return [...found.values()]
    .sort((a, b) => b.count - a.count || b.level - a.level || a.place - b.place).slice(0, HARD_LIMIT)
    .sort((a, b) => a.place - b.place).map(({ word, sentence }) => ({ word, sentence }));
}
