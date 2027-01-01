// Dictionary and translation lookups. No DOM or chrome.* use, so this also runs in Node.

// The language meanings are translated into. Change this to support another one.
export const TARGET = { code: "ne", nativeName: "नेपाली" };

const DEFINITIONS_PER_PART = 3;
const TIMEOUT_MS = 10_000;

const get = (url) => fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });

export function cleanQuery(text) {
  return text.trim().replace(/\s+/g, " ").replace(/[.,!?;:]+$/, "");
}

/** English entry for a word, or null when the dictionary does not have it. */
export async function define(word) {
  let res = await get(dictionaryUrl(word));
  if (res.status === 404 && word !== word.toLowerCase()) {
    res = await get(dictionaryUrl(word.toLowerCase()));
  }
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Dictionary returned ${res.status}`);
  return parseEntries(await res.json());
}

const dictionaryUrl = (word) =>
  `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`;

// A word can have several entries (one per origin). Merge them by part of speech.
function parseEntries(entries) {
  const phonetics = entries.flatMap((e) => e.phonetics ?? []);
  const parts = new Map();
  const synonyms = new Set();

  for (const meaning of entries.flatMap((e) => e.meanings ?? [])) {
    const definitions = parts.get(meaning.partOfSpeech) ?? [];
    definitions.push(...meaning.definitions.map((d) => ({ text: d.definition, example: d.example ?? "" })));
    parts.set(meaning.partOfSpeech, definitions);
    for (const s of meaning.synonyms ?? []) synonyms.add(s);
  }

  return {
    ipa: entries.find((e) => e.phonetic)?.phonetic ?? phonetics.find((p) => p.text)?.text ?? "",
    audio: phonetics.find((p) => p.audio)?.audio ?? "",
    // The part of speech with the most senses is usually the common one, so it goes first.
    parts: [...parts]
      .sort(([, a], [, b]) => b.length - a.length)
      .map(([partOfSpeech, definitions]) => ({
        partOfSpeech,
        definitions: definitions.slice(0, DEFINITIONS_PER_PART),
      })),
    synonyms: [...synonyms].slice(0, 6),
  };
}

/** Translate a word: { text, roman, others }. Falls back to MyMemory if Google fails. */
export async function translateWord(word) {
  try {
    const data = await googleTranslate(word, ["t", "rm", "bd"]);
    // Google sometimes ends a single word like a sentence, with a danda or full stop.
    const text = joinSegments(data).replace(/[\s।.]+$/, "").trim();
    const roman = (data[0] ?? []).find((s) => s[0] == null && s[2])?.[2].replace(/[\s.]+$/, "") ?? "";
    const others = new Set((data[1] ?? []).flatMap((group) => group[1] ?? []));
    others.delete(text);
    return { text, roman, others: [...others].slice(0, 5), service: "Google Translate" };
  } catch {
    return { text: await myMemoryTranslate(word), roman: "", others: [], service: "MyMemory" };
  }
}

/** Translate several lines, keeping their order. Falls back to MyMemory if Google fails. */
export async function translateLines(lines) {
  const clean = lines.map((l) => l.replace(/\s+/g, " "));
  try {
    const data = await googleTranslate(clean.join("\n"), ["t"]);
    const translated = joinSegments(data).split("\n").map((l) => l.trim());
    // If the counts differ we can't tell which line is which.
    if (translated.length === lines.length) return translated;
  } catch {
    // Use the backup below.
  }
  return Promise.all(clean.map(myMemoryTranslate));
}

const joinSegments = (data) => (data[0] ?? []).map((s) => s[0] ?? "").join("");

async function googleTranslate(text, parts) {
  const params = new URLSearchParams({ client: "gtx", sl: "en", tl: TARGET.code, q: text });
  for (const p of parts) params.append("dt", p);
  const res = await get(`https://translate.googleapis.com/translate_a/single?${params}`);
  if (!res.ok) throw new Error(`Google Translate returned ${res.status}`);
  return res.json();
}

async function myMemoryTranslate(text) {
  const params = new URLSearchParams({ q: text, langpair: `en|${TARGET.code}` });
  const res = await get(`https://api.mymemory.translated.net/get?${params}`);
  const data = await res.json();
  // MyMemory reports errors such as a used-up quota in the body, with the message as the "translation".
  if (!res.ok || Number(data.responseStatus) !== 200) throw new Error("MyMemory failed");
  return data.responseData.translatedText.trim();
}
