import { el } from "./lib/dom.js";
import { getSettings } from "./lib/store.js";
import { updateTests } from "./lib/tests.js";
import blanks from "./tasks/blanks.js";
import dictation from "./tasks/dictation.js";
import examples from "./tasks/examples.js";
import guide from "./tasks/guide.js";
import mock from "./tasks/mock.js";
import progress from "./tasks/progress.js";
import quiz from "./tasks/quiz.js";
import settings from "./tasks/settings.js";
import { closeLookup, newScreen, show } from "./tasks/shared.js";
import { readAloud, repeatSentence } from "./tasks/speaking.js";
import webpage from "./tasks/webpage.js";
import welcome from "./tasks/welcome.js";
import words from "./tasks/words.js";
import { essay, summary } from "./tasks/writing.js";

const MENU = {
  Learn: { guide, examples, words, quiz },
  Test: { mock },
  Practice: { read: readAloud, repeat: repeatSentence, summary, essay, blanks, dictation, page: webpage },
  You: { mistakes: progress, settings },
};
const MODES = { welcome, ...Object.assign({}, ...Object.values(MENU)) };

const $ = (id) => document.getElementById(id);

/** In a narrow window, the list of exercises is behind a button. In a wide one it is always there. */
function openMenu(open) {
  $("menu").setAttribute("aria-expanded", String(open));
}

function route() {
  const key = location.hash.slice(1).split("/")[0];
  const mode = Object.hasOwn(MODES, key) ? key : "guide";
  const { label, intro, show: open } = MODES[mode];
  for (const link of $("modes").querySelectorAll("a")) {
    if (link.hash === `#${mode}`) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  document.title = `${label} | ShabdaSathi`;
  $("title").textContent = label;
  $("intro").textContent = intro;
  $("intro").hidden = !intro;
  openMenu(false);
  newScreen();
  show();
  open();
  scrollTo(0, 0);
}

for (const [title, modes] of Object.entries(MENU)) {
  const group = el("div", "group");
  group.append(el("h2", "", title));
  for (const [key, { label }] of Object.entries(modes)) {
    const link = el("a", "", label);
    link.href = `#${key}`;
    group.append(link);
  }
  $("modes").append(group);
}
$("menu").addEventListener("click", () => openMenu($("menu").getAttribute("aria-expanded") === "false"));
$("modes").addEventListener("click", (event) => event.target.closest("a") && openMenu(false)); // also for the screen that is already open
addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || $("menu").getAttribute("aria-expanded") === "false") return;
  openMenu(false);
  $("menu").focus();
});
addEventListener("hashchange", route);
addEventListener("message", (event) => {
  const fromCard = [...document.querySelectorAll(".lookup-card")].some((card) => card.contentWindow === event.source);
  if (fromCard && event.data === "shabdasathi:close") closeLookup();
});
route();
// New tests are downloaded only after the person agreed, which may happen on this page.
chrome.storage.local.onChanged.addListener(({ settings }) => {
  if (settings?.newValue?.agreed && !settings.oldValue?.agreed) updateTests();
});
if ((await getSettings()).agreed) updateTests();
