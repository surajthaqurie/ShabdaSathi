// The report after a mock test: marks by question type, what to work on, and every answer explained.

import { GUIDES } from "../content/guides.js";
import { drawChart } from "../lib/chart.js";
import { button, el } from "../lib/dom.js";
import { SINGLE_CHOICE, gapsOf, parseGaps, questionsOf, scoreItem, spokenText, transcriptWords } from "../lib/exam.js";
import { addAttempt } from "../lib/store.js";
import { exampleFor } from "./examples.js";
import { TYPES, passage } from "./mock-items.js";
import { actions, bullets, comparisonNodes, details, go } from "./shared.js";
import { paragraphs, writingAttempt, writingReport } from "./writing.js";

const PRACTICE = { read: "read", repeat: "repeat", dictation: "dictation", summary: "summary", essay: "essay", dropdown: "blanks" };
const SPEAKING_BY_IDEAS = ["image", "lecture", "discussion", "situation"];
const NOTE = "These are marks that a computer can check, not a PTE score. Pronunciation, fluency, and the quality of your ideas are not marked. For Describe image, Retell lecture, Summarize group discussion and Respond to a situation, the number is how many key points were found in your answer. For writing, it covers length and spelling.";

const isAnswered = (response) => response !== null && response !== undefined && response !== "" && !(Array.isArray(response) && !response.some((r) => r !== ""));

/** Adds the answers to My mistakes, for the question types that are practiced there. */
export async function saveMistakes(questions, responses, speller) {
  for (const { key, item } of questions) {
    const task = PRACTICE[item.type];
    if (!task || !isAnswered(responses[key])) continue;
    const score = scoreItem(item, responses[key], speller);
    if (score.compare) await addAttempt({ task, ...score.compare });
    else if (score.writing) await addAttempt(writingAttempt(task, score.writing));
    else {
      const wrong = gapsOf(item.text).filter((_, i) => !score.right[i]);
      await addAttempt({ task, correct: score.got, total: score.of, mistakes: wrong.map(([word]) => ({ type: "blank", word })) });
    }
  }
}

export function reportNodes(test, partIds, responses, speller) {
  const nodes = [];
  const scored = questionsOf(test, partIds).map((q) => ({ ...q, response: responses[q.key], score: scoreItem(q.item, responses[q.key], speller) }));

  const byType = [...Map.groupBy(scored.filter((q) => q.score.of), (q) => `${q.part.id} ${q.item.type}`).values()].map((group) => ({
    part: group[0].part,
    type: group[0].item.type,
    got: group.reduce((n, q) => n + q.score.got, 0),
    of: group.reduce((n, q) => n + q.score.of, 0),
  }));

  const weakest = byType.filter((t) => t.got / t.of < 0.8).sort((a, b) => a.got / a.of - b.got / b.of).slice(0, 3);
  if (weakest.length) {
    nodes.push(el("h2", "section", "Work on these first"));
    for (const { part, type, got, of } of weakest) {
      const guide = guideOf(part, type);
      const box = el("div", "mistake");
      box.append(el("h3", "", `${TYPES[type].name}: ${got} of ${of}`), bullets(guide.dos.slice(0, 2)),
        actions(PRACTICE[type] ? button("Practice this", () => go(PRACTICE[type]), "secondary") : button("See an example", () => go(exampleFor(part.name, TYPES[type].name)), "secondary")));
      nodes.push(box);
    }
  }

  nodes.push(el("h2", "section", "Your marks"));
  for (const part of test.parts.filter((p) => partIds.includes(p.id))) {
    const table = el("table");
    const head = el("tr");
    head.append(el("th", "", part.name), el("th", "", "Marks"));
    table.append(head);
    for (const { type, got, of } of byType.filter((t) => t.part === part)) {
      const row = el("tr");
      row.append(el("td", "", TYPES[type].name), el("td", "", `${got} of ${of}`));
      table.append(row);
    }
    nodes.push(table);
  }
  nodes.push(el("p", "hint", NOTE), el("h2", "section", "Every answer explained"));

  for (const { part, item, number, response, score } of scored) {
    if (item.type === "intro") continue;
    const box = details("");
    box.firstElementChild.append(`${number}. ${TYPES[item.type].name}`, el("span", "count", `${part.name}, ${score.got} of ${score.of}`));
    // Filled when opened, because a full test has more than 60 answers.
    box.addEventListener("toggle", () => box.append(...review(item, response, score)), { once: true });
    nodes.push(box);
  }
  return nodes;
}

const guideOf = (part, type) =>
  GUIDES.find((g) => g.part === part.name).items.find((g) => g.name.toLowerCase() === TYPES[type].name.toLowerCase());

/**
 * The question, the person's answer and the correct answer with its explanation.
 * With `example`, nobody has answered: only the question and a good answer are shown.
 */
export function review(item, response, score, { example = false } = {}) {
  const answer = typeof response === "string" ? response : "";
  const transcript = () => details("Read the recording", ...(item.lines ? item.lines.map(([who, line]) => el("p", "sample", `Speaker ${who + 1}: ${line}`)) : [el("p", "sample", spokenText(item))]));

  if (example) {
    if (score.compare) return [el("p", "sample", item.text)];
    if (score.ideas || score.writing) {
      const question = item.chart ? [drawChart(item.chart)] : item.audio || item.lines ? [transcript()] : [item.prompt ? el("p", "prompt", item.prompt) : passage(item.text)];
      return [...question, el("h3", "", "One good answer"), ...paragraphs(item.sample, "sample"), ...(score.ideas ? [el("h3", "", "Key points it covers"), bullets(item.ideas.map((i) => i.idea))] : [])];
    }
    if (item.type === "short") return [el("p", "", item.text), el("p", "", `Answer: ${item.answers[0]}`)];
  }
  if (score.compare) {
    const spoken = item.type !== "dictation";
    return comparisonNodes(PRACTICE[item.type], score.compare, answer, { spoken, score: `${score.got} of ${score.of} marks` });
  }
  if (SPEAKING_BY_IDEAS.includes(item.type)) {
    return [
      ...(item.chart ? [drawChart(item.chart)] : item.type === "situation" ? [passage(item.text)] : []),
      el("p", "answer", `You said: ${answer || "nothing"}`),
      el("h3", "", "Key points"),
      bullets(score.ideas.map(({ idea, ok }) => `${ok ? "Found" : "Not found"}: ${idea}`)),
      details("See one good answer", el("p", "sample", item.sample)),
      ...(item.audio || item.lines ? [transcript()] : []),
    ];
  }
  if (score.writing) {
    const question = item.type === "summary" ? [details("Read the text", passage(item.text))] : item.type === "essay" ? [el("p", "prompt", item.prompt)] : [transcript()];
    const model = details("See one good answer", ...paragraphs(item.sample, "sample"));
    return [...question, el("h3", "", "Your answer"), ...(answer ? paragraphs(answer, "sample") : [el("p", "", "Nothing was written.")]), writingReport(score.writing, PRACTICE[item.type] ?? "summary", model)];
  }

  switch (item.type) {
    case "short":
      return [el("p", "", item.text), el("p", "answer", `You said: ${answer || "nothing"}`), el("p", "", `Answer: ${item.answers[0]}`)];
    case "dropdown": case "typeGaps": case "dragGaps": {
      const line = el("p", "gap-text");
      let n = 0;
      for (const part of parseGaps(item.text)) {
        if (!Array.isArray(part)) line.append(part);
        else {
          const ok = score.right[n];
          if (!ok && !example) line.append(el("span", "no", `(${response?.[n] || "empty"}) `));
          line.append(el("strong", "yes", part[0]));
          n++;
        }
      }
      return [line, el("p", "hint", `The correct words are in green.${example ? "" : " Your wrong answers are in brackets."}`)];
    }
    case "reorder":
      return [el("h3", "", "Correct order"), ordered(item.sentences), ...(example ? [] : [el("h3", "", "Your order"), ...(response ? [ordered(response.map((i) => item.sentences[i]))] : [el("p", "", "No answer.")])])];
    case "wrongWords": {
      const words = transcriptWords(item.text);
      const chosen = response ?? [];
      const clean = (w) => w.replace(/[.,]/g, "");
      const extra = chosen.filter((i) => !words[i].wrong).map((i) => `“${clean(words[i].text)}”`);
      return [
        bullets(words.flatMap((w, i) => (w.wrong ? [`${example ? "Different" : chosen.includes(i) ? "Found" : "Missed"}: the text says “${clean(w.text)}”, the speaker says “${w.spoken}”`] : []))),
        ...(extra.length ? [el("p", "", `You also clicked ${extra.join(", ")}, which ${extra.length === 1 ? "was" : "were"} correct in the text.`)] : []),
      ];
    }
    default: {
      const right = SINGLE_CHOICE.includes(item.type) ? [item.answer] : item.answers;
      const chosen = [response ?? []].flat();
      const label = (i) => example ? (right.includes(i) ? "Correct: " : "Not correct: ") : (right.includes(i) ? (chosen.includes(i) ? "Correct, you chose it: " : "Correct, you missed it: ") : chosen.includes(i) ? "Wrong, you chose it: " : "Not correct: ");
      return [
        ...(item.text ? [passage(item.text)] : []), ...(item.question ? [el("p", "question", item.question)] : []),
        bullets(item.options.map((o, i) => `${label(i)}${o}`)), el("p", "", item.why), ...(item.audio ? [transcript()] : []),
      ];
    }
  }
}

function ordered(items) {
  const list = el("ol", "plain");
  list.append(...items.map((i) => el("li", "", i)));
  return list;
}
