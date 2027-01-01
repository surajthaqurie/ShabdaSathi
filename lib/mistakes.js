// What each kind of mistake is called and how to stop making it.
// `say` is used after speaking tasks, `write` after typed ones, and `read` for Read aloud when it differs.

export const MISTAKES = {
  missed: {
    label: "Words left out",
    read: "Keep your eyes on the line and read at a steady speed. Don't look ahead to the next sentence while you are still speaking.",
    say: "Take in groups of words, not single words, and say them back in two or three groups. Don't stop to think about a word you lost.",
    write: "While you listen, note the first letters of each word. Then write the full sentence from your notes.",
  },
  small: {
    label: "Small words left out (a, the, of, in)",
    say: "Small words are said quickly and softly, but each one counts. Join them to the next word: “in the end”, “at a time”.",
    write: "Small words are hard to hear. When you finish, check every noun: does it need “a”, “the” or a word like “of” before it?",
  },
  ending: {
    label: "Word endings (s, ed, ing)",
    say: "Finish each word before you start the next. Say the last sound clearly: “students”, “changed”.",
    write: "Check your verbs and nouns at the end. Is it one or many? Is it past or present?",
  },
  spelling: {
    label: "Spelling",
    write: "A misspelled word earns nothing in Write from Dictation, and two spelling mistakes lose all the spelling marks in the essay. Save the word and type it five times.",
  },
  replaced: {
    label: "A different word",
    say: "Your word was heard as another one. Play the word, copy it slowly, then say the whole sentence again.",
    write: "You heard a similar word. Ask which word makes sense in the sentence.",
  },
  added: {
    label: "Extra words",
    say: "Say only what is there. Don't repeat or correct yourself: in Read Aloud, every added word counts as an error.",
    write: "Extra words earn nothing. Leave them out unless you are sure.",
  },
  order: {
    label: "Word order",
    say: "Repeat Sentence gives marks for words in the right order. Remember the sentence by its meaning, not as a list of words.",
    write: "The words are right but in a different order. Read the sentence once more and check that it makes sense.",
  },
  blank: {
    label: "Word pairs",
    write: "Learn words together with the words around them, such as “pay attention to”. Read the whole sentence before you choose.",
  },
  grammar: {
    label: "Grammar",
    write: "Keep two minutes at the end just to check verbs, plurals, and “a” or “the”.",
  },
  punctuation: {
    label: "Capitals and punctuation",
    write: "Start each sentence with a capital letter, end it with a full stop, and put a space after every comma.",
  },
  informal: {
    label: "Informal language",
    write: "Use full forms and neutral words: “do not” instead of “don't”, “children” instead of “kids”.",
  },
  length: {
    label: "Length",
    write: "Watch the word count as you write. A summary must be 5 to 75 words. An essay gets full marks for length at 200 to 300 words.",
  },
  structure: {
    label: "Structure",
    write: "Plan before you write: introduction with your opinion, two body paragraphs with one main idea each, then a conclusion.",
  },
  linking: {
    label: "Linking ideas",
    write: "Show how ideas connect: “however” for contrast, “therefore” for a result, “for example” for support.",
  },
  repetition: {
    label: "Repeating and copying",
    write: "Use your own words. Change the word form or use a synonym instead of repeating the same word.",
  },
  content: {
    label: "Missing ideas",
    write: "Underline the main idea of each part of the text or question before you write, then check that each one is in your answer.",
  },
};

export function adviceFor(type, task) {
  const { read, say, write } = MISTAKES[type];
  if (task === "read") return read ?? say ?? write;
  return task === "repeat" ? (say ?? write) : (write ?? say);
}
