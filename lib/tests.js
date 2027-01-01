// All mock tests: the ones that come with ShabdaSathi and newer ones from its website.

import { TESTS } from "../content/mock/index.js";
import { QUESTIONS_URL } from "./config.js";
import { FORMAT, readTest } from "./question-format.js";

const HOUR = 60 * 60 * 1000;
const CHECK_EVERY = 24 * HOUR;
const RETRY_AFTER = HOUR; // when the last check didn't work
const MAX_BYTES = 400_000;
const MAX_TESTS = 60;
const TIMEOUT = 20_000;

/** What is kept: { checkedAt, ok, files: [{ id, sha256, addedAt, retired, file }] } */
const EMPTY = { checkedAt: 0, ok: false, files: [] };
const load = async () => (await chrome.storage.local.get({ online: EMPTY })).online;
const save = (online) => chrome.storage.local.set({ online });
export const getLastCheck = async () => (({ checkedAt, ok }) => ({ checkedAt, ok }))(await load());

const isIncluded = (id) => TESTS.some((t) => t.id === id);
const numberOf = ({ id }) => Number(id.slice(5));

/** Every test that can be used. `retired` tests are only for reports and unfinished tests. */
export async function allTests() {
  const { files } = await load();
  const online = files.filter((f) => !isIncluded(f.id)).flatMap(({ file, addedAt, retired }) => {
    try {
      return [{ ...readTest(file), addedAt, retired }];
    } catch {
      return []; // saved by another version of ShabdaSathi
    }
  });
  return [...TESTS, ...online.sort((a, b) => numberOf(a) - numberOf(b))];
}

async function download(address) {
  const response = await fetch(address, { cache: "no-cache", credentials: "omit", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(TIMEOUT) });
  if (!response.ok) throw new Error(`${response.status} ${address}`);
  const bytes = await response.arrayBuffer();
  if (bytes.byteLength > MAX_BYTES) throw new Error(`Too large: ${address}`);
  return bytes;
}
const parse = (bytes) => JSON.parse(new TextDecoder().decode(bytes));
const sha256 = async (bytes) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].map((b) => b.toString(16).padStart(2, "0")).join("");

async function downloadTest(base, { id, sha256: expected }) {
  // The checksum in the address makes sure that no older copy is used.
  const bytes = await download(new URL(`${id}.json?v=${expected.slice(0, 12)}`, base));
  if ((await sha256(bytes)) !== expected) throw new Error(`${id} differs from the list`);
  const file = parse(bytes);
  if (readTest(file).id !== id) throw new Error(`${id} has another name inside`);
  return file;
}

/** Tests that a report or the unfinished test still needs. */
async function usedTests() {
  const { results, run } = await chrome.storage.local.get({ results: [], run: null });
  return new Set([...results, ...(run ? [run] : [])].map((r) => r.testId));
}

async function update(base, force) {
  const online = await load();
  const age = Date.now() - online.checkedAt;
  if (!force && age >= 0 && age < (online.ok ? CHECK_EVERY : RETRY_AFTER)) return { status: "recent", added: 0 };

  const finish = async (status, files = online.files, added = 0) => {
    await save({ checkedAt: Date.now(), ok: status === "ok", files });
    return { status, added };
  };

  let index;
  try {
    index = parse(await download(new URL("index.json", base)));
  } catch {
    return finish("offline");
  }
  if (Number.isInteger(index?.format) && index.format > FORMAT) return finish("outdated");
  const isEntry = (t) => /^test-[1-9]\d{0,3}$/.test(t?.id) && /^[0-9a-f]{64}$/.test(t.sha256);
  if (index?.format !== FORMAT || !Array.isArray(index.tests) || index.tests.length > MAX_TESTS || !index.tests.every(isEntry)) return finish("broken");

  // One bad file must not keep the other tests from arriving.
  const wanted = index.tests.filter((t) => !isIncluded(t.id));
  let added = 0;
  let failed = 0;
  const files = [];
  for (const entry of wanted) {
    const mine = online.files.find((f) => f.id === entry.id);
    if (mine?.sha256 === entry.sha256) {
      files.push({ ...mine, retired: false });
      continue;
    }
    try {
      const file = await downloadTest(base, entry);
      files.push({ id: entry.id, sha256: entry.sha256, addedAt: mine?.addedAt ?? Date.now(), retired: false, file });
      if (!mine) added++;
    } catch {
      failed++;
      if (mine) files.push(mine);
    }
  }
  // A test that was taken back is no longer offered, but its old reports still open.
  const used = await usedTests();
  for (const mine of online.files) if (used.has(mine.id) && !files.some((f) => f.id === mine.id)) files.push({ ...mine, retired: true });
  return finish(failed ? "broken" : "ok", files, added);
}

/**
 * Looks for new tests, at most once a day unless `force` is set. Call it only after the person agreed.
 * @returns { status, added }: status is "off", "recent", "ok", "offline", "broken" or "outdated"
 */
export async function updateTests({ force = false, base = QUESTIONS_URL } = {}) {
  if (!base) return { status: "off", added: 0 };
  // Two open tabs must not do this at the same time.
  return navigator.locks.request("update-tests", () => update(base, force));
}
