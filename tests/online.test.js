// New mock tests from the website: reading files, updating, and the tools that make them.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { TESTS } from "../content/mock/index.js";
import { createBackup, readBackup } from "../lib/backup.js";
import { validResponses } from "../lib/exam.js";
import { readItem, readTest } from "../lib/question-format.js";
import { allTests, updateTests } from "../lib/tests.js";
import { asPuzzle, draftTest, parseAnswer } from "../scripts/draft.js";
import { perfectAnswer } from "../scripts/quality.js";
import { questionTools, speller } from "../scripts/questions.js";

/** A finished test in the form of a file. */
const toFile = (t, id = t.id) => structuredClone({ id, ...Object.fromEntries(t.parts.map((p) => [p.id, p.items])) });
const FOUR = toFile(TESTS[2], "test-4");
const sorted = (v) => JSON.parse(JSON.stringify(v, (_, x) => (x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort()) : x)));

// ---------- Reading files ----------

test("a file gives the same test as the one inside ShabdaSathi", () => {
  for (const t of TESTS) assert.deepEqual(sorted(readTest(JSON.parse(JSON.stringify(toFile(t))))), sorted(t));
});

test("unknown fields are left out", () => {
  const item = readItem("reading", { ...FOUR.reading.find((i) => i.type === "chooseOne"), onclick: "x", html: "<b>" });
  assert.ok(!("onclick" in item) && !("html" in item));
});

test("broken or harmful questions are refused with the place of the mistake", () => {
  const find = (part, type) => structuredClone(FOUR[part].find((i) => i.type === type));
  const bad = [
    ["reading", "chooseOne", (i) => (i.answer = 9), /answer/],
    ["reading", "chooseOne", (i) => (i.answer = "1"), /answer/],
    ["reading", "chooseMany", (i) => (i.answers = [0, 0]), /twice/],
    ["reading", "dropdown", (i) => (i.text = "A [[a|b]] gap"), /4 words/],
    ["reading", "dragGaps", (i) => (i.text = "An open [[gap"), /closed/],
    ["reading", "dragGaps", (i) => (i.text = "No gap"), /gaps/],
    ["reading", "reorder", (i) => (i.sentences = ["One."]), /sentences/],
    ["speaking", "read", (i) => (i.text = "x".repeat(5000)), /3000/],
    ["speaking", "read", (i) => (i.text = { toString: "x" }), /text/],
    // These become search patterns. The first one would freeze the page.
    ["speaking", "lecture", (i) => (i.ideas[0].words = [["(a+)+$"]]), /special characters/],
    ["speaking", "lecture", (i) => (i.ideas[0].words = [["["]]), /special characters/],
    ["speaking", "essay", (i) => (i.topic = [[".*"]]), /special characters/],
    ["speaking", "image", (i) => (i.chart = { kind: "constructor", title: "x" }), /chart/],
    ["speaking", "image", (i) => (i.chart = { kind: "columns", title: "x", unit: "y", labels: ["a", "b"], values: [1] }), /values/],
    ["speaking", "image", (i) => (i.chart = { kind: "columns", title: "x", unit: "y", labels: ["a", "b"], values: [0, 0] }), /above 0/],
    ["speaking", "image", (i) => (i.chart = { kind: "pie", title: "x", labels: ["a", "b"], values: [50, 60] }), /100/],
    ["speaking", "discussion", (i) => (i.lines[0] = [7, "Hi"]), /lines/],
    ["speaking", "read", (i) => (i.type = "dropdown"), /types/],
  ];
  for (const [part, type, change, message] of bad) {
    const item = find(part, type);
    change(item);
    assert.throws(() => readItem(part, item), message, `${type} ${change}`);
  }
  for (const value of [null, [], {}, { ...FOUR, id: "../x" }, { ...FOUR, id: "__proto__" }, { ...FOUR, reading: [] }, { ...FOUR, listening: undefined }]) assert.throws(() => readTest(value));
});

// ---------- Updating ----------

/** A browser with empty storage and a website with the given files. */
function setUp(files) {
  const site = { files, requests: [], down: false };
  const stored = {};
  globalThis.chrome = { storage: { local: { get: async (d) => structuredClone({ ...d, ...Object.fromEntries(Object.keys(d).filter((k) => k in stored).map((k) => [k, stored[k]])) }), set: async (v) => Object.assign(stored, structuredClone(v)) } } };
  if (!globalThis.navigator?.locks) Object.defineProperty(globalThis, "navigator", { configurable: true, value: { locks: { request: (_, run) => run() } } });
  globalThis.fetch = async (url) => {
    site.requests.push(String(url));
    if (site.down) throw new TypeError("Failed to fetch");
    const name = new URL(url).pathname.split("/").at(-1);
    return name in site.files ? new Response(site.files[name]) : new Response("", { status: 404 });
  };
  return { site, stored };
}
const publish = (...files) => {
  const contents = files.map((f) => [f.id, JSON.stringify(f)]);
  return {
    "index.json": JSON.stringify({ format: 1, tests: contents.map(([id, c]) => ({ id, sha256: createHash("sha256").update(c).digest("hex") })) }),
    ...Object.fromEntries(contents.map(([id, c]) => [`${id}.json`, c])),
  };
};
const BASE = "https://example.com/questions/";
const check = () => updateTests({ base: BASE, force: true });
const ids = async () => (await allTests()).filter((t) => !t.retired).map((t) => t.id);

test("without an address, nothing is requested", async () => {
  const { site } = setUp({});
  assert.deepEqual(await updateTests({ base: "", force: true }), { status: "off", added: 0 });
  assert.equal(site.requests.length, 0);
});

test("new tests are added in order, once, and work offline", async () => {
  const { site } = setUp(publish(toFile(TESTS[1], "test-10"), FOUR));
  assert.deepEqual(await check(), { status: "ok", added: 2 });
  assert.deepEqual(await ids(), ["test-1", "test-2", "test-3", "test-4", "test-10"]);
  const before = site.requests.length;
  assert.deepEqual(await check(), { status: "ok", added: 0 });
  assert.equal(site.requests.length, before + 1, "only the list is loaded again");
  site.down = true;
  assert.equal((await check()).status, "offline");
  assert.equal((await ids()).length, 5);
});

test("it looks once a day, and again after an hour when it failed", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 1_800_000_000_000 });
  const { site } = setUp(publish(FOUR));
  const auto = () => updateTests({ base: BASE });
  assert.equal((await auto()).status, "ok");
  assert.equal((await auto()).status, "recent");
  t.mock.timers.tick(25 * 3600_000);
  site.down = true;
  assert.equal((await auto()).status, "offline");
  t.mock.timers.tick(30 * 60_000);
  assert.equal((await auto()).status, "recent");
  t.mock.timers.tick(31 * 60_000);
  assert.equal((await auto()).status, "offline");
});

test("a damaged file is refused, and the other tests still arrive", async () => {
  const files = publish(FOUR, toFile(TESTS[1], "test-5"), { ...toFile(TESTS[0], "test-6"), reading: [] });
  files["test-4.json"] = files["test-4.json"].replace("Rice", "Nice");
  setUp(files);
  assert.deepEqual(await check(), { status: "broken", added: 1 });
  assert.deepEqual(await ids(), ["test-1", "test-2", "test-3", "test-5"]);
});

test("a wrong list changes nothing", async () => {
  const { site } = setUp(publish(FOUR));
  await check();
  const entry = { id: "test-5", sha256: "0".repeat(64) };
  for (const [index, status] of [["<html>", "offline"], ["null", "broken"], ['{"format":1}', "broken"], ['{"format":2,"tests":[]}', "outdated"],
    [JSON.stringify({ format: 1, tests: [{ ...entry, id: "../../evil" }] }), "broken"], [JSON.stringify({ format: 1, tests: Array(61).fill(entry) }), "broken"]]) {
    site.files = { "index.json": index };
    assert.equal((await check()).status, status, index.slice(0, 40));
    assert.equal((await ids()).length, 4);
  }
});

test("a test inside ShabdaSathi can't be replaced from the website", async () => {
  const { site } = setUp(publish({ ...FOUR, id: "test-1" }));
  assert.deepEqual(await check(), { status: "ok", added: 0 });
  assert.equal(site.requests.length, 1);
});

test("a corrected test replaces the old one, and old answers that no longer fit are left out", async () => {
  const { site } = setUp(publish(FOUR));
  await check();
  const better = structuredClone(FOUR);
  const place = better.reading.findIndex((i) => i.type === "chooseOne");
  better.reading[place].options = better.reading[place].options.slice(0, 2);
  better.reading[place].answer = 0;
  site.files = publish(better);
  assert.deepEqual(await check(), { status: "ok", added: 0 });
  const now = (await allTests()).at(-1);
  assert.equal(now.parts[1].items[place].options.length, 2);
  assert.deepEqual(validResponses(now, ["reading"], { [`reading-${place}`]: 3, "reading-99": 1 }), {});
});

test("a test that was taken back is no longer offered, but its report still opens", async () => {
  const { site, stored } = setUp(publish(FOUR, toFile(TESTS[1], "test-5")));
  await check();
  stored.results = [{ testId: "test-4", parts: ["reading"], responses: {}, at: 1 }];
  site.files = publish();
  await check();
  assert.deepEqual(await ids(), ["test-1", "test-2", "test-3"]);
  assert.deepEqual((await allTests()).filter((t) => t.retired).map((t) => t.id), ["test-4"]);
  site.files = publish(FOUR);
  await check();
  assert.ok((await ids()).includes("test-4"));
});

test("a backup keeps reports of online tests, and counts those that are missing", async () => {
  const backup = createBackup({ saved: [], attempts: [], drafts: {}, run: null, results: [{ testId: "test-4", parts: ["reading"], responses: {}, at: 5 }] });
  assert.deepEqual([readBackup(backup).data.results.length, readBackup(backup).missing], [0, 1]);
  const known = readBackup(backup, [...TESTS, readTest(FOUR)]);
  assert.deepEqual([known.data.results.length, known.missing], [1, 0]);
});

// ---------- Tools ----------

/** Pretends that test 3 is not part of ShabdaSathi, so that its questions can be used as a new test. */
const newTools = () => {
  const root = mkdtempSync(join(tmpdir(), "shabdasathi-"));
  return { root, tools: questionTools(root, TESTS.slice(0, 2)) };
};

test("a test is published only after the check and the approval, and not when it was changed", async () => {
  const { root, tools } = newTools();
  const out = join(root, "site");
  const draft = join(root, "drafts/test-4.json");
  tools.saveDraft(FOUR, { "reading-5": "two answers fit" });
  assert.deepEqual(tools.site(out).ids, [], "a draft is never published");
  assert.throws(() => tools.approve("test-4", "A Reader"), /review page/);
  assert.deepEqual(tools.check("test-4").problems, []);
  assert.match(readFileSync(join(root, "review/test-4.html"), "utf8"), /two answers fit/);
  assert.throws(() => tools.approve("test-4", " "), /who read/);

  const changed = structuredClone(FOUR);
  changed.speaking[0].text += " Please speak clearly.";
  writeFileSync(draft, JSON.stringify(changed));
  assert.throws(() => tools.approve("test-4", "A Reader"), /older than the draft/);
  tools.check("test-4");
  tools.approve("test-4", "A Reader");
  assert.deepEqual(tools.site(out).ids, ["test-4"]);
  assert.equal(tools.nextId(), "test-5");

  // What the tools publish is what ShabdaSathi accepts, and the name of the reader is not in it.
  const files = Object.fromEntries(["index.json", "test-4.json"].map((f) => [f, readFileSync(join(out, "questions", f), "utf8")]));
  assert.ok(!JSON.stringify(files).includes("A Reader"));
  setUp(files);
  assert.deepEqual(await check(), { status: "ok", added: 1 });

  writeFileSync(join(root, "approved/test-4.json"), JSON.stringify(FOUR));
  assert.throws(() => tools.site(out), /changed after it was approved/);
});

test("the check finds copies, wrong lengths, language mistakes and text that could be code", () => {
  const { root, tools } = newTools();
  const bad = structuredClone(FOUR);
  bad.speaking[1] = structuredClone(TESTS[0].parts[0].items[1]);
  bad.speaking[7].text = "Hello.";
  bad.speaking[8].text = "The studants was waiting in front of the main building.";
  bad.reading[5].why = "<script>alert(1)</script>";
  tools.saveDraft(bad, {});
  const messages = tools.check("test-4").problems.map((p) => `${p.key} ${p.message}`).join("\n");
  for (const part of [/speaking-1 .*already in Mock test 1/, /speaking-7 The recording has 1 words/, /speaking-8 Spelling: “studants”/]) assert.match(messages, part);
  assert.ok(!readFileSync(join(root, "review/test-4.html"), "utf8").includes("<script>"));
});

/** Stands in for Claude: writes test 3 with one mistake, repairs it, and solves everything except one question. */
function fakeClaude({ stop = "end_turn" } = {}) {
  const requests = [];
  const answer = (prompt) => {
    if (prompt.startsWith("Write the part")) {
      const id = { Speaking: "speaking", Reading: "reading", Listening: "listening" }[/"(\w+)/.exec(prompt)[1]];
      const items = structuredClone(FOUR[id]);
      if (id === "listening") items[12].text = "Short.";
      return `Here is the part:\n\`\`\`json\n${JSON.stringify(items)}\n\`\`\``;
    }
    if (prompt.startsWith("These questions")) return JSON.stringify({ "listening-12": FOUR.listening[12] });
    const solved = Object.fromEntries(prompt.split("\n").filter((l) => l.startsWith('{"key":"')).map((l) => {
      const q = JSON.parse(l);
      const [part, i] = q.key.split("-");
      const item = FOUR[part][i];
      const best = perfectAnswer(item);
      const letter = (list, x) => Object.entries(list).find(([, v]) => v === x)[0];
      const reply = item.type === "reorder" ? item.sentences.map((s) => letter(q.sentences, s)) : item.type === "chooseMany" ? best.map((n) => letter(q.options, item.options[n])) : q.options ? letter(q.options, item.options[best]) : best;
      return [q.key, { answer: q.key === "reading-13" ? "Z" : reply, doubt: "" }];
    }));
    return JSON.stringify(solved);
  };
  return { requests, beta: { messages: { stream: (request) => {
    requests.push(request);
    return { finalMessage: async () => ({ stop_reason: stop, usage: { input_tokens: 10, output_tokens: 20 }, content: [{ type: "thinking", thinking: "" }, { type: "text", text: answer(request.messages[0].content) }] }) };
  } } } };
}

test("a draft by Claude is repaired, and doubtful questions are marked for the reader", async () => {
  const client = fakeClaude();
  const { file, notes } = await draftTest({ id: "test-4", others: TESTS.slice(0, 2), speller, log: () => {}, client });
  assert.deepEqual(file, FOUR);
  assert.deepEqual(Object.keys(notes), ["reading-13"]);
  assert.equal(client.requests.length, 5, "three parts, one repair, one solving round");
  const puzzle = client.requests.at(-1).messages[0].content;
  assert.ok(!/\[\[[a-z]/i.test(puzzle) && !puzzle.includes('"why"'), "the answers are not shown");
  await assert.rejects(draftTest({ id: "test-4", others: [], speller, log: () => {}, client: fakeClaude({ stop: "refusal" }) }), /declined/);
  await assert.rejects(draftTest({ id: "test-4", others: [], speller, log: () => {}, client: fakeClaude({ stop: "max_tokens" }) }), /cut off/);
});

test("strange replies don't stop the solving round", () => {
  for (const item of [...FOUR.speaking, ...FOUR.reading, ...FOUR.listening]) for (const reply of [undefined, null, 5, "", "ZZ", [], [null], {}]) assert.doesNotThrow(() => asPuzzle(item)?.read(reply));
  assert.deepEqual(parseAnswer('Sure: [1, 2]. '), [1, 2]);
  assert.throws(() => parseAnswer("No."), /no JSON/);
});
