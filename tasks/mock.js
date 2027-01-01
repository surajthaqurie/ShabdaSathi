// Full mock test: chooses a test, runs it with exam timing, and shows the report.

import { consentPanel } from "../lib/consent.js";
import { button, el } from "../lib/dom.js";
import { questionsOf, validResponses } from "../lib/exam.js";
import { askForMicrophone, canListen, speak, speechError } from "../lib/speech.js";
import { loadSpeller } from "../lib/spelling.js";
import { addResult, getResults, getRun, getSettings, saveRun } from "../lib/store.js";
import { allTests } from "../lib/tests.js";
import { TYPES, buildItem } from "./mock-items.js";
import { reportNodes, saveMistakes } from "./mock-report.js";
import { actions, bullets, newScreen, onLeave, show, timerNode } from "./shared.js";

const LABEL = "Mock test";
const INTRO = "A complete practice test with every question type, in the order and with the timing of PTE Academic.";

const heading = (title, intro) => {
  document.getElementById("title").textContent = title;
  document.getElementById("intro").textContent = intro;
  document.getElementById("intro").hidden = !intro;
};
const NEW_DAYS = 14;
let tests = [];
const findTest = (id) => tests.find((t) => t.id === id);
const partNames = (test, ids) => (ids.length === test.parts.length ? "Full test" : test.parts.filter((p) => ids.includes(p.id)).map((p) => p.name).join(", "));

// ---------- Choosing a test ----------

async function showHome() {
  const screen = newScreen();
  heading(LABEL, INTRO);
  const [settings, run, results, all] = await Promise.all([getSettings(), getRun(), getResults(), allTests()]);
  if (!screen.current) return;
  tests = all;
  // New tests may arrive while this page is open.
  const redraw = ({ online }) => online && JSON.stringify(online.newValue?.files) !== JSON.stringify(online.oldValue?.files) && showHome();
  chrome.storage.local.onChanged.addListener(redraw);
  onLeave(() => chrome.storage.local.onChanged.removeListener(redraw));

  if (!settings.agreed) return show(consentPanel(showHome));

  const nodes = [];
  if (run && findTest(run.testId)) {
    const test = findTest(run.testId);
    const box = el("section", "setting");
    box.append(
      el("h2", "", `${test.title}, not finished`),
      el("p", "hint", `${partNames(test, run.parts)}. You finished ${run.index} of ${questionsOf(test, run.parts).length} questions.`),
      actions(button("Continue", () => prepare(run), "primary")),
    );
    nodes.push(box);
  }
  nodes.push(
    el("p", "", "A full test takes about 2 hours 20 minutes. You can also do one part at a time:"),
    bullets(tests[0].parts.map((p) => `${p.name}: ${p.items.filter((i) => i.type !== "intro").length} questions, ${p.time}`)),
    el("p", "hint", "New to PTE? Open Question examples first. It shows how to handle every question type."),
  );
  if (run) nodes.push(el("p", "hint", "Only one test can be unfinished. Starting another one deletes it."));
  for (const test of tests.filter((t) => !t.retired)) {
    const box = el("section", "setting");
    const start = (ids) => () => prepare({ testId: test.id, parts: ids, index: 0, responses: {}, clocks: {} });
    const title = el("h2", "", test.title);
    const isNew = test.addedAt && Date.now() - test.addedAt < NEW_DAYS * 24 * 60 * 60 * 1000 && !results.some((r) => r.testId === test.id);
    if (isNew) title.append(" ", el("span", "badge", "New"));
    box.append(
      title,
      actions(button("Full test", start(test.parts.map((p) => p.id)), "primary"), ...test.parts.map((p) => button(p.name, start([p.id]), "secondary"))),
    );
    nodes.push(box);
  }
  if (results.length) {
    const box = el("section", "setting");
    box.append(el("h2", "", "Finished tests"), ...results.filter((r) => findTest(r.testId)).map((result) => {
      const test = findTest(result.testId);
      return actions(
        button("See report", () => showReport(result), "secondary"),
        el("span", "", `${test.title}, ${partNames(test, result.parts)}, ${new Date(result.at).toLocaleDateString("en", { day: "numeric", month: "long", year: "numeric" })}`),
      );
    }));
    nodes.push(box);
  }
  nodes.push(el("p", "hint", "Take one test, work on what the report shows, then take the next one. The questions are original and written for practice. They are not real PTE questions."));
  show(...nodes);
}

/** Checks sound and microphone before the clock starts. */
function prepare(run) {
  const screen = newScreen();
  const test = findTest(run.testId);
  const needsMicrophone = run.parts.includes("speaking");
  heading("Before you start", "");
  const message = el("p", "hint error");
  const begin = button("Start the test", async () => {
    if (needsMicrophone) {
      if (!canListen) return (message.textContent = "This browser doesn't support speech recognition. Use Chrome for the speaking part.");
      const problem = await askForMicrophone();
      if (!screen.current) return;
      if (problem) return (message.textContent = speechError(problem));
    }
    runTest(test, run);
  }, "primary");
  show(
    bullets([
      "Find a quiet place, and have paper and a pen ready for notes.",
      "Each recording plays only once.",
      "You can't go back to an earlier question.",
      "You can stop with “Save and exit” and continue later. The question you are on starts again.",
      ...(needsMicrophone ? ["Keep this tab open and in front while you speak."] : []),
    ]),
    actions(button("Play a test sound", () => speak("If you can hear this sentence clearly, your sound is ready.", 1), "secondary"), begin, button("Back", showHome, "secondary")),
    message,
  );
}

// ---------- Running ----------

async function runTest(test, run) {
  const questions = questionsOf(test, run.parts);
  run.responses = validResponses(test, run.parts, run.responses);
  await saveRun(run);
  let introduced = null;

  while (run.index < questions.length) {
    const question = questions[run.index];
    const { part } = question;
    if (part !== introduced) {
      await showPart(part, question.number, run);
      introduced = part;
    }
    const { response, timeUp } = await ask(question, run);
    run.responses[question.key] = response;
    run.index++;
    // When a part runs out of time, its other questions stay unanswered.
    if (timeUp) while (questions[run.index]?.part === part) run.index++;
    await saveRun(run);
  }

  newScreen();
  const result = { testId: test.id, parts: run.parts, responses: run.responses, at: Date.now() };
  await addResult(result);
  await saveMistakes(questions, run.responses, await loadSpeller());
  showReport(result);
}

/** Hides the menu while a test is running. */
function examScreen() {
  const screen = newScreen();
  document.body.classList.add("exam");
  onLeave(() => document.body.classList.remove("exam"));
  return screen;
}

function showPart(part, number, run) {
  examScreen();
  heading(part.name, "");
  const text = part.clock
    ? `${part.items.length} questions. One clock runs for the whole part, so don't stay too long on one question.`
    : `${part.items.filter((i) => i.type !== "intro").length} questions. Each question has its own time.`;
  return new Promise((resolve) => {
    show(
      el("p", "", text),
      ...(part.id === "listening" ? [el("p", "", "The first question, Summarize spoken text, has its own 10 minutes.")] : []),
      actions(button(number > 1 ? `Continue at question ${number}` : "Start this part", resolve, "primary"), button("Save and exit", () => saveRun(run).then(showHome), "secondary")),
    );
  });
}

function ask({ part, item, number }, run) {
  const screen = examScreen();
  const type = TYPES[item.type];
  heading(type.name, type.how);

  const bar = el("div", "exam-bar");
  const clock = el("span", "clock");
  bar.append(el("span", "", `${part.name}: ${number} of ${part.items.length}`), clock, button("Save and exit", showHome, "secondary"));
  const timer = timerNode();
  const next = button("Next", () => {}, "primary");
  const { nodes, run: start, value } = buildItem(item, { screen, next, timer, voice: number });
  show(bar, timer, ...nodes, actions(next));
  scrollTo(0, 0);

  return new Promise((resolve) => {
    if (part.clock && !type.minutes) {
      const end = Date.now() + (run.clocks[part.id] ?? part.clock) * 1000;
      const tick = () => {
        const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
        run.clocks[part.id] = left;
        clock.textContent = `Time left ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
        if (!left) resolve({ response: value(), timeUp: true });
      };
      const ticking = setInterval(tick, 250);
      onLeave(() => {
        clearInterval(ticking);
        saveRun(run);
      });
      tick();
    }
    // When the person leaves, the question never resolves, and the test stops here.
    start().then((response) => screen.current && resolve({ response, timeUp: false }));
  });
}

// ---------- Report ----------

async function showReport(result) {
  const screen = newScreen();
  const speller = await loadSpeller();
  if (!screen.current) return;
  const test = findTest(result.testId);
  heading("Your report", `${test.title}, ${partNames(test, result.parts)}`);
  show(actions(button("Back to mock tests", showHome, "secondary")), ...reportNodes(test, result.parts, validResponses(test, result.parts, result.responses), speller));
  scrollTo(0, 0);
}

export default { label: LABEL, intro: INTRO, show: showHome };
