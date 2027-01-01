import { STARTER_WORDS } from "../content/bank.js";
import { button, el } from "../lib/dom.js";
import { daysUntilDue, getSaved, isDue, removeWord, saveWords } from "../lib/store.js";
import { backupReminder } from "./backup.js";
import { actions, go, newScreen, lookupButton, show, translated } from "./shared.js";

const STARTER_BATCH = 10;

async function showWords() {
  const screen = newScreen();
  const saved = await getSaved();
  const reminder = await backupReminder(saved.length);
  if (!screen.current) return;
  const unused = STARTER_WORDS.filter((w) => !saved.some((s) => s.word.toLowerCase() === w.word));

  const buttons = [];
  if (saved.length) buttons.push(button("Start quiz", () => go("quiz"), "primary"));
  if (unused.length) {
    const batch = unused.slice(0, STARTER_BATCH);
    buttons.push(button(`Add ${batch.length} academic ${batch.length === 1 ? "word" : "words"}`, async () => {
      await saveWords(batch);
      showWords();
    }, saved.length ? "secondary" : "primary"));
  }

  const list = el("ul", "word-list");
  list.append(...saved.map(wordRow));
  show(
    el("p", "progress", saved.length
      ? `${saved.length} saved, ${saved.filter(isDue).length} to review now`
      : "Nothing saved yet. Click Save on any word you look up, or start with common academic words."),
    actions(...buttons),
    ...(reminder ? [reminder] : []),
    list,
  );
}

function wordRow(item) {
  const row = el("li");
  const word = lookupButton(item.word);
  word.append(translated("span", "meaning", item.translation));
  const days = daysUntilDue(item);
  const remove = button("Remove", async () => {
    await removeWord(item.word);
    showWords();
  }, "remove");
  remove.setAttribute("aria-label", `Remove ${item.word}`);
  row.append(word, el("span", "due", days ? `Review in ${days} ${days === 1 ? "day" : "days"}` : "Review now"), remove);
  if (item.definition) row.append(el("p", "definition", item.definition));
  return row;
}

export default { label: "My words", intro: "Words you saved, with when to review them next.", show: showWords };
