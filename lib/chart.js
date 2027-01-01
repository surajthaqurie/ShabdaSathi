// Draws the pictures for Describe image as SVG. Colors come from practice.css, so they follow light and dark mode.

const W = 620;
const NS = "http://www.w3.org/2000/svg";

function svg(tag, attributes = {}, text = "") {
  const node = document.createElementNS(NS, tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  if (text !== "") node.textContent = text;
  return node;
}

/** Round axis numbers from 0 to just above the highest value, so its label has room. */
function ticksFor(max) {
  const unit = 10 ** Math.floor(Math.log10(max / 4));
  const step = [1, 2, 5, 10].map((m) => m * unit).find((s) => s >= max / 4);
  return Array.from({ length: Math.floor(max / step) + 2 }, (_, i) => i * step);
}

function axes(root, unit, max) {
  const ticks = ticksFor(max);
  const top = ticks.at(-1);
  const plot = { left: 48, right: W - 16, top: 34, bottom: 290 };
  const y = (v) => plot.bottom - (v / top) * (plot.bottom - plot.top);
  root.append(svg("text", { x: 0, y: 14, class: "quiet" }, unit));
  for (const value of ticks) {
    root.append(
      svg("line", { x1: plot.left, x2: plot.right, y1: y(value), y2: y(value), class: value ? "grid" : "axis" }),
      svg("text", { x: plot.left - 10, y: y(value) + 4, "text-anchor": "end", class: "quiet" }, String(value)),
    );
  }
  return { plot, y };
}

function columns({ unit, labels, values }) {
  const root = svg("svg", { viewBox: `0 0 ${W} 320` });
  const { plot, y } = axes(root, unit, Math.max(...values));
  const band = (plot.right - plot.left) / labels.length;
  labels.forEach((label, i) => {
    const x = plot.left + band * (i + 0.5);
    const top = y(values[i]);
    root.append(
      svg("path", { class: "fill-1", d: `M${x - 12} ${plot.bottom}V${top + 4}q0 -4 4 -4h16q4 0 4 4V${plot.bottom}z` }),
      svg("text", { x, y: top - 8, "text-anchor": "middle" }, String(values[i])),
      svg("text", { x, y: plot.bottom + 22, "text-anchor": "middle", class: "quiet" }, label),
    );
  });
  return root;
}

function lines({ unit, labels, series }) {
  const root = svg("svg", { viewBox: `0 0 ${W} 320` });
  const { plot, y } = axes(root, unit, Math.max(...series.flatMap((s) => s.values)));
  const right = plot.right - 110; // room for the names at the ends
  const x = (i) => plot.left + 16 + (i * (right - plot.left - 16)) / (labels.length - 1);
  labels.forEach((label, i) => root.append(svg("text", { x: x(i), y: plot.bottom + 22, "text-anchor": "middle", class: "quiet" }, label)));
  series.forEach(({ name, values }, s) => {
    root.append(svg("polyline", { class: `line-${s + 1}`, points: values.map((v, i) => `${x(i)},${y(v)}`).join(" ") }));
    values.forEach((v, i) => root.append(svg("circle", { class: `fill-${s + 1} dot`, cx: x(i), cy: y(v), r: 5 })));
    const end = values.length - 1;
    root.append(
      svg("text", { x: x(0), y: y(values[0]) - 12, "text-anchor": "middle" }, String(values[0])),
      svg("text", { x: x(end) + 14, y: y(values[end]) + 4 }, `${values[end]}  ${name}`),
    );
  });
  return root;
}

function pie({ labels, values }) {
  const root = svg("svg", { viewBox: `0 0 ${W} 270` });
  const [cx, cy, r] = [135, 135, 120];
  const total = values.reduce((a, b) => a + b, 0);
  const at = (share) => [cx + r * Math.sin(2 * Math.PI * share), cy - r * Math.cos(2 * Math.PI * share)];
  let from = 0;
  values.forEach((value, i) => {
    const to = from + value / total;
    const [x1, y1] = at(from);
    const [x2, y2] = at(to);
    root.append(svg("path", { class: `fill-${i + 1} slice`, d: `M${cx} ${cy}L${x1} ${y1}A${r} ${r} 0 ${to - from > 0.5 ? 1 : 0} 1 ${x2} ${y2}z` }));
    const row = 76 + i * 36;
    root.append(
      svg("rect", { class: `fill-${i + 1}`, x: 310, y: row - 11, width: 14, height: 14, rx: 3 }),
      svg("text", { x: 334, y: row + 1 }, `${labels[i]}: ${value}%`),
    );
    from = to;
  });
  return root;
}

function steps({ labels }) {
  const list = document.createElement("ol");
  list.className = "steps";
  for (const label of labels) {
    const item = document.createElement("li");
    item.textContent = label;
    list.append(item);
  }
  return list;
}

function table({ columns: heads, rows }) {
  const node = document.createElement("table");
  for (const [tag, cells] of [["th", heads], ...rows.map((r) => ["td", r])]) {
    const row = node.insertRow();
    for (const cell of cells) {
      const c = document.createElement(tag);
      c.textContent = cell;
      row.append(c);
    }
  }
  return node;
}

export function drawChart(chart) {
  const figure = document.createElement("figure");
  const title = document.createElement("figcaption");
  title.textContent = chart.title;
  const picture = { columns, lines, pie, steps, table }[chart.kind](chart);
  if (picture instanceof SVGElement) {
    picture.setAttribute("role", "img");
    picture.setAttribute("aria-label", `${chart.title}. ${describe(chart)}`);
  }
  figure.append(title, picture);
  return figure;
}

const describe = ({ labels, values, series }) =>
  (series ?? [{ name: "", values }]).map((s) => `${s.name} ${labels.map((l, i) => `${l}: ${s.values[i]}`).join(", ")}`.trim()).join(". ");
