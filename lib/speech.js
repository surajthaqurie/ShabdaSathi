// Speaking (text to speech) and listening (speech recognition).

import { getSettings } from "./store.js";

const Recognition = globalThis.SpeechRecognition ?? globalThis.webkitSpeechRecognition;
const MIX = ["en-US", "en-GB", "en-AU"];

let settings = { voice: "", accent: "en-US" };
const loadSettings = async () => (settings = await getSettings());
loadSettings();
chrome.storage.onChanged.addListener((changes) => changes.settings && loadSettings());

export const canListen = Boolean(Recognition);

const SPEECH_ERRORS = {
  "no-speech": "Didn't hear anything. Click the microphone and try again.",
  "audio-capture": "No microphone found. Connect one and try again.",
  "not-allowed": "The microphone is blocked. Allow it with the icon at the left of the address bar.",
  network: "Speech recognition needs an internet connection.",
};
export const speechError = (code) => SPEECH_ERRORS[code] ?? SPEECH_ERRORS["no-speech"];

// ---------- Speaking ----------

export const englishVoices = () => speechSynthesis.getVoices().filter((v) => /^en\b/i.test(v.lang));

function pickVoice(speaker) {
  const voices = englishVoices();
  if (speaker !== undefined) return voices[speaker % voices.length];
  if (settings.voice !== "mix") return voices.find((v) => v.voiceURI === settings.voice);
  const accents = MIX.filter((lang) => voices.some((v) => v.lang.replace("_", "-") === lang));
  const lang = accents[Math.floor(Math.random() * accents.length)];
  return voices.find((v) => v.lang.replace("_", "-") === lang);
}

let speaking = null;

/**
 * Says the text. Resolves to true when it was played to the end, false if it was stopped or failed.
 * `speaker` is a number that picks one of the voices, so that different people sound different.
 */
export function speak(text, rate = 0.9, speaker) {
  stopSpeaking();
  const voice = pickVoice(speaker);
  // Chrome cuts off long online voices after about 15 seconds, so say one sentence at a time.
  const parts = text.match(/[^.!?]+[.!?]*\s*/g) ?? [text];
  const utterances = parts.map((part) => {
    const u = new SpeechSynthesisUtterance(part);
    if (voice) u.voice = voice;
    u.lang = voice?.lang ?? "en-US";
    u.rate = rate;
    // With only one or two voices installed, a change of pitch still tells speakers apart.
    if (speaker !== undefined) u.pitch = [1, 1.25, 0.8][speaker % 3];
    return u;
  });
  return new Promise((resolve) => {
    const finish = (played) => {
      clearTimeout(timer);
      if (speaking?.finish === finish) speaking = null;
      resolve(played);
    };
    // Some computers have no voices and never report an end.
    const timer = setTimeout(() => finish(false), 8000 + (text.length * 130) / rate);
    speaking = { finish, utterances }; // also stops the browser from discarding them too early
    utterances.at(-1).onend = () => finish(true);
    for (const u of utterances) {
      u.onerror = () => finish(false);
      speechSynthesis.speak(u);
    }
  });
}

export function stopSpeaking() {
  speaking?.finish(false);
  speechSynthesis.cancel();
}

/** A short tone, like the one before the microphone opens in the test. */
export async function beep() {
  const context = new AudioContext();
  const tone = context.createOscillator();
  const volume = context.createGain();
  volume.gain.value = 0.15;
  tone.connect(volume).connect(context.destination);
  tone.start();
  tone.stop(context.currentTime + 0.2);
  // Without a working sound output the tone never ends, so don't wait longer than a second.
  await new Promise((resolve) => {
    tone.onended = resolve;
    setTimeout(resolve, 1000);
  });
  context.close();
}

// ---------- Listening ----------

/** Asks for the microphone if needed. Returns "" or an error code for speechError(). */
export async function askForMicrophone() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach((track) => track.stop());
    return "";
  } catch (error) {
    return error.name === "NotFoundError" ? "audio-capture" : "not-allowed";
  }
}

/**
 * Starts listening. `done` resolves to { guesses, error }, best guess first.
 * With `long`, it keeps going through pauses until stop() and gives one guess: everything said.
 * The browser still ends a long silence by itself; with `restart`, listening then continues until stop().
 */
export function listen({ long = false, restart = false, onText = () => {} } = {}) {
  const recognition = new Recognition();
  recognition.lang = settings.accent;
  recognition.interimResults = true;
  recognition.continuous = long;
  recognition.maxAlternatives = long ? 1 : 4;

  let guesses = [];
  let error = "";
  let before = ""; // what was said before the browser ended a session
  let stopped = false;
  recognition.onresult = ({ results }) => {
    const text = [before, ...[...results].map((r) => r[0].transcript.trim())].filter(Boolean).join(" ");
    onText(text);
    if (long) guesses = [text];
    else if (results[0].isFinal) guesses = [...results[0]].map((r) => r.transcript);
  };
  recognition.onerror = (event) => (error ||= event.error);

  const done = new Promise((resolve) => {
    recognition.onend = () => {
      if (restart && !stopped && (!error || error === "no-speech")) {
        before = guesses[0] ?? "";
        error = "";
        recognition.start();
        return;
      }
      resolve(error === "aborted" ? { guesses: [], error } : { guesses, error });
    };
  });
  recognition.start();

  return {
    done,
    stop: () => {
      stopped = true;
      recognition.stop();
    },
    abort: () => {
      error = "aborted";
      recognition.abort();
    },
  };
}
