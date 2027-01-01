// Compares what was typed or said with the expected text and explains each difference.

const SMALL_WORDS = new Set(
  ("a an the of in on at to for from by with as and or but if than that this these those it its is are was were be been " +
   "has have had do does did will would can could may might must should not no so he she they we you i his her their our your")
    .split(" "),
);
const ENDINGS = ["", "s", "es", "d", "ed", "r", "er", "ing", "ly", "y", "ies", "ied", "'s"];

export const splitWords = (text) =>
  text.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9']+/g, " ").trim().split(" ").filter(Boolean);

export function editDistance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
}

const similar = (a, b) => 1 - editDistance(a, b) / Math.max(a.length, b.length) >= 0.5;

function differsOnlyInEnding(a, b) {
  let same = 0;
  while (same < a.length && a[same] === b[same]) same++;
  return same >= 3 && ENDINGS.includes(a.slice(same)) && ENDINGS.includes(b.slice(same));
}

/**
 * Lines up two word lists in order, keeping as many matches as possible and pairing
 * similar words. Returns [expectedIndex | -1, answerIndex | -1] steps.
 */
function align(a, b) {
  const pairCost = (x, y) => (x === y ? 0 : similar(x, y) ? 1.5 : Infinity);
  const cost = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length; i >= 0; i--) {
    for (let j = b.length; j >= 0; j--) {
      if (i === a.length || j === b.length) cost[i][j] = a.length - i + (b.length - j);
      else cost[i][j] = Math.min(cost[i + 1][j + 1] + pairCost(a[i], b[j]), cost[i + 1][j] + 1, cost[i][j + 1] + 1);
    }
  }
  const steps = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && cost[i][j] === cost[i + 1][j + 1] + pairCost(a[i], b[j])) steps.push([i++, j++]);
    else if (i < a.length && cost[i][j] === cost[i + 1][j] + 1) steps.push([i++, -1]);
    else steps.push([-1, j++]);
  }
  return steps;
}

/**
 * @param spoken  true for speaking tasks, where a near miss is about sound, not spelling.
 * @param isWord  tells a misspelling from a different real word (typed answers only).
 * @returns words   the expected words, each marked ok or not
 *          mistakes  [{ type, word, got }]; types are described in mistakes.js
 */
export function compare(expected, answer, { spoken = false, isWord = () => false } = {}) {
  const shown = expected.trim().split(/\s+/);
  const a = shown.map((w) => splitWords(w).join(""));
  const b = splitWords(answer);
  const words = shown.map((text, i) => ({ text, plain: a[i], ok: false }));
  const mistakes = [];
  const missed = [];
  const extra = [];

  for (const [i, j] of align(a, b)) {
    if (j === -1) missed.push(i);
    else if (i === -1) extra.push(j);
    else if (a[i] === b[j]) words[i].ok = true;
    else {
      const type = differsOnlyInEnding(a[i], b[j]) ? "ending" : spoken || isWord(b[j]) ? "replaced" : "spelling";
      mistakes.push({ type, word: a[i], got: b[j], at: i });
    }
  }

  for (const i of missed) {
    const moved = extra.findIndex((j) => b[j] === a[i]);
    if (moved !== -1) {
      extra.splice(moved, 1);
      // Typed answers earn the mark for each correct word; spoken ones must be in order.
      words[i].ok = !spoken;
      mistakes.push({ type: "order", word: a[i], got: "", at: i });
    } else {
      mistakes.push({ type: SMALL_WORDS.has(a[i]) ? "small" : "missed", word: a[i], got: "", at: i });
    }
  }
  for (const j of extra) mistakes.push({ type: "added", word: b[j], got: b[j], at: Infinity });

  mistakes.sort((x, y) => x.at - y.at);
  return {
    words,
    correct: words.filter((w) => w.ok).length,
    total: a.length,
    mistakes: mistakes.map(({ type, word, got }) => ({ type, word, got })),
  };
}

/** Repeat Sentence content, 0 to 3, from Pearson's score guide. */
export function repeatSentenceContent({ correct, total, mistakes }) {
  if (!mistakes.length) return 3;
  if (correct / total >= 0.5) return 2;
  return correct / total > 0.1 ? 1 : 0;
}

export function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
