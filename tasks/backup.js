// "Save a backup" and "Restore a backup", used in Settings, on the welcome screen and in My words.

import { mergeBackup, readBackup, createBackup } from "../lib/backup.js";
import { button, el } from "../lib/dom.js";
import { allTests } from "../lib/tests.js";
import { getEverything, getLastBackup, setEverything, setLastBackup } from "../lib/store.js";
import { actions, go } from "./shared.js";

const MAX_BYTES = 30 * 1024 * 1024;
const REMIND_WORDS = 20;
const REMIND_DAYS = 30;

const longDate = (time) => new Date(time).toLocaleDateString("en", { day: "numeric", month: "long", year: "numeric" });
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const join = (parts) => (parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : parts[0] ?? "");

/** "24 words, 30 practice results and 1 mock test", without the kinds that are 0. */
const summary = ({ words, attempts, results, drafts, run }) => join([
  ...(words ? [plural(words, "word", "words")] : []),
  ...(attempts ? [plural(attempts, "practice result", "practice results")] : []),
  ...(results ? [plural(results, "mock test report", "mock test reports")] : []),
  ...(drafts ? [plural(drafts, "draft", "drafts")] : []),
  ...(run ? ["an unfinished mock test"] : []),
]);
const countOf = (data) => ({
  words: data.saved.length, attempts: data.attempts.length, results: data.results.length, run: Boolean(data.run),
  drafts: Object.values(data.drafts).reduce((n, d) => n + Object.values(d.texts ?? {}).filter((t) => t.trim()).length, 0),
});

export function download(name, type, ...parts) {
  const link = el("a");
  link.href = URL.createObjectURL(new Blob(parts, { type }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
}

/** Saves the file and returns a message, or returns "" when there is nothing to save. */
async function saveBackup() {
  const data = await getEverything();
  const contents = summary(countOf(data));
  if (!contents) return "";
  const now = new Date();
  const day = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
  const name = `shabdasathi-backup-${day}.json`;
  download(name, "application/json", createBackup(data, now.getTime()));
  await setLastBackup(now.getTime());
  return `Saved ${contents} in “${name}”. Look in your Downloads folder, and keep a copy somewhere safe, such as a USB stick or your email.`;
}

function statusLine() {
  const node = el("p", "backup-status");
  node.setAttribute("role", "status");
  return node;
}
function setStatus(node, text, kind = "") {
  node.className = `backup-status ${kind}`;
  node.textContent = text;
}

/** The "Restore a backup" button. Shows what is in the file first, and asks before adding it. */
function restoreParts(status, onDone) {
  const panel = el("div", "how");
  panel.hidden = true;
  const input = el("input");
  input.type = "file";
  input.accept = ".json,application/json";
  input.hidden = true;
  input.setAttribute("aria-label", "Backup file");
  const choose = button("Restore a backup", () => input.click(), "secondary");

  const close = () => {
    panel.hidden = true;
    choose.focus();
  };
  input.addEventListener("change", async () => {
    const [file] = input.files;
    input.value = ""; // so that the same file can be chosen again
    if (!file) return;
    panel.hidden = true;
    setStatus(status, "");
    try {
      if (file.size > MAX_BYTES) throw new Error("This file is too large to be a ShabdaSathi backup.");
      const { savedAt, data, missing } = readBackup(await file.text(), await allTests());
      const contents = summary(countOf(data));
      if (!contents) throw new Error("This backup is empty.");

      const confirm = button("Restore", async () => {
        confirm.disabled = true;
        try {
          const { data: merged, added } = mergeBackup(await getEverything(), data);
          await setEverything(merged);
          close();
          const news = summary(added);
          setStatus(status, news ? `Restored. Added ${news}.` : "Restored. You already had everything in this backup.", "good");
          onDone?.();
        } catch {
          confirm.disabled = false;
          setStatus(status, "The backup couldn't be restored, and nothing was changed. Try again.", "error");
        }
      }, "primary");
      panel.replaceChildren(
        el("h3", "", savedAt ? `Backup from ${longDate(savedAt)}` : "Your backup"),
        el("p", "", `It has ${contents}.`),
        el("p", "", "This will be added to what you have now. Nothing will be deleted."),
        ...(missing ? [el("p", "", `${missing === 1 ? "One mock test report needs a test" : `${missing} mock test reports need tests`} that this browser doesn't have yet. Keep the file, and restore it again after the new tests have arrived.`)] : []),
        actions(confirm, button("Cancel", close, "secondary")),
      );
      panel.hidden = false;
      confirm.focus();
    } catch (error) {
      setStatus(status, error.message, "error");
    }
  });
  return { choose, input, panel };
}

/** Save and restore, with the date of the last backup. */
export async function backupControl() {
  const box = el("div");
  const status = statusLine();
  const last = await getLastBackup();
  setStatus(status, last ? `Last backup: ${longDate(last)}` : "You haven't saved a backup yet.");
  const words = button("Open My words", () => go("words"), "secondary");
  words.hidden = true;
  const { choose, input, panel } = restoreParts(status, () => (words.hidden = false));
  const save = button("Save a backup", async () => {
    const message = await saveBackup();
    setStatus(status, message || "There is nothing to save yet. Save a word or practice first.", message ? "good" : "");
  }, "primary");
  box.append(actions(save, choose, words), input, panel, status);
  return box;
}

/** Only the restore button, for the welcome screen on a new computer. */
export function restoreControl() {
  const box = el("div");
  const status = statusLine();
  const { choose, input, panel } = restoreParts(status);
  box.append(actions(choose), input, panel, status);
  return box;
}

/** A short reminder for people with many words and no recent backup, or null. */
export async function backupReminder(wordCount) {
  const last = await getLastBackup();
  if (wordCount < REMIND_WORDS || (last && Date.now() - last < REMIND_DAYS * 24 * 60 * 60 * 1000)) return null;
  const box = el("div", "reminder");
  const text = el("p", "", last ? `Your last backup was on ${longDate(last)}.` : "Your words are only in this browser. Save a backup so you don't lose them.");
  text.setAttribute("role", "status");
  const save = button("Save a backup", async () => {
    text.textContent = await saveBackup();
    save.remove();
  }, "secondary");
  box.append(text, save);
  return box;
}
