// Tries online updates without a website: a test copy of ShabdaSathi, and a small web server that only this computer can reach.

import { createHash } from "node:crypto";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { TESTS } from "../content/mock/index.js";
import { FORMAT, readTest } from "../lib/question-format.js";
import { FILES } from "./files.js";

const PROJECT = fileURLToPath(new URL("..", import.meta.url));
const PORT = 8765;
const ADDRESS = `http://127.0.0.1:${PORT}/questions/`;

/** The questions of the last included test again, to have something to download when there is no draft. */
const sample = () => ({ id: `test-${TESTS.length + 1}`, ...Object.fromEntries(TESTS.at(-1).parts.map((p) => [p.id, p.items])) });

function buildCopy() {
  const folder = join(PROJECT, "dist/shabdasathi-test-copy");
  rmSync(folder, { recursive: true, force: true });
  mkdirSync(folder, { recursive: true });
  for (const file of FILES) cpSync(join(PROJECT, file), join(folder, file), { recursive: true });
  writeFileSync(join(folder, "lib/config.js"), `export const QUESTIONS_URL = "${ADDRESS}";\n`);
  const manifest = JSON.parse(readFileSync(join(folder, "manifest.json"), "utf8"));
  writeFileSync(join(folder, "manifest.json"), JSON.stringify({ ...manifest, name: "ShabdaSathi TEST COPY", short_name: "ShabdaSathi test" }, null, 2));
  return folder;
}

/** Runs until it is stopped with Ctrl+C. */
export async function preview(drafts) {
  const tests = drafts.length ? drafts : [sample()];
  const files = new Map(tests.map((t) => {
    readTest(t); // throws when ShabdaSathi couldn't open it
    return [`${t.id}.json`, JSON.stringify(t)];
  }));
  const sha256 = (content) => createHash("sha256").update(content).digest("hex");
  files.set("index.json", JSON.stringify({ format: FORMAT, tests: tests.map((t) => ({ id: t.id, sha256: sha256(files.get(`${t.id}.json`)) })) }));

  const server = createServer((request, response) => {
    const name = new URL(request.url, ADDRESS).pathname.split("/").at(-1);
    response.setHeader("Access-Control-Allow-Origin", "*");
    response.setHeader("Content-Type", "application/json");
    if (!files.has(name)) response.statusCode = 404;
    console.log(`${new Date().toLocaleTimeString("en")}  ${files.has(name) ? "sent" : "not found"}: ${name}`);
    response.end(files.get(name) ?? "");
  });
  await new Promise((resolve, reject) => {
    server.once("error", (error) => reject(error.code === "EADDRINUSE" ? new Error("The preview is already running in another window.") : error));
    server.listen(PORT, "127.0.0.1", resolve);
  });
  console.log(`Test copy: ${buildCopy()}
New tests: ${tests.map((t) => t.id).join(", ")}${drafts.length ? "" : ` (the questions of ${TESTS.at(-1).title} again, because there is no draft)`}
In chrome://extensions, turn on Developer mode, choose "Load unpacked" and select the test copy.
The website runs until you press Ctrl+C.`);
}
