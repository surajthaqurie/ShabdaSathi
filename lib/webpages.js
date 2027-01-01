// Word lookup on web pages. It is off until the person turns it on, because it needs
// Chrome's permission to run on every site.

const ORIGINS = ["http://*/*", "https://*/*"];
const SCRIPT = { id: "lookup", js: ["page.js"], matches: ORIGINS, runAt: "document_idle" };

export const isAllowed = () => chrome.permissions.contains({ origins: ORIGINS });

/** Must be called from a click. Returns whether it is now on. */
export async function turnOn() {
  const allowed = await chrome.permissions.request({ origins: ORIGINS });
  await sync();
  return allowed;
}

export async function turnOff() {
  await chrome.permissions.remove({ origins: ORIGINS });
  await sync();
}

/** Makes the registered script match the permission. Chrome forgets the script after an update. */
export async function sync() {
  const [allowed, scripts] = await Promise.all([isAllowed(), chrome.scripting.getRegisteredContentScripts({ ids: [SCRIPT.id] })]);
  try {
    if (allowed && !scripts.length) await chrome.scripting.registerContentScripts([SCRIPT]);
    if (!allowed && scripts.length) await chrome.scripting.unregisterContentScripts({ ids: [SCRIPT.id] });
  } catch (error) {
    // The settings page and the background script may both do this at the same moment.
    if (!/duplicate|nonexistent/i.test(error.message)) throw error;
  }
}
