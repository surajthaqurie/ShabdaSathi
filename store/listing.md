# Chrome Web Store listing

Text to paste into the developer dashboard. The ZIP to upload is made by `npm run package`.

## Store listing

**Name** (from the manifest): ShabdaSathi: English to Nepali Dictionary and PTE Practice

**Category:** Education

**Language:** English

**Description:**

Say, type or select an English word and see what it means in English and Nepali. Then practice for the PTE Academic exam with feedback that explains each mistake.

LOOK UP WORDS
• Say a word or type it
• Nepali meaning, with how to read it in English letters
• English definitions, examples, similar words and pronunciation
• Optional: select a word on any web page to see its meaning there

MOCK TEST
• Three complete practice tests with all the PTE Academic question types, in exam order and with exam timing
• Take the full test, or one part: speaking and writing, reading, or listening
• Stop and continue later
• A report with your marks by question type, what to work on first, and every answer explained

PRACTICE FOR PTE ACADEMIC
• Read aloud and Repeat sentence, checked word by word
• Write from dictation
• Summarize written text and Write essay, with checks for length, structure, spelling and common grammar mistakes
• Fill in the blanks with common word pairs
• Practice with this page: turn any English article into fill in the blanks, Read aloud and a list of hard words
• Exam timing, with one chance to hear or record

KNOW WHAT TO IMPROVE
• A guide to every PTE Academic question: what you do, how it is marked, and what to do and avoid
• A guided example of every question type: the steps, a try with exam timing, a good answer and a weak one
• Each mistake is named, with a way to fix it
• My mistakes shows what you get wrong most often
• Save words and review them at growing intervals
• Save a backup file, and restore it on another computer

GOOD TO KNOW
• Results are study feedback, not PTE scores. Pronunciation and fluency are not judged.
• Nepali meanings are machine translations and can be wrong.
• Practice questions are original, not real exam questions.
• No account, no ads and no tracking. Your writing never leaves your computer.

ShabdaSathi is an independent study tool. It is not connected with or approved by Pearson. PTE Academic is a trademark of Pearson.

**Images:** `store/screenshots/` (1280 x 800) and `icons/128.png`

## Privacy tab

**Single purpose:** Helps people learn English vocabulary and prepare for an English exam, with Nepali meanings.

**Why each permission is needed**

| Permission | Reason |
|---|---|
| storage | Saves words, practice results, unfinished writing and settings in the browser. |
| scripting | Reads the article in the open tab when the user clicks "Practice with this page". Also adds the word lookup button to web pages, only after the user turns this on. |
| activeTab | Gives access to the open tab only after the user clicks "Practice with this page" in the popup. The text is turned into exercises on the computer and is not sent anywhere. |
| api.dictionaryapi.dev | Gets English definitions and recordings. |
| translate.googleapis.com | Gets Nepali translations. |
| api.mymemory.translated.net | Gets Nepali translations when the first service doesn't answer. |
| All websites (optional) | Requested only when the user turns on "Look up words on web pages". Used to notice selected text and show a button. Text is sent only when the button is clicked. |

**Remote code:** No. New mock tests are downloaded as JSON data (questions and answers only). Every field is checked, shown as plain text, and never run as code.

**Data use:** Select "Website content" (words the user looks up, including text selected on a page, and the article the user chooses to practice with, which stays on the computer). The microphone is used through the browser's speech recognition; the extension doesn't record or store audio. Confirm the three statements about not selling or misusing data.

**Privacy policy URL:** `privacy.html` must be online at a public address. Upload the same file, for example with GitHub Pages.

## For each new version

1. Change `version` in `manifest.json`.
2. Run `npm run package`. It runs all tests first and stops when one fails.
3. Upload the ZIP from `dist/`.
4. If what is sent or stored changes, update `privacy.html`, its online copy and `lib/consent.js` first.
