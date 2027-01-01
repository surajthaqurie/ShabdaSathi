import { sync } from "./lib/webpages.js";

chrome.runtime.onInstalled.addListener(({ reason }) => {
  sync();
  if (reason === "install") chrome.tabs.create({ url: chrome.runtime.getURL("practice.html#welcome") });
});
chrome.runtime.onStartup.addListener(sync);
chrome.permissions.onAdded.addListener(sync);
chrome.permissions.onRemoved.addListener(sync);
