// Reads the article on the page the person is looking at. Runs only after a click in the popup:
// Chrome's activeTab permission gives access to that one tab, at that moment.

/**
 * Runs inside the web page, so it can't use anything from outside this function.
 * Returns { title, host, paragraphs }, from the selected text when a few sentences are selected.
 */
function readPage() {
  const count = (text) => text.split(/\s+/).filter(Boolean).length;
  const result = (paragraphs) => ({
    title: (document.querySelector("h1")?.textContent || document.title).replace(/\s+/g, " ").trim().slice(0, 200),
    host: location.hostname,
    paragraphs: paragraphs.slice(0, 80).map((p) => p.slice(0, 3000)),
  });

  const selected = String(getSelection());
  if (count(selected) >= 30) return result(selected.split(/\n+/));

  const outside = "nav, footer, aside, dialog, figure, table, pre, [role=navigation], [role=dialog], [aria-hidden=true]";
  const textOf = (p) => {
    const copy = p.cloneNode(true);
    for (const node of copy.querySelectorAll("script, style, button")) node.remove();
    for (const sup of copy.querySelectorAll("sup")) if (/\[|^\d+$/.test(sup.textContent.trim())) sup.remove(); // footnote numbers
    return copy.textContent;
  };
  const found = [...document.querySelectorAll("p")]
    .filter((p) => p.getClientRects().length && !p.closest(outside))
    .map((p) => ({ p, text: textOf(p) }))
    .filter(({ text }) => count(text) >= 12);

  // The article is the smallest part of the page that still holds most of the text in paragraphs.
  const size = (node) => found.reduce((sum, { p, text }) => sum + (node.contains(p) ? count(text) : 0), 0);
  const enough = size(document.body) * 0.6;
  let article = document.body;
  for (let next = article; next; next = [...article.children].find((child) => size(child) > enough)) article = next;
  const paragraphs = found.filter(({ p }) => article.contains(p)).map(({ text }) => text);
  if (count(paragraphs.join(" ")) >= 60) return result(paragraphs);

  // Some pages don't use paragraphs: take the long lines instead.
  const main = document.querySelector("article, main, [role=main]") ?? document.body;
  return result((main?.innerText ?? "").split(/\n+/).filter((line) => count(line) >= 12));
}

/** Returns the article of the open tab, or null when Chrome doesn't allow reading it. */
export async function readOpenTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  try {
    const [{ result }] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: readPage });
    return result;
  } catch {
    return null;
  }
}

// Kept in memory only, and gone when the browser closes.
export const getArticle = async () => (await chrome.storage.session.get({ article: null })).article;
export const setArticle = (article) => chrome.storage.session.set({ article });
