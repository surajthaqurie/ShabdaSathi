// One guided example for every question type. All questions are original.
// Questions have the same shape as in content/mock/one.js, plus:
// `steps`: how to handle the question, in order. `weak`: [a typical weak answer, why it loses marks].

const speaking = [
  {
    type: "read",
    text: "Bees do far more than make honey. As they move from flower to flower, they help plants to produce fruit and seeds. Without them, many of the foods we eat every day would become rare and expensive.",
    steps: [
      "First 10 seconds: read the text quietly for its meaning.",
      "Next 20 seconds: say the hard words to yourself, and see where the commas and full stops are.",
      "When the microphone opens, start at once. Read groups of words, not single words: “As they move / from flower to flower, / they help plants…”.",
      "If you make a mistake, go on. Never go back.",
    ],
    weak: ["Bee do far more than make honey. As they move from flower… from flower to flower, they help plant to produce fruit and seed.", "The endings of “bees”, “plants” and “seeds” are missing, and “from flower” is said twice. Each one counts as an error."],
  },
  {
    type: "repeat",
    text: "The results of the survey will be published at the end of the month.",
    steps: [
      "Look away from the screen and listen for the meaning, not for single words.",
      "Keep the sentence in groups: “the results of the survey / will be published / at the end of the month”.",
      "Start as soon as the microphone opens, and copy the speaker's rhythm.",
      "If you forget a part, say the groups you remember, in the right order.",
    ],
    weak: ["The result of survey published… um… end of month.", "Small words such as “the”, “will be” and “at” are lost, so fewer words are in the right order. The “um” also hurts fluency."],
  },
  {
    type: "image",
    chart: { kind: "columns", title: "Ways of traveling to college", unit: "Share of students (%)", labels: ["Bus", "Walking", "Bicycle", "Car"], values: [45, 30, 15, 10] },
    ideas: [
      { idea: "The topic: how students travel to college", words: [["student"], ["travel", "go to", "college", "transport"]] },
      { idea: "The highest: the bus, 45 percent", words: [["bus"], ["45", "most", "highest", "largest"]] },
      { idea: "The second: walking, 30 percent", words: [["walk"]] },
      { idea: "The lowest: the car, 10 percent", words: [["car"], ["10", "least", "lowest", "only"]] },
      { idea: "A conclusion", words: [["overall", "conclusion", "to sum up", "in summary"]] },
    ],
    steps: [
      "In the 25 seconds, find four things: the topic, the highest, the lowest, and one conclusion.",
      "First sentence: what the image shows. “The chart shows how…”",
      "Next: the highest and the lowest, with numbers, and one comparison.",
      "Last sentence: “Overall, …”. Aim to speak for 30 to 38 of the 40 seconds.",
    ],
    sample: "The column chart shows how students travel to college. The bus is the most popular choice, with 45 percent. Walking is second, with 30 percent, and bicycles follow with 15 percent. The car is the least common, with only 10 percent, so more than four times as many students take the bus. Overall, most students use cheap ways of traveling.",
    weak: ["This is a chart. There is bus, walking, bicycle and car. It is very interesting and it gives important information.", "It gives no numbers, no highest or lowest, and no conclusion. The last sentence would fit any image, so it says nothing about this one."],
  },
  {
    type: "lecture", topic: "Why we sleep",
    audio: "Why do we sleep? For a long time, people thought that the brain simply switched off at night. We now know that the opposite is true. While we sleep, the brain is busy. It sorts the information of the day and moves important things into long-term memory. That is why students who sleep well after studying remember more than those who study all night. Sleep also helps the body to repair itself and to fight illness. So, if you have an exam tomorrow, the best thing that you can do tonight is to close your books and go to bed.",
    ideas: [
      { idea: "The topic: why we sleep", words: [["sleep"]] },
      { idea: "The brain is busy at night", words: [["brain"], ["busy", "active", "work", "not switch"]] },
      { idea: "Sleep moves information into memory", words: [["memor", "remember"]] },
      { idea: "Sleep repairs the body", words: [["repair", "illness", "body", "health"]] },
      { idea: "The advice: sleep before an exam", words: [["exam", "study", "student"]] },
    ],
    steps: [
      "While you listen, write only key words: “brain busy, memory, body repair, exam → sleep”.",
      "In the 10 seconds after the recording, number your notes in order.",
      "Start with the topic: “The lecture was about…”. Then give each point one sentence.",
      "Link the points with “first”, “also” and “therefore”, and finish with the conclusion.",
    ],
    sample: "The lecture was about why we sleep. The speaker explained that the brain isn't switched off at night. In fact, it's busy, because it sorts information and moves it into long-term memory. Sleep also helps the body to repair itself and fight illness. Therefore, the speaker recommended that students go to bed before an exam, and not study all night.",
    weak: ["Sleep. Brain. Memory. Students study all night. Body repair.", "These are notes, not sentences. The points are there, but nothing links them, and fluency suffers."],
  },
  {
    type: "short", text: "Which organ pumps blood around the body?", answers: ["heart", "the heart"],
    steps: [
      "Listen for the question word (who, what, which, when) and the key words: “organ”, “pumps blood”.",
      "The microphone opens right after the question. Answer at once.",
      "Say one to three words, then stop.",
    ],
    weak: ["I think the answer of this question is maybe… the heart, because it is an organ.", "The word is right, but the extra words earn nothing. A long pause before the answer can also end the recording."],
  },
  {
    type: "discussion", topic: "Choosing a project topic",
    lines: [
      [0, "We need to choose a topic for our project by Friday. I'd like to do something about plastic in rivers, because there is a lot of information about it."],
      [1, "That's true, but every group will choose it. What about the noise near our college? We could measure it ourselves."],
      [2, "I like that, because we would have our own data. My only worry is the equipment. Is it expensive?"],
      [1, "No, a phone app is good enough. We could take measurements in the morning and in the evening for one week."],
      [0, "All right, you have changed my mind. Our own data will make the project stronger. Let's choose noise."],
    ],
    ideas: [
      { idea: "The topic: choosing a project", words: [["project", "topic"]] },
      { idea: "First idea: plastic in rivers", words: [["plastic", "river"]] },
      { idea: "Second idea: noise near the college", words: [["noise"]] },
      { idea: "A worry: the equipment", words: [["equipment", "expensive", "app", "cost"]] },
      { idea: "They agree on noise, because they can collect their own data", words: [["agree", "chose", "choose", "decid"], ["data", "measure"]] },
    ],
    steps: [
      "Divide your paper into three columns, one for each speaker.",
      "For each person, note the idea and one reason. Mark “+” if they agree and “−” if they don't.",
      "Start with the topic: “Three students discussed…”.",
      "Then report each view: “One student suggested…, while another…”. Finish with what they agreed.",
      "Use 60 to 90 seconds or more. You don't have to fill all of the 2 minutes.",
    ],
    sample: "Three students discussed the topic of their project. The first student suggested plastic in rivers, because there is a lot of information about it. However, the second student said that every group would choose it, and proposed measuring the noise near the college. The third student liked this idea, but was worried about the cost of the equipment. The second student explained that a phone app is good enough. In the end, they all agreed to choose noise, because their own data will make the project stronger.",
    weak: ["They talked about a project. In my opinion, plastic is a better topic because it is a big problem in my country.", "This gives your own opinion. The task is to report what all three people said and what they decided."],
  },
  {
    type: "situation",
    text: "You are working on a group project with Sam. Sam's part was due yesterday, but you haven't received it. The project must be handed in tomorrow. Call Sam, and find out what happened and when you can expect the work.",
    ideas: [
      { idea: "Speak to Sam directly", words: [["sam", "hi", "hello"]] },
      { idea: "Say why you are calling: the part is late", words: [["part", "work", "section"], ["yesterday", "late", "received", "haven't", "due"]] },
      { idea: "Ask what happened", words: [["happened", "everything", "problem", "all right", "okay"]] },
      { idea: "Mention tomorrow's deadline", words: [["tomorrow"]] },
      { idea: "Ask when it will be ready, or offer help", words: [["when", "could you", "can you", "help", "send"]] },
    ],
    steps: [
      "While you read, find three things: who you speak to, what the problem is, and what the task asks you to do.",
      "Choose the tone. Sam is a classmate, so be friendly. With a teacher, be more formal.",
      "Speak to the person, as on a real phone call: “Hi Sam, it's me. I'm calling about…”.",
      "Cover every point that the task asks for, then end politely.",
    ],
    sample: "Hi Sam, I'm calling about our group project. I haven't received your part yet, and it was due yesterday. Is everything all right? If you've had a problem, I'm happy to help. We have to hand in the project tomorrow, so could you tell me when it will be ready? If you send me what you have this evening, I can put everything together tonight. Thanks a lot, and talk to you soon.",
    weak: ["In this situation, I will call Sam and I will ask him about the project.", "This describes the situation. You must speak to Sam as if Sam were on the phone."],
  },
  {
    type: "summary", id: "ex-plants", title: "Plants in offices",
    text: `Companies have placed plants in offices for decades, mainly because they look attractive. Research now suggests that they do more than that. In a study of two large offices, employees who could see plants from their desks completed tasks faster and reported less stress than those who worked in empty rooms.

The effect does not seem to come from cleaner air, as many people believe, since a few plants change the air in a large room very little. Scientists think instead that looking at something natural gives the brain a short rest, which helps people to concentrate again.`,
    ideas: [
      { idea: "Office plants help people to work better and feel less stress", words: [["plant"], ["stress", "faster", "concentrat", "productiv", "better"]] },
      { idea: "The reason is a rest for the brain, not cleaner air", words: [["rest", "brain", "air", "natural"]] },
    ],
    steps: [
      "3 minutes: read, and write the main idea of each paragraph in about five words.",
      "4 minutes: join the ideas into one sentence. Use “because”, “which”, “although” or “while”.",
      "3 minutes: check that there is one capital letter at the start, one full stop at the end, and 5 to 75 words. About 30 to 45 is comfortable.",
    ],
    sample: "Plants in offices help employees to work faster and feel less stress, not because they clean the air, as many people believe, but because looking at something natural gives the brain a short rest.",
    weak: ["Companies have placed plants in offices for decades. Employees completed tasks faster.", "Two sentences score 0 for form, so the whole answer gets no marks. The words are also copied, and the reason is missing."],
  },
  {
    type: "essay", id: "ex-museums", title: "Free museums",
    prompt: "In some countries, museums are free for everyone. In others, visitors must pay. Do you think that museums should be free? Support your opinion with reasons and examples.",
    topic: [["museum"], ["free", "pay", "ticket", "cost", "charge"], ["visitor", "people", "public", "famil"]],
    steps: [
      "3 minutes: plan. Write your opinion, two reasons, and one example for each.",
      "14 minutes: write four paragraphs: introduction with your opinion, reason 1, reason 2, conclusion.",
      "Start each body paragraph with its main idea, then add “For example, …”.",
      "3 minutes: check spelling, verb endings and the word count (200 to 300).",
    ],
    sample: `Museums protect the history and art of a country, but not everyone can afford to visit them. While some people argue that visitors should pay, I believe that public museums should be free, because they educate society and bring wider benefits.

The main reason is education. When entry costs nothing, families with low incomes can visit as often as they like, and children learn in a way that books cannot offer. For example, a student who sees real tools from an ancient village will remember the lesson for years. If tickets are expensive, only wealthy people enjoy this opportunity, which is unfair.

In addition, free museums can help the local economy. Visitors who save money on tickets usually spend it in cafes, shops and hotels nearby. It is true that museums need money for staff and repairs. However, they can earn it in other ways, such as special exhibitions, gift shops and donations. Governments also support libraries and parks, and museums serve the public in the same way.

In conclusion, I am convinced that public museums should not charge for entry. They give every citizen the chance to learn, and they support the businesses around them. Special exhibitions could still have a small price, so that the quality remains high.`,
    weak: ["Nowadays, this is a very controversial topic in the modern world. There are many advantages and disadvantages. Every coin has two sides.", "These sentences fit any topic. Prepared sentences like these say nothing about museums, and can score 0 for content."],
  },
];

const reading = [
  {
    type: "dropdown", title: "Public parks", text: "Public parks play an important [[role|rule|act|game]] in city life. They give people a place to relax, and they [[reduce|refuse|fall|descend]] air pollution. Studies show that people who live close [[to|from|with|at]] a park are usually healthier. [[However|Because|Despite|Unless]], not every district has one.",
    steps: [
      "Read the whole text once, quickly, without looking at the lists.",
      "For each gap, look at the words just before and after it: “play a … role”, “close … a park”.",
      "Decide what kind of word is missing: a noun, a verb, or a small word such as “to”.",
      "For linking words, ask whether the next idea agrees or is opposite.",
      "Fill every gap. A wrong answer costs nothing. Move on after about 2 minutes.",
    ],
    weak: ["play an important rule, close from a park", "“Rule” and “role” look alike, but the phrase is “play a role”. “Close” always goes with “to”."],
  },
  {
    type: "chooseMany", title: "Learning to cook",
    text: "Schools in several countries have brought cooking lessons back. Teachers report that pupils who cook in class eat more vegetables at home, and that many of them begin to help their parents in the kitchen. The lessons are also a practical way to teach mathematics, since recipes require measuring. The main difficulty is money. A school kitchen is expensive to build, and some schools solve this by sharing one with a neighbor.",
    question: "According to the text, what are the benefits of cooking lessons?",
    options: ["Pupils eat more vegetables.", "Schools save money.", "Pupils practice mathematics.", "Parents learn new recipes."],
    answers: [0, 2],
    why: "The text says that pupils eat more vegetables and that recipes teach measuring. A school kitchen costs money, and the text says nothing about parents learning recipes.",
    steps: [
      "Read the question first. Here you look only for benefits.",
      "Read the text, and find the sentence that proves each option.",
      "Choose an option only if you can point to its sentence.",
      "If you are unsure about one, leave it out. A wrong choice takes a mark away.",
    ],
    weak: ["Choosing all four options", "The two right choices earn 2 marks, the two wrong ones take 2 away, and the result is 0."],
  },
  {
    type: "reorder", title: "Instant noodles",
    sentences: ["After the war, food was difficult to find in Japan.", "An inventor named Momofuku Ando wanted to help by making noodles that could be stored for months.", "He tried for a year without success, until he watched his wife fry vegetables in hot oil.", "This gave him the idea of frying the noodles, which dried them quickly."],
    steps: [
      "Find the first sentence. It introduces the topic and needs nothing before it.",
      "Look for words that point back: “he”, “this”, “these”, “the noodles”. They must come after the thing they refer to.",
      "Look for time: “after the war”, “for a year”, “then”.",
      "Read your order once from the top. Each sentence should answer a question that the one before it raises.",
    ],
    weak: ["Starting with “He tried for a year without success…”", "“He” needs a name before it, so this sentence can't be the first."],
  },
  {
    type: "dragGaps", title: "Camels", text: "Camels can survive for weeks without water. Their humps do not store water, as many people [[believe]], but fat, which the body uses for [[energy]]. Their wide feet [[prevent]] them from sinking into the sand.", extra: ["belief", "protect", "energetic"],
    steps: [
      "Look at the words in the box and sort them: nouns, verbs, adjectives.",
      "Fill the easy gaps first. This leaves fewer words for the hard ones.",
      "Be careful with words of one family: “believe” is a verb, “belief” is a noun.",
      "Read the full text once more, and leave no gap empty.",
    ],
    weak: ["as many people belief", "After “many people” you need a verb, so it must be “believe”."],
  },
  {
    type: "chooseOne", title: "Paper maps",
    text: "Phones have almost replaced paper maps, yet the sale of printed maps has risen again in recent years. Walkers say that a large map helps them to understand a whole area at once, while a phone shows only a small part of it. A paper map also works without a battery or a signal.",
    question: "What is the main idea of the text?",
    options: ["Phones are more accurate than paper maps.", "Paper maps still have advantages.", "Walkers never use phones.", "Printed maps have become cheaper."],
    answer: 1, why: "The whole text explains why people buy paper maps again: they show a wide area, and work without a battery.",
    steps: [
      "Read the question first. “Main idea” means the whole text, not one detail.",
      "Cross out options with “never”, “always” or “all”, unless the text really says so.",
      "Cross out options that the text doesn't mention, such as price here.",
      "Choose, and move on after about one minute. It is worth only one mark.",
    ],
    weak: ["Walkers never use phones.", "The text mentions walkers and phones, so it looks right. But it doesn't say “never”. An option with words from the text isn't always correct."],
  },
];

const listening = [
  {
    type: "spokenSummary", title: "Learning to swim",
    audio: "Drowning is one of the most common causes of death among young children, and most of these accidents happen in ponds and rivers close to home. The good news is that they can be prevented. In Bangladesh, a large project offered two simple things. The first was a safe place where small children could stay in the morning, when their parents are busy. The second was swimming lessons for children over the age of six. The results were remarkable. In the villages that took part, the number of deaths fell sharply. What is more, the program was cheap, because the lessons took place in local ponds, and the teachers were young people from the same village. Other countries are now copying this idea.",
    ideas: [
      { idea: "Drowning is a common cause of death among children", words: [["drown"], ["child"]] },
      { idea: "A project offered a safe place and swimming lessons", words: [["swim", "lesson"], ["safe", "place", "care"]] },
      { idea: "Deaths fell sharply", words: [["fell", "reduc", "fewer", "decreas", "drop"]] },
      { idea: "It was cheap, and other countries copy it", words: [["cheap", "low cost", "inexpensive", "copy", "other countr"]] },
    ],
    steps: [
      "While you listen, note the topic, two or three main points and the result. Use short forms: “drown., Bangl., 2 things”.",
      "Write the topic in your first sentence, and give each main point one sentence.",
      "Link them with “however”, “because” or “as a result”.",
      "Check the count, 50 to 70 words, and then the spelling. One mistake costs a mark.",
    ],
    sample: "Drowning is a common cause of death among young children, but it can be prevented. In Bangladesh, a project offered a safe place for small children in the morning and swimming lessons for older ones. As a result, the number of deaths fell sharply. The program was also cheap, because it used local ponds and teachers, so other countries are copying it.",
    weak: ["The speaker talked about swimming. It is good for health and everyone should learn it.", "It has 15 words, and under 40 scores 0 for form. It also gives an opinion instead of the speaker's points."],
  },
  {
    type: "chooseMany", title: "The library tour",
    audio: "Welcome to the library. The ground floor is for group work, so you can talk there. The first floor is a silent area, and phones must be switched off. You can borrow up to ten books at a time, and you can keep them for three weeks. If you need longer, renew them online. You don't need to come in. The cafe is next to the entrance, but please don't bring hot food upstairs.",
    question: "What does the speaker say about the library?",
    options: ["Students can talk on the ground floor.", "Books can be renewed online.", "Hot food is allowed on the first floor.", "Students can keep books for ten weeks."],
    answers: [0, 1],
    why: "Group work is allowed on the ground floor, and books can be renewed online. Hot food isn't allowed upstairs, and the limit is ten books for three weeks.",
    steps: [
      "You have 7 seconds before the recording. Read the question and underline key words in the options in your mind: “ground floor”, “online”, “hot food”, “ten weeks”.",
      "Listen for each topic, and decide at once whether it is true.",
      "Be careful with numbers and with “not”. The speaker often says the same words in a different way.",
      "Choose only what you are sure of. Wrong choices lose marks.",
    ],
    weak: ["Students can keep books for ten weeks.", "You hear both “ten” and “weeks”, but it is ten books and three weeks. Hearing the same words isn't enough."],
  },
  {
    type: "typeGaps", title: "Rice", text: "Rice feeds more than half of the world's [[population]]. It needs a lot of water, so farmers often grow it in flooded [[fields]]. New types of rice can [[survive]] longer without rain.",
    steps: [
      "In the 7 seconds before the recording, read the text and guess what kind of word is missing.",
      "While you listen, write the words quickly, on paper or in the gap. Don't correct anything yet.",
      "If you miss a word, go to the next gap at once.",
      "After the recording, check spelling and plural endings.",
    ],
    weak: ["field", "The speaker says “fields”. Without the “s”, the word earns nothing."],
  },
  {
    type: "pickSummary", title: "Working from home",
    audio: "When a large company allowed half of its staff to work from home for nine months, the managers expected them to do less. The opposite happened. They completed thirteen percent more work, because they took fewer breaks and had a quieter place to concentrate. But there was a surprise at the end. When the company asked who wanted to continue, half of them chose to return to the office. The reason was simple. They felt lonely.",
    options: [
      "Staff who worked from home did less work than managers expected, because they took more breaks.",
      "Staff worked more at home, but many wanted to return to the office because they felt lonely.",
      "Most companies now allow their staff to work from home, because it reduces costs.",
      "Staff preferred the office, because it was a quieter place to concentrate.",
    ],
    answer: 1, why: "Only this summary has both points: more work at home, and the wish to return because of loneliness.",
    steps: [
      "Don't read the options while you listen. Take notes: “home 9 months, +13%, but half return, lonely”.",
      "Then compare each option with your notes.",
      "Cross out options with a wrong fact, and options with something that you didn't hear.",
      "The right answer covers the whole recording, not only one part.",
    ],
    weak: ["Staff preferred the office, because it was a quieter place to concentrate.", "You do hear “quieter place”, but it was said about home. Wrong options often use true words in a false way."],
  },
  {
    type: "chooseOne", title: "A phone message",
    audio: "Hello, this is a message for Anita. I'm calling from the language center about your course on Monday evening. Your teacher is away next week, so there won't be a class on Monday. The lesson will take place on Wednesday instead, at the same time and in the same room. If Wednesday isn't possible for you, please call us, and we'll find another group for you. Thank you.",
    question: "Why is the speaker calling?",
    options: ["To offer a new course", "To tell Anita about a change of day", "To say that the room has changed", "To ask for a payment"],
    answer: 1, why: "The Monday class moves to Wednesday. The time and the room stay the same.",
    steps: [
      "In the 5 seconds before the recording, read the question. “Why” asks for the purpose.",
      "Listen for words that show a change: “but”, “so”, “instead”.",
      "Cross out the options that are only details, or that are false.",
      "Choose quickly. It is worth only one mark.",
    ],
    weak: ["To say that the room has changed", "The speaker mentions the room, but says that it is the same."],
  },
  {
    type: "missingWord", title: "Small goals",
    audio: "Many people begin the year with a big goal, such as running a marathon, and give up after a few weeks. The problem isn't a lack of energy. The goal is simply too far away. A better plan is to divide it into small steps, so that you can celebrate something every week. In other words, big goals are easier to reach if you",
    options: ["forget about them", "make them smaller", "run a marathon", "start next year"],
    answer: 1, why: "The speaker recommends dividing a big goal into small steps, and “in other words” tells you that the same idea is repeated.",
    steps: [
      "In the 7 seconds before the recording, read the options.",
      "Follow the speaker's main idea, and think ahead: “What will they say next?”",
      "Listen carefully to the last linking word. “In other words” repeats the idea, and “but” turns it around.",
      "Choose the option that fits both the idea and the grammar.",
    ],
    weak: ["run a marathon", "You heard these words earlier, but they don't complete the speaker's idea."],
  },
  {
    type: "wrongWords", title: "Honey", text: "Honey is one of the few foods that almost never [[change|spoil]]. It contains very little [[sugar|water]], so bacteria cannot grow in it. Jars of honey have been found in [[old|ancient]] tombs, and it was still possible to eat it.",
    steps: [
      "In the 10 seconds before the recording, read the text quickly.",
      "Put the pointer on the first word, and move it along with the speaker.",
      "Click a word as soon as it sounds different. Don't stop to think about its meaning.",
      "If you aren't sure, don't click. A wrong click takes a mark away.",
    ],
    weak: ["Clicking “bacteria” because it is a hard word", "A word isn't wrong because it is difficult. Click only when you hear something different."],
  },
  {
    type: "dictation", text: "The new research center will open its doors to students next spring.",
    steps: [
      "While you listen, write the first letters or short forms: “new res cen open doors stud next spr”.",
      "As soon as it ends, type the full sentence from your notes.",
      "Check four things: plural “s”, “a” and “the”, verb endings, and spelling.",
      "Keep at least 4 or 5 minutes for these sentences. They come last, and give marks for both listening and writing.",
    ],
    weak: ["New reserch center open door to student next spring", "“The”, “will” and “its” are missing, “research” is misspelled, and two words have no “s”. Each one loses a mark."],
  },
];

export default {
  id: "examples",
  title: "Examples",
  parts: [
    { id: "speaking", name: "Speaking and writing", items: speaking },
    { id: "reading", name: "Reading", items: reading },
    { id: "listening", name: "Listening", items: listening },
  ],
};
