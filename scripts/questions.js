// Tools for new mock tests. Run "npm run questions" to see the commands. Steps: questions/README.md.

import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import EXAMPLES from "../content/examples.js";
import { TESTS } from "../content/mock/index.js";
import { FORMAT, readTest } from "../lib/question-format.js";
import { createSpeller } from "../lib/spelling.js";
import { testProblems } from "./quality.js";
import { reviewSheet } from "./review-sheet.js";

const PROJECT = fileURLToPath(new URL("..", import.meta.url));
export const speller = createSpeller(readFileSync(join(PROJECT, "content/words.txt"), "utf8"));
const readJson = (path, missing) => (existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : missing);
const hash = (content) => createHash("sha256").update(content).digest("hex");

/** `root` is the folder with drafts/, approved/ and approvals.json, and `included` the tests inside the extension. */
export function questionTools(root = join(PROJECT, "questions"), included = TESTS) {
  const draftPath = (id) => join(root, "drafts", `${id}.json`);
  const approvedPath = (id) => join(root, "approved", `${id}.json`);
  const sheetPath = (id) => join(root, "review", `${id}.html`);
  const approvals = () => readJson(join(root, "approvals.json"), {});
  const approvedIds = () => (existsSync(join(root, "approved")) ? readdirSync(join(root, "approved")) : []).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).sort((a, b) => a.slice(5) - b.slice(5));
  /** The exact content that is published, without spaces and unknown differences in layout. */
  const contentOf = (path) => JSON.stringify(JSON.parse(readFileSync(path, "utf8")));
  const others = (id) => [...included, EXAMPLES, ...approvedIds().filter((x) => x !== id).map((x) => readTest(readJson(approvedPath(x))))];
  const inspect = (id, path) => {
    const content = contentOf(path);
    const test = readTest(JSON.parse(content));
    if (test.id !== id) throw new Error(`The id inside ${path} is ${test.id}.`);
    if (included.some((t) => t.id === id)) throw new Error(`${id} already comes with ShabdaSathi. Use the next number.`);
    return { content, test, problems: testProblems(test, { pattern: included[0], others: others(id), speller }) };
  };

  return {
    others,
    nextId: () => {
      const drafts = existsSync(join(root, "drafts")) ? readdirSync(join(root, "drafts")).map((f) => /^(test-\d+)\.json$/.exec(f)?.[1]).filter(Boolean) : [];
      return `test-${Math.max(...[...included.map((t) => t.id), ...approvedIds(), ...drafts].map((id) => Number(id.slice(5)))) + 1}`;
    },
    saveDraft(file, notes) {
      if (existsSync(draftPath(file.id))) throw new Error(`${draftPath(file.id)} already exists.`);
      mkdirSync(join(root, "drafts"), { recursive: true });
      writeFileSync(draftPath(file.id), `${JSON.stringify(file, null, 2)}\n`);
      writeFileSync(join(root, "drafts", `${file.id}.notes.json`), `${JSON.stringify(notes, null, 2)}\n`);
      return draftPath(file.id);
    },

    /** All drafts that can be opened, as files. */
    drafts: () => (existsSync(join(root, "drafts")) ? readdirSync(join(root, "drafts")) : []).filter((f) => /^test-\d+\.json$/.test(f)).map((f) => readJson(join(root, "drafts", f))),

    /** Checks a draft and writes the page for the reviewer. */
    check(id) {
      if (!existsSync(draftPath(id))) throw new Error(`There is no draft ${draftPath(id)}.`);
      const { content, test, problems } = inspect(id, draftPath(id));
      mkdirSync(join(root, "review"), { recursive: true });
      writeFileSync(sheetPath(id), reviewSheet(test, { sha: hash(content), problems, notes: readJson(join(root, "drafts", `${id}.notes.json`), {}) }));
      return { problems, sheet: sheetPath(id) };
    },

    /** Records that a person read the test. Any later change makes the approval invalid. */
    approve(id, by) {
      if (!by?.trim()) throw new Error('Say who read the test: npm run questions -- approve test-4 --by "Name"');
      if (!existsSync(draftPath(id))) throw new Error(`There is no draft ${draftPath(id)}.`);
      const { content, problems } = inspect(id, draftPath(id));
      if (problems.length) throw new Error(`${id} still has ${problems.length} problems. Run "check" to see them.`);
      const sha = hash(content);
      if (!existsSync(sheetPath(id)) || !readFileSync(sheetPath(id), "utf8").includes(sha)) throw new Error(`The review page is missing or older than the draft. Run "check ${id}" and read it again.`);
      mkdirSync(join(root, "approved"), { recursive: true });
      writeFileSync(approvedPath(id), readFileSync(draftPath(id)));
      writeFileSync(join(root, "approvals.json"), `${JSON.stringify({ ...approvals(), [id]: { by: by.trim(), at: new Date().toISOString(), sha256: sha } }, null, 2)}\n`);
      rmSync(draftPath(id));
      rmSync(join(root, "drafts", `${id}.notes.json`), { force: true });
    },

    /** Builds the folder for the website: the privacy policy and all approved tests. */
    site(out = join(PROJECT, "dist/site")) {
      const tests = approvedIds().map((id) => {
        const { content, problems } = inspect(id, approvedPath(id));
        const sha256 = hash(content);
        if (approvals()[id]?.sha256 !== sha256) throw new Error(`${id} was changed after it was approved. Move it to drafts, then check and approve it again.`);
        if (problems.length) throw new Error(`${id} has problems: ${problems[0].message}`);
        return { id, sha256, content };
      });
      rmSync(out, { recursive: true, force: true });
      mkdirSync(join(out, "questions"), { recursive: true });
      for (const { id, content } of tests) writeFileSync(join(out, "questions", `${id}.json`), content);
      writeFileSync(join(out, "questions/index.json"), JSON.stringify({ format: FORMAT, tests: tests.map(({ id, sha256 }) => ({ id, sha256 })) }));
      for (const file of ["privacy.html", "style.css"]) cpSync(join(PROJECT, file), join(out, file));
      writeFileSync(join(out, ".nojekyll"), ""); // GitHub Pages then serves the files as they are
      return { out, ids: tests.map((t) => t.id) };
    },
  };
}

const HELP = `Commands:
  npm run questions -- draft [--topics "city life, space"]   Claude writes a new test (costs money, needs an account)
  npm run questions -- check test-4                          Finds mistakes and makes a page to read
  npm run questions -- preview                               Tries drafts in a test copy of ShabdaSathi on this computer
  npm run questions -- approve test-4 --by "Name"            Records that a person has read it
  npm run questions -- site                                  Builds the folder for your website`;

async function main() {
  const { positionals: [command, id], values } = parseArgs({ allowPositionals: true, options: { by: { type: "string" }, topics: { type: "string" } } });
  if (id && !/^test-[1-9]\d{0,3}$/.test(id)) throw new Error("The name of a test looks like test-4.");
  const tools = questionTools();
  const report = (name) => {
    const { problems, sheet } = tools.check(name);
    for (const { key, message } of problems) console.log(`  ${key || name}: ${message}`);
    console.log(problems.length ? `${problems.length} problems. Fix them in the draft, then check again.` : "No problems found by the computer.");
    console.log(`Page for the reviewer: ${sheet}`);
    if (problems.length) process.exitCode = 1;
  };
  if (command === "draft") {
    const { draftTest } = await import("./draft.js");
    const next = tools.nextId();
    const { file, notes } = await draftTest({ id: next, topics: values.topics, others: tools.others(next), speller, log: console.log });
    console.log(`Draft saved: ${tools.saveDraft(file, notes)}`);
    report(next);
  } else if (command === "check" && id) report(id);
  else if (command === "approve" && id) {
    tools.approve(id, values.by);
    console.log(`${id} is approved. Run "npm run questions -- site" to build the website folder.`);
  } else if (command === "preview") {
    const { preview } = await import("./preview.js");
    await preview(tools.drafts());
  } else if (command === "site") {
    const { out, ids } = tools.site();
    console.log(`Upload everything in ${out}\nTests: ${ids.join(", ") || "none yet"}`);
  } else console.log(HELP);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
