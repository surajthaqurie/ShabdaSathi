// Offline spelling check against content/words.txt. It has seven groups, from common to rare, each in alphabetical order.

import { editDistance } from "./score.js";

/** A full stop here does not end a sentence. */
const ABBREVIATION = /\b(?:Dr|Mr|Mrs|Ms|Prof|St|vs|e\.g|i\.e)\.$/;

export function createSpeller(text) {
  const rank = new Map(text.split("\n").filter(Boolean).map((word, i) => [word, i]));
  const levels = new Map();
  let group = 1;
  let previous = "";
  for (const word of rank.keys()) {
    if (word < previous) group++; // the alphabet starts again
    levels.set(word, group);
    previous = word;
  }
  const isWord = (word) => {
    const w = word.toLowerCase().replace(/’/g, "'").replace(/'s$|s'$/, (m) => (m === "s'" ? "s" : ""));
    return w.length === 1 || rank.has(w) || /\d/.test(w) || /'/.test(w);
  };

  /** Up to three likely spellings: fewest letter changes first, then most common. */
  function suggest(word) {
    const w = word.toLowerCase();
    let found = [...new Set(changes(w))].filter((c) => rank.has(c));
    if (!found.length && w.length > 3) {
      // Two letters wrong: compare with words of a similar length that start the same way.
      found = [...rank.keys()].filter((c) => c[0] === w[0] && Math.abs(c.length - w.length) <= 2 && editDistance(c, w) <= 2);
    }
    return found.sort((x, y) => rank.get(x) - rank.get(y)).slice(0, 3);
  }

  /** Misspelled words in a text: [{ word, suggestions }]. Names are skipped: words with a capital inside a sentence, anywhere in the text. */
  function check(content) {
    const seen = new Map();
    const names = new Set([...content.matchAll(/(?<=[a-z,;] )[A-Z][a-z]+/g)].map((m) => m[0]));
    for (const match of content.matchAll(/[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’]*/g)) {
      const word = match[0].replace(/['’]+$/, "");
      const before = content.slice(0, match.index).trimEnd();
      const startsSentence = !before || (/[.!?:"“]$/.test(before) && !ABBREVIATION.test(before)) || /\n\s*$/.test(content.slice(0, match.index));
      const isName = /^[A-Z]/.test(word) && !startsSentence;
      if (names.has(word.replace(/['’]s$/, ""))) continue;
      if (/[À-ÿ]/.test(word)) continue; // café, Conté: not in the word list
      if (isName || /^[A-Z]{2,}s?$/.test(word) || isWord(word) || seen.has(word.toLowerCase())) continue;
      seen.set(word.toLowerCase(), { word, suggestions: suggest(word) });
    }
    return [...seen.values()];
  }

  /** 1 for the most common words, up to 7 for very rare ones, and Infinity for unknown words. */
  const level = (word) => levels.get(word) ?? Infinity;

  return { isWord, suggest, check, level };
}

// Every string one letter change away.
function changes(word) {
  const letters = "abcdefghijklmnopqrstuvwxyz";
  const out = [];
  for (let i = 0; i <= word.length; i++) {
    const start = word.slice(0, i);
    const end = word.slice(i);
    if (end) out.push(start + end.slice(1));
    if (end.length > 1) out.push(start + end[1] + end[0] + end.slice(2));
    for (const c of letters) {
      out.push(start + c + end);
      if (end) out.push(start + c + end.slice(1));
    }
  }
  return out;
}

let loading;
/** The shared speller, loaded the first time it is needed. */
export function loadSpeller() {
  loading ??= fetch(new URL("../content/words.txt", import.meta.url)).then((r) => r.text()).then(createSpeller);
  return loading;
}
