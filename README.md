<img src="icons/128.png" alt="" width="72">

# ShabdaSathi (शब्द साथी)

A Chrome extension for Nepali speakers: look up English words with Nepali meanings, and practice for the PTE Academic exam. No account, no ads and no tracking.

![A Nepali meaning shown next to a selected word on a web page](store/screenshots/1-web-page.png)

## Features

**Look up words**

- Say, type or select an English word to see its Nepali meaning, with how to read it in English letters
- English definitions, examples, similar words and pronunciation
- Save words and review them at growing intervals

**Practice for PTE Academic**

- Three complete mock tests in exam order, with exam timing and every answer explained
- Practice for Read aloud, Repeat sentence, Summarize written text, Write essay, Fill in the blanks and Write from dictation
- A guide and a worked example for every question type
- Exercises made from any English article you have open
- A list of the mistakes you make most often, and how to fix them

| Mock test | Writing feedback |
|---|---|
| ![A fill in the blanks question in a mock test](store/screenshots/4-mock-test.png) | ![Feedback on an essay](store/screenshots/3-essay.png) |

## Install from source

You need Chrome 123 or newer. There is nothing to build.

1. Download this repository with **Code > Download ZIP** and unzip it, or clone it:
   ```
   git clone https://github.com/surajthaqurie/ShabdaSathi.git
   ```
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the `ShabdaSathi` folder, the one with `manifest.json` in it.
4. Pin ShabdaSathi from the puzzle piece menu, then click its icon to look up a word.

## Privacy

- Saved words, results, essays and settings stay in your browser. Writing is checked on your computer.
- Words you look up go to [dictionaryapi.dev](https://dictionaryapi.dev) and Google Translate, or to MyMemory when Google Translate doesn't answer.
- While the microphone is on, your browser's speech recognition service receives your voice. The extension gets only the text.
- Looking up words on web pages is off until you turn it on.

The full policy is in [privacy.html](privacy.html).

## Development

The extension is plain JavaScript, HTML and CSS. The tools need [Node.js](https://nodejs.org).

| Command | What it does |
|---|---|
| `npm test` | Runs the tests |
| `npm run package` | Runs the tests, then builds the Chrome Web Store ZIP in `dist/` |
| `npm run questions` | Tools to write, check and publish new mock tests |

| Folder | Contents |
|---|---|
| `tasks/` | The screens: practice, mock tests, settings |
| `lib/` | Shared code: lookup, scoring, grammar checks, storage |
| `content/` | Mock tests, guides, examples and the spelling list |
| `questions/` | [How to add new mock tests](questions/README.md) |
| `store/` | Chrome Web Store text and screenshots |

## Good to know

- Results are study feedback, not PTE scores. Pronunciation and fluency are not judged.
- Nepali meanings are machine translations and can be wrong.
- Practice questions are original, not real exam questions.

ShabdaSathi is an independent study tool. It is not connected with or approved by Pearson. PTE Academic is a trademark of Pearson.

Licenses for the dictionary and the spelling list are in [licenses.html](licenses.html).
