// Builds the ZIP for the Chrome Web Store in dist/, with only the files the extension needs.
// It stops when a test fails, so that no version with a broken question or feature is released.
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { QUESTIONS_URL } from "../lib/config.js";
import { FILES } from "./files.js";

const stop = (message) => {
  console.error(`No package was built. ${message}`);
  process.exit(1);
};

const { version } = JSON.parse(readFileSync("manifest.json", "utf8"));
if (JSON.parse(readFileSync("package.json", "utf8")).version !== version) stop("The version in manifest.json and package.json must be the same.");
if (QUESTIONS_URL && !/^https:\/\/.+\/$/.test(QUESTIONS_URL)) stop("QUESTIONS_URL in lib/config.js must start with https:// and end with a slash.");
try {
  execFileSync(process.execPath, ["--test"], { stdio: "pipe" });
} catch (error) {
  stop(`A test failed:\n${error.stdout}`);
}

const folder = `dist/shabdasathi-${version}`;
rmSync(folder, { recursive: true, force: true });
rmSync(`${folder}.zip`, { force: true });
mkdirSync(folder, { recursive: true });
for (const file of FILES) cpSync(file, `${folder}/${file}`, { recursive: true });

if (process.platform === "win32") {
  // The tar that comes with Windows writes ZIP files. Name it in full, because Git has another one.
  execFileSync(`${process.env.SystemRoot}\\System32\\tar.exe`, ["-a", "-c", "-f", `../shabdasathi-${version}.zip`, "*"], { cwd: folder });
} else {
  execFileSync("zip", ["-qr", `../shabdasathi-${version}.zip`, "."], { cwd: folder });
}
console.log(`${folder}.zip`);
if (!QUESTIONS_URL) console.log("Online mock tests are off, because QUESTIONS_URL in lib/config.js is empty.");
