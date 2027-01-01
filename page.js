// Runs on web pages: select a word, click the button that appears, and see its meaning in a card.
// Nothing is looked up until the button is clicked.
(() => {
  const CARD = { width: 360, height: 380 };
  const GAP = 8;
  let host = null;
  let frame = null;

  function selectedWord() {
    const selection = getSelection();
    const text = selection.toString().trim().replace(/\s+/g, " ");
    if (!selection.rangeCount || text.length > 60 || text.split(" ").length > 4 || !/[a-z]/i.test(text)) return null;
    const node = selection.anchorNode;
    const element = node?.nodeType === Node.ELEMENT_NODE ? node : node?.parentElement;
    if (!element || element.isContentEditable || element.closest("input, textarea")) return null;
    if (document.activeElement?.matches("input, textarea")) return null;
    const rect = selection.getRangeAt(0).getBoundingClientRect();
    return rect.width ? { text, rect } : null;
  }

  function close() {
    host?.remove();
    host = frame = null;
  }

  function place(content, { left, top }) {
    close();
    host = document.createElement("div");
    host.style.cssText = `all: initial; position: fixed; z-index: 2147483647; left: ${left}px; top: ${top}px;`;
    host.attachShadow({ mode: "closed" }).append(content);
    document.documentElement.append(host);
  }

  const clamp = (value, max) => Math.max(GAP, Math.min(value, max - GAP));

  function showButton({ text, rect }) {
    const button = document.createElement("button");
    button.textContent = "अ";
    button.title = `Look up “${text}”`;
    button.setAttribute("aria-label", button.title);
    button.style.cssText =
      "width: 30px; height: 30px; padding: 0; border: 2px solid #fff; border-radius: 9px; background: #c4163f; color: #fff;" +
      "font: 600 16px/1 'Nirmala UI', 'Kohinoor Devanagari', 'Noto Sans Devanagari', sans-serif; cursor: pointer; box-shadow: 0 2px 8px rgb(0 0 0 / 0.3);";
    button.addEventListener("click", () => showCard({ text, rect }));
    const below = rect.bottom + GAP;
    place(button, {
      left: clamp(rect.right, innerWidth - 30),
      top: below + 30 > innerHeight ? clamp(rect.top - 30 - GAP, innerHeight) : below,
    });
  }

  function showCard({ text, rect }) {
    // The extension was updated or removed since this page loaded.
    if (!chrome.runtime?.id) return close();
    const card = document.createElement("iframe");
    card.src = `${chrome.runtime.getURL("popup.html")}?word=${encodeURIComponent(text)}`;
    card.title = `Meaning of ${text}`;
    card.allow = "autoplay";
    card.style.cssText =
      `display: block; width: min(${CARD.width}px, calc(100vw - ${2 * GAP}px)); height: ${CARD.height}px;` +
      "border: 1px solid rgb(128 128 128 / 0.4); border-radius: 12px; background: Canvas; box-shadow: 0 8px 28px rgb(0 0 0 / 0.28);";
    const fitsBelow = rect.bottom + GAP + CARD.height < innerHeight;
    place(card, {
      left: clamp(rect.left, innerWidth - CARD.width),
      top: fitsBelow ? rect.bottom + GAP : clamp(rect.top - CARD.height - GAP, innerHeight),
    });
    frame = card;
  }

  addEventListener("mouseup", (event) => {
    if (host && event.composedPath().includes(host)) return;
    // Wait for the browser to finish updating the selection.
    setTimeout(() => {
      const word = selectedWord();
      if (word) showButton(word);
    });
  }, true);
  addEventListener("mousedown", (event) => {
    if (!host) return;
    if (event.composedPath().includes(host)) event.preventDefault(); // keep the text selected
    else close();
  }, true);
  addEventListener("keydown", (event) => event.key === "Escape" && close(), true);
  addEventListener("scroll", () => host && !frame && close(), { capture: true, passive: true });
  addEventListener("message", (event) => {
    if (frame && event.source === frame.contentWindow && event.data === "shabdasathi:close") close();
  });
})();
