// How each PTE Academic question works, and what to do and avoid.
// Format and scoring facts: Pearson's test format pages and its PTE Academic score guide (July 2025),
// checked on 1 January 2027. The advice is our own.

export const SOURCES = [
  ["Pearson: PTE Academic test format", "https://www.pearsonpte.com/pte-academic/test-format/speaking-writing/"],
  ["Pearson: official preparation and practice tests", "https://www.pearsonpte.com/pte-academic/preparation/"],
];

// `practice` is the exercise in this extension. `examples` are [wrong, right, why].
export const GUIDES = [
  {
    part: "Speaking and writing", time: "76 to 84 minutes",
    items: [
      {
        name: "Personal introduction", count: "1",
        what: "Introduce yourself after reading the prompt for 25 seconds. You have 30 seconds to speak.",
        scoring: "Not scored. Use it to get used to the microphone.",
        dos: ["Speak at your normal volume and check that you sit comfortably."],
        donts: ["Don't worry about mistakes here."],
      },
      {
        name: "Read aloud", practice: "read", count: "6 to 7",
        what: "Read a text of up to 60 words. You get 30 to 40 seconds to prepare, and the time to speak depends on the length.",
        scoring: "Content, pronunciation and fluency. Every word you change, leave out or add counts as one error.",
        dos: [
          "Use the preparation time to read the text quietly and find the hard words.",
          "Pause at commas and full stops, and only there.",
          "Say the last sound of each word: “students”, “changed”.",
          "Keep the same speed from start to finish.",
        ],
        donts: [
          "Don't go back to correct a word. It adds errors and breaks your fluency.",
          "Don't rush to finish early. Speed gives no extra marks.",
          "Don't stop at a word you don't know. Say it as it is written and continue.",
        ],
        examples: [
          ["The student are changing there method", "The students are changing their methods", "Lost endings change the grammar and count as errors."],
          ["The results… the results of the study", "The results of the study", "Starting again adds words."],
        ],
        improve: "Record the same text three times. Each time, fix one thing only: first the endings, then the pauses, then the speed.",
      },
      {
        name: "Repeat sentence", practice: "repeat", count: "10 to 12",
        what: "Hear a sentence of 3 to 9 seconds once, then repeat it. You have 15 seconds.",
        scoring: "Content is 0 to 3: all words in order is 3, at least half is 2, less than half is 1. Pronunciation and fluency are also scored.",
        dos: [
          "Listen for the meaning and remember groups of words.",
          "Start speaking as soon as the microphone opens.",
          "Copy the rhythm of the speaker.",
          "If you lost a word, continue. Half the words in order still earns content marks.",
        ],
        donts: [
          "Don't write the sentence down. You will miss the end.",
          "Don't say “um” or repeat words while you remember. It hurts fluency.",
          "Don't stay silent. Say the part you remember.",
        ],
        examples: [["The library closed… um… Friday", "The library will be closed on Friday", "Small words such as “will be” and “on” are part of the sentence."]],
        improve: "Begin with “Play slowly”, then use normal speed, then turn on exam timing.",
      },
      {
        name: "Describe image", count: "5 to 6",
        what: "Look at a graph, map or picture for 25 seconds, then describe it in 40 seconds.",
        scoring: "Content, pronunciation and fluency.",
        dos: ["Say what the image shows, the highest and lowest points, and one conclusion.", "Use numbers and labels from the image."],
        donts: ["Don't try to describe everything.", "Don't use a memorized speech. Prepared answers can score 0 for content."],
      },
      {
        name: "Retell lecture", count: "2 to 3",
        what: "Hear a lecture of up to 90 seconds, prepare for 10 seconds, then retell it in 40 seconds.",
        scoring: "Content, pronunciation and fluency.",
        dos: ["Note the topic, three main points and the conclusion.", "Link the points in your own words."],
        donts: ["Don't list single words from your notes.", "Don't try to write every sentence."],
      },
      {
        name: "Answer short question", count: "5 to 6",
        what: "Hear a question and answer with one or a few words. You have 10 seconds.",
        scoring: "Correct or incorrect.",
        dos: ["Start within 3 seconds, or the question is lost.", "Give a short answer."],
        donts: ["Don't explain. Extra words earn nothing."],
      },
      {
        name: "Summarize group discussion", count: "2 to 3",
        what: "Hear three people talk for up to 3 minutes, prepare for 10 seconds, then summarize for up to 2 minutes.",
        scoring: "Content, pronunciation and fluency.",
        dos: ["Divide your notes into three columns, one for each speaker.", "Say where the speakers agree and disagree."],
        donts: ["Don't give your own opinion.", "Don't report only one speaker."],
      },
      {
        name: "Respond to a situation", count: "2 to 3",
        what: "Read and hear an everyday situation, prepare for 10 seconds, then say what you would say. You have 40 seconds.",
        scoring: "Content, pronunciation and fluency.",
        dos: ["Speak to the person in the situation: “Hi Sam, I'm sorry, but…”.", "Be formal with a teacher and friendly with a friend."],
        donts: ["Don't describe the situation. Respond to it.", "Don't forget any point the task asks for."],
      },
      {
        name: "Summarize written text", practice: "summary", count: "2",
        what: "Read a text of up to 300 words and summarize it in one sentence of 5 to 75 words. You have 10 minutes.",
        scoring: "Content 0 to 4, form 0 to 1, grammar 0 to 2, vocabulary 0 to 2. If form is 0, the whole answer gets nothing.",
        dos: [
          "Find the main idea of each paragraph first.",
          "Join the ideas into one sentence with “although”, “which”, “because” or “while”.",
          "Use your own words, but keep the key terms.",
          "End with one full stop and check the word count.",
        ],
        donts: [
          "Don't write two sentences. One extra full stop makes form 0.",
          "Don't copy long parts of the text.",
          "Don't include examples, numbers or your opinion.",
          "Don't write in capital letters.",
        ],
        examples: [
          ["Trees cool cities. They need care.", "Trees cool cities, but they need long-term care.", "Two sentences score 0 for form."],
          ["I think trees are very good for cities.", "Trees make cities cooler and healthier.", "Report the text, not your opinion."],
        ],
        improve: "Write the main idea of each paragraph in five words. Then join those notes into one sentence.",
      },
      {
        name: "Write essay", practice: "essay", count: "1",
        what: "Write 200 to 300 words about a question in 20 minutes.",
        scoring: "Content 0 to 6, structure 0 to 6, language range 0 to 6, and 0 to 2 each for form, grammar, vocabulary and spelling. If content or form is 0, the whole essay gets nothing.",
        dos: [
          "Plan for 3 minutes, write for 14, and check for 3.",
          "Give your opinion in the introduction and repeat it in the conclusion.",
          "Use one main idea and one example in each body paragraph.",
          "Keep spelling simple and correct. One mistake scores 1, two score 0.",
        ],
        donts: [
          "Don't use a memorized essay. Prepared material can score 0 for content.",
          "Don't write under 120 or over 380 words. Form becomes 0.",
          "Don't copy the question. Say it in your own words.",
          "Don't use bullet points, capital letters only, or short forms such as “don't”.",
        ],
        examples: [
          ["According to me, people should discuss about this.", "In my opinion, people should discuss this.", "Two common mistakes in one sentence."],
          ["Although it is cheap, but it is slow.", "Although it is cheap, it is slow.", "Use “although” or “but”, not both."],
          ["Peoples needs more informations.", "People need more information.", "“Information” has no plural, and “people” is already plural."],
        ],
        improve: "After each essay, choose “Edit and check again” and fix every point before you start a new one.",
      },
    ],
  },
  {
    part: "Reading", time: "23 to 30 minutes",
    items: [
      {
        name: "Fill in the blanks (dropdown)", practice: "blanks", count: "5 to 6",
        what: "Choose the right word from a list for each gap in a text of up to 200 words.",
        scoring: "One mark for each correct gap, for reading and writing. Nothing is taken away for a wrong one.",
        dos: ["Read the words before and after the gap.", "Look for word pairs: “play a role”, “based on”.", "Check whether you need a noun, verb or adjective.", "Fill every gap, even if you must guess."],
        donts: ["Don't choose by meaning alone. The grammar must fit too.", "Don't spend more than about two minutes on one text."],
        examples: [["pay attention on the details", "pay attention to the details", "Learn the small word together with the phrase."]],
        improve: "Save the phrases you get wrong and write one sentence with each. The practice here uses single sentences; the test uses longer texts with several gaps.",
      },
      {
        name: "Multiple choice, multiple answers", count: "2 to 3",
        what: "Choose all the correct answers about a text of up to 350 words.",
        scoring: "One mark for each correct choice, and one taken away for each wrong choice.",
        dos: ["Read the question first, then find that part of the text."],
        donts: ["Don't guess extra answers. Wrong choices lose marks."],
      },
      {
        name: "Reorder paragraph", count: "2 to 3",
        what: "Put the sentences of a short text into the right order.",
        scoring: "One mark for each pair of sentences in the right order.",
        dos: ["Find the first sentence: it introduces the topic and doesn't start with “this” or “however”.", "Follow words such as “he”, “these” and “then” back to what they refer to."],
        donts: ["Don't leave it half finished. Correct pairs still earn marks."],
      },
      {
        name: "Fill in the blanks (drag and drop)", count: "4 to 5",
        what: "Drag words into the gaps of a text of up to 80 words. There are more words than gaps.",
        scoring: "One mark for each correct gap.",
        dos: ["Fill the easy gaps first, then choose from the words that are left."],
        donts: ["Don't leave a gap empty."],
      },
      {
        name: "Multiple choice, single answer", count: "2 to 3",
        what: "Choose one answer about a text of up to 110 words.",
        scoring: "Correct or incorrect.",
        dos: ["Remove the answers that are clearly wrong, then choose."],
        donts: ["Don't spend long here. It is worth only one mark."],
      },
    ],
  },
  {
    part: "Listening", time: "31 to 39 minutes",
    items: [
      {
        name: "Summarize spoken text", count: "1",
        what: "Hear a recording of 60 to 90 seconds and write a summary of 50 to 70 words. You have 10 minutes.",
        scoring: "Content, form, grammar, vocabulary and spelling. Under 40 or over 100 words scores 0 for form.",
        dos: ["Note the main idea and two or three supporting points.", "Check spelling and word count at the end."],
        donts: ["Don't use bullet points or capital letters only."],
      },
      {
        name: "Multiple choice, multiple answers", count: "2 to 3",
        what: "Choose all the correct answers about a recording.",
        scoring: "One mark for each correct choice, and one taken away for each wrong choice.",
        dos: ["Read the question before the recording starts."],
        donts: ["Don't guess extra answers.", "Don't choose an answer only because you heard the same word."],
      },
      {
        name: "Fill in the blanks (type in)", count: "2 to 3",
        what: "Type the missing words in a transcript while you listen.",
        scoring: "One mark for each correct word with correct spelling.",
        dos: ["Write quick notes while listening, then type and check the spelling."],
        donts: ["Don't stop at a missed word. Move to the next gap."],
      },
      {
        name: "Highlight correct summary", count: "2 to 3",
        what: "Choose the paragraph that best summarizes the recording.",
        scoring: "Correct or incorrect.",
        dos: ["Take notes first, then compare the paragraphs with your notes."],
        donts: ["Don't read the paragraphs while you are listening."],
      },
      {
        name: "Multiple choice, single answer", count: "2 to 3",
        what: "Choose one answer about a recording of 30 to 60 seconds.",
        scoring: "Correct or incorrect.",
        dos: ["Know what the question asks for: the main idea, a detail or the purpose."],
        donts: ["Don't change your answer without a clear reason."],
      },
      {
        name: "Select missing word", count: "1 to 2",
        what: "The last words of a recording are replaced by a beep. Choose what is missing.",
        scoring: "Correct or incorrect.",
        dos: ["Follow the speaker's idea and predict the ending."],
        donts: ["Don't wait for the beep to start thinking."],
      },
      {
        name: "Highlight incorrect words", count: "2 to 3",
        what: "Follow a transcript and click the words that are different from the recording.",
        scoring: "One mark for each correct word, and one taken away for each wrong one.",
        dos: ["Move the pointer along the text as you listen."],
        donts: ["Don't click when you are unsure. Wrong clicks lose marks."],
      },
      {
        name: "Write from dictation", practice: "dictation", count: "3 to 4",
        what: "Hear a short sentence once and type it.",
        scoring: "One mark for each correct word with correct spelling, for listening and writing.",
        dos: [
          "Note the first letters of each word while you listen.",
          "Type everything you remember, even if you are not sure of the order.",
          "Check plurals, “a” and “the”, and spelling before you continue.",
          "Keep time for this task. It comes at the very end of the test.",
        ],
        donts: ["Don't type while the sentence is playing if it makes you miss words.", "Don't leave it empty. Each correct word earns a mark."],
        examples: [["Student must submit there essay", "Students must submit their essays", "Endings and words that sound the same lose marks."]],
        improve: "Practice ten sentences a day, and type each missed word five times.",
      },
    ],
  },
];

export const guideFor = (practice) => GUIDES.flatMap((g) => g.items).find((i) => i.practice === practice);
