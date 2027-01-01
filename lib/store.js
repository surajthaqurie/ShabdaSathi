// Saved words and when to review them. Each right answer moves a word up a level and
// waits longer before asking again; a wrong answer sends it back to the start.

/** How many entries are kept. */
export const LIMITS = { attempts: 500, results: 20 };
const REVIEW_DAYS = [0, 1, 3, 7, 14, 30];
const DAY_MS = 24 * 60 * 60 * 1000;

const same = (a, b) => a.toLowerCase() === b.toLowerCase();
const write = (saved) => chrome.storage.local.set({ saved });

export const getSaved = async () => (await chrome.storage.local.get({ saved: [] })).saved;
export const isDue = (item) => item.due <= Date.now();
export const daysUntilDue = (item) => Math.max(0, Math.ceil((item.due - Date.now()) / DAY_MS));

export async function isSaved(word) {
  return (await getSaved()).some((s) => same(s.word, word));
}

/** Adds words ({ word, translation, definition }) that are not saved yet, newest first. */
export async function saveWords(items) {
  const saved = await getSaved();
  const fresh = items.filter((item) => !saved.some((s) => same(s.word, item.word)));
  await write([...fresh.map((item) => ({ ...item, level: 0, due: Date.now() })), ...saved]);
}

export async function removeWord(word) {
  await write((await getSaved()).filter((s) => !same(s.word, word)));
}

export async function recordAnswer(word, correct) {
  const saved = await getSaved();
  const item = saved.find((s) => same(s.word, word));
  if (!item) return;
  item.level = correct ? Math.min(item.level + 1, REVIEW_DAYS.length - 1) : 0;
  item.due = Date.now() + REVIEW_DAYS[item.level] * DAY_MS;
  await write(saved);
}

// ---------- Settings ----------

const DEFAULTS = {
  agreed: false, // the person has seen what is sent where, and agreed
  voice: "", // "" = browser's choice, "mix" = a different accent each time, or a voice name
  accent: "en-US", // English variety the microphone listens for
  timed: false, // exam timing in practice
};

export const getSettings = async () => ({ ...DEFAULTS, ...(await chrome.storage.local.get({ settings: {} })).settings });
export async function changeSettings(changes) {
  await chrome.storage.local.set({ settings: { ...(await getSettings()), ...changes } });
}

// ---------- Practice history ----------

export const getAttempts = async () => (await chrome.storage.local.get({ attempts: [] })).attempts;

/** Keeps one result: { task, correct, total, mistakes: [{ type, word }] }, oldest first. */
export async function addAttempt({ task, correct, total, mistakes }) {
  const attempts = await getAttempts();
  attempts.push({ task, correct, total, mistakes: mistakes.map(({ type, word }) => ({ type, word })), at: Date.now() });
  await chrome.storage.local.set({ attempts: attempts.slice(-LIMITS.attempts) });
}

// ---------- Unfinished writing ----------

export const getDraft = async (task) => (await chrome.storage.local.get({ drafts: {} })).drafts[task];
export async function saveDraft(task, draft) {
  const { drafts } = await chrome.storage.local.get({ drafts: {} });
  await chrome.storage.local.set({ drafts: { ...drafts, [task]: draft } });
}

// ---------- Mock tests ----------

/** An unfinished test: { testId, parts, index, responses, clocks }, or null. */
export const getRun = async () => (await chrome.storage.local.get({ run: null })).run;
export const saveRun = (run) => chrome.storage.local.set({ run });

/** Finished tests, newest first: { testId, parts, responses, at }. */
export const getResults = async () => (await chrome.storage.local.get({ results: [] })).results;
export async function addResult(result) {
  await chrome.storage.local.set({ results: [result, ...(await getResults())].slice(0, LIMITS.results), run: null });
}

// ---------- Recent lookups, so repeated words open at once ----------

const CACHE_LIMIT = 300;
const CACHE_DAYS = 60;

export async function getCached(word) {
  const { cache } = await chrome.storage.local.get({ cache: [] });
  const hit = cache.find((c) => same(c.word, word));
  return hit && Date.now() - hit.at < CACHE_DAYS * DAY_MS ? hit : null;
}
export async function cacheLookup(item) {
  const { cache } = await chrome.storage.local.get({ cache: [] });
  const others = cache.filter((c) => !same(c.word, item.word));
  await chrome.storage.local.set({ cache: [{ ...item, at: Date.now() }, ...others].slice(0, CACHE_LIMIT) });
}

// ---------- Backup ----------

/** Everything that belongs in a backup. Settings and recent lookups stay with the browser. */
export const getEverything = () => chrome.storage.local.get({ saved: [], attempts: [], results: [], run: null, drafts: {} });
export const setEverything = (data) => chrome.storage.local.set(data);
export const getLastBackup = async () => (await chrome.storage.local.get({ lastBackup: 0 })).lastBackup;
export const setLastBackup = (time) => chrome.storage.local.set({ lastBackup: time });

export const deleteEverything = () => Promise.all([chrome.storage.local.clear(), chrome.storage.session.clear()]);
