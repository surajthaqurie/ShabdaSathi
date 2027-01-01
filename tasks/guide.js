import { GUIDES, SOURCES } from "../content/guides.js";
import { button, el } from "../lib/dom.js";
import { exampleFor } from "./examples.js";
import { actions, details, go, guideContent, show } from "./shared.js";

export default {
  label: "PTE guide",
  intro: "Every question in PTE Academic: what you do, how it is marked, and what to do and avoid.",
  show() {
    const nodes = GUIDES.flatMap(({ part, time, items }) => {
      const heading = el("h2", "part-title", part);
      heading.append(el("span", "", time));
      return [heading, ...items.map((guide) => {
        const box = details("", guideContent(guide));
        box.firstElementChild.append(guide.name, el("span", "count", `${guide.count} in the test`));
        const example = exampleFor(part, guide.name);
        const buttons = [
          ...(guide.practice ? [button("Practice this", () => go(guide.practice), "primary")] : []),
          ...(example ? [button("See an example", () => go(example), "secondary")] : []),
        ];
        if (buttons.length) box.append(actions(...buttons));
        return box;
      })];
    });
    const sources = el("p", "hint", "Times and marking rules come from Pearson's website and its score guide of July 2025, checked in January 2027. The test can change, so check before your exam: ");
    SOURCES.forEach(([name, url], i) => {
      const link = el("a", "", name);
      link.href = url;
      link.target = "_blank";
      link.rel = "noreferrer";
      sources.append(i ? ", " : "", link);
    });
    sources.append(". ShabdaSathi is independent and is not connected with Pearson.");
    show(...nodes, sources);
  },
};
