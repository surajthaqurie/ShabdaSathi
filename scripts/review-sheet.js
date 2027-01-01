// A page for the person who reads a new test before it is published: every question with its answer.

import { gapsOf, parseGaps } from "../lib/exam.js";

const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const p = (label, v) => (v ? `<p><b>${label}:</b> ${esc(v)}</p>` : "");
const list = (items, tag = "ul") => `<${tag}>${items.map((i) => `<li>${i}</li>`).join("")}</${tag}>`;

function withGaps(item) {
  const html = parseGaps(item.text).map((part) => {
    if (!Array.isArray(part)) return esc(part);
    if (item.type === "wrongWords") return `<mark>${esc(part[0])}</mark> (recording: <b>${esc(part[1])}</b>)`;
    return `<mark>${esc(part[0])}</mark>${part.length > 1 ? ` <small>(wrong: ${esc(part.slice(1).join(", "))})</small>` : ""}`;
  });
  return `<p>${html.join("")}</p>`;
}

function body(item) {
  const right = item.answers && item.options ? item.answers : [item.answer];
  return [
    item.chart ? `<pre>${esc(JSON.stringify(item.chart, null, 1))}</pre>` : "",
    item.text ? (gapsOf(item.text).length ? withGaps(item) : `<p>${esc(item.text)}</p>`) : "",
    p("Recording", item.audio), p("Question", item.question ?? item.prompt),
    item.lines ? list(item.lines.map(([who, line]) => `Speaker ${who + 1}: ${esc(line)}`)) : "",
    item.sentences ? `<p><b>Correct order:</b></p>${list(item.sentences.map(esc), "ol")}` : "",
    item.options ? list(item.options.map((o, i) => (right.includes(i) ? `<mark>${esc(o)}</mark> ✓` : esc(o)))) : "",
    p("Accepted answers", !item.options && item.answers?.join(", ")), p("Extra words", item.extra?.join(", ")),
    p("Explanation", item.why), item.ideas ? `<p><b>Key points:</b></p>${list(item.ideas.map((i) => `${esc(i.idea)} <small>${esc(i.words.map((g) => g.join(" / ")).join(" + "))}</small>`))}` : "",
    p("Sample answer", item.sample),
  ].join("");
}

export const reviewSheet = (test, { sha, problems, notes }) => `<!doctype html>
<html lang="en"><meta charset="utf-8"><title>Review ${esc(test.title)}</title><meta name="sha256" content="${sha}">
<style>body{max-width:760px;margin:32px auto;padding:0 16px;font:16px/1.55 system-ui}section{padding:12px 0;border-top:1px solid #ccc}mark{background:#d8f3dc}.warn{padding:8px 12px;background:#fff3cd}small{color:#555}pre{white-space:pre-wrap}h3{margin:0}</style>
<h1>Review: ${esc(test.title)}</h1>
<p>Please check every question: Is exactly the marked answer correct? Could another answer be right too? Are the facts true, the English natural and the topic respectful? Is it original, not copied from a book, a website or the real exam?</p>
<p><b>${problems.length ? `The computer found ${problems.length} problems. They must be fixed first.` : "The computer found no problems."}</b></p>
${problems.filter((x) => !x.key).map((x) => `<p class="warn">${esc(x.message)}</p>`).join("")}
${test.parts.map((part) => `<h2>${esc(part.name)}</h2>${part.items.map((item, i) => {
    const key = `${part.id}-${i}`;
    const warnings = [...problems.filter((x) => x.key === key).map((x) => x.message), ...(notes[key] ? [`Look closely: ${notes[key]}`] : [])];
    return `<section><h3>☐ ${i + 1}. ${esc(item.title ?? item.topic ?? "")} <small>${esc(item.type)}, ${key}</small></h3>${warnings.map((w) => `<p class="warn">${esc(w)}</p>`).join("")}${body({ ...item, topic: undefined })}</section>`;
  }).join("")}`).join("")}
</html>
`;
