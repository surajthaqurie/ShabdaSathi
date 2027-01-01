// Mock test 1. All questions are original. Question counts follow Pearson's July 2025 score guide.
//
// Gaps in a text are written [[answer]], [[answer|wrong|wrong|wrong]] for a drop-down list,
// or [[shown|spoken]] for a word that differs from the recording.
// `ideas` work as in writing-tasks.js: an idea is found when the answer has a word starting
// with one entry from every group.

const speaking = [
  { type: "intro", text: "Please introduce yourself. For example, you could talk about your interests, your plans for future study, and why you want to learn English." },

  { type: "read", text: "Glaciers store most of the fresh water on Earth. In high mountain regions, they melt slowly during the warm months and supply rivers that millions of people depend on. As temperatures rise, many glaciers are shrinking, which may first cause floods and later lead to serious water shortages." },
  { type: "read", text: "The first public libraries were often small rooms with a few hundred books. Today, a library may offer computers, language classes and quiet places to work. Although many people now read on a screen, the number of visitors has remained surprisingly steady." },
  { type: "read", text: "Coffee was first grown in Africa before it spread to other parts of the world. The plants need a mild climate, rich soil and regular rain. Small changes in temperature can reduce the quality of the beans, so farmers are testing new varieties." },
  { type: "read", text: "Good design is often invisible. When a door opens easily or a sign is simple to follow, we hardly notice it. Only when something is confusing do we begin to think about the person who made it, and how it could be improved." },
  { type: "read", text: "Volcanoes can destroy everything around them, yet people have always lived on their slopes. The reason is simple. Volcanic ash breaks down into soil that is rich in minerals, and farmers can grow more crops there than on ordinary land." },
  { type: "read", text: "Memory does not work like a camera. Each time we remember an event, the brain builds it again from small pieces. This means that details can change without our knowledge, and that two honest witnesses may describe the same accident differently." },

  { type: "repeat", text: "The seminar has been moved to the room next to the cafeteria." },
  { type: "repeat", text: "Please return all library books before the summer break." },
  { type: "repeat", text: "The experiment was repeated several times to confirm the results." },
  { type: "repeat", text: "Most students prefer to work in small groups." },
  { type: "repeat", text: "The history department is looking for a research assistant." },
  { type: "repeat", text: "You can find the reading list on the course website." },
  { type: "repeat", text: "Rising sea levels are a threat to many coastal cities." },
  { type: "repeat", text: "The deadline for the final report has been extended until Friday." },
  { type: "repeat", text: "Her latest book explores the relationship between music and language." },
  { type: "repeat", text: "All visitors must sign in at the front desk before entering the laboratory." },

  {
    type: "image",
    chart: { kind: "columns", title: "Visitors to the city museum, 2022 to 2026", unit: "Visitors (thousands)", labels: ["2022", "2023", "2024", "2025", "2026"], values: [40, 55, 90, 120, 105] },
    ideas: [
      { idea: "The topic: visitors to a museum", words: [["museum"], ["visitor", "people", "number"]] },
      { idea: "The period, 2022 to 2026", words: [["2022", "five year", "from"], ["2026", "year"]] },
      { idea: "The highest year, 2025, with 120 thousand", words: [["2025", "120", "highest", "peak", "maximum"]] },
      { idea: "The lowest year, 2022, with 40 thousand", words: [["40", "lowest", "minimum", "fewest"]] },
      { idea: "The trend: growth, then a small fall", words: [["increas", "rose", "grew", "growth", "rise", "risen"], ["fall", "fell", "decreas", "drop", "declin"]] },
    ],
    sample: "The column chart shows the number of visitors to the city museum from 2022 to 2026. The lowest number was 40 thousand in 2022. After that, the number increased every year and reached a peak of 120 thousand in 2025, which is three times higher. In 2026 it fell slightly to 105 thousand. In conclusion, the museum became much more popular over this period.",
  },
  {
    type: "image",
    chart: { kind: "lines", title: "How students read, 2016 to 2026", unit: "Share of students (%)", labels: ["2016", "2018", "2020", "2022", "2024", "2026"], series: [{ name: "Printed books", values: [80, 72, 60, 48, 40, 35] }, { name: "Digital books", values: [20, 30, 45, 58, 68, 75] }] },
    ideas: [
      { idea: "The topic: how students read", words: [["student"], ["read", "book"]] },
      { idea: "Printed books fell, from 80 to 35 percent", words: [["print", "paper"], ["decreas", "fell", "fall", "drop", "declin", "35"]] },
      { idea: "Digital books rose, from 20 to 75 percent", words: [["digital", "electronic"], ["increas", "rose", "grew", "rise", "75"]] },
      { idea: "The lines cross between 2020 and 2022", words: [["cross", "overtook", "overtake", "2020", "2022", "more popular than", "higher than"]] },
      { idea: "A conclusion", words: [["conclusion", "overall", "to sum up", "in summary", "therefore"]] },
    ],
    sample: "The line graph compares how students read from 2016 to 2026. In 2016, 80 percent used printed books and only 20 percent used digital books. Printed books then fell steadily to 35 percent, while digital books increased to 75 percent. The two lines cross between 2020 and 2022. Overall, students have clearly moved from paper to screens.",
  },
  {
    type: "image",
    chart: { kind: "pie", title: "How a family uses water at home", labels: ["Washing and showers", "Toilet", "Cooking and drinking", "Garden"], values: [45, 30, 15, 10] },
    ideas: [
      { idea: "The topic: water used at home", words: [["water"], ["family", "home", "house", "use"]] },
      { idea: "The largest part: washing and showers, 45 percent", words: [["wash", "shower", "45"], ["largest", "most", "highest", "biggest", "45", "majority"]] },
      { idea: "The toilet, 30 percent", words: [["toilet", "30"]] },
      { idea: "The smallest part: the garden, 10 percent", words: [["garden", "10"], ["smallest", "least", "lowest", "only", "10"]] },
      { idea: "A conclusion", words: [["conclusion", "overall", "to sum up", "in summary", "therefore"]] },
    ],
    sample: "The pie chart shows how a family uses water at home. The largest part, 45 percent, is used for washing and showers. The toilet is second with 30 percent, followed by cooking and drinking with 15 percent. The garden uses the least water, only 10 percent. Overall, three quarters of the water is used in the bathroom.",
  },
  {
    type: "image",
    chart: { kind: "steps", title: "How paper is recycled", labels: ["Collect used paper", "Sort by type", "Mix with water to make pulp", "Clean and remove ink", "Press and dry new paper"] },
    ideas: [
      { idea: "The topic: how paper is recycled", words: [["paper"], ["recycl"]] },
      { idea: "First, paper is collected and sorted", words: [["collect"], ["sort"]] },
      { idea: "It is mixed with water to make pulp", words: [["water", "pulp"], ["mix", "pulp", "made"]] },
      { idea: "It is cleaned and the ink is removed", words: [["clean", "ink"]] },
      { idea: "Finally, it is pressed and dried", words: [["press", "dr"], ["final", "last", "end", "new"]] },
    ],
    sample: "The diagram shows how paper is recycled in five steps. First, used paper is collected, and then it is sorted by type. After that, it is mixed with water to make pulp. Next, the pulp is cleaned and the ink is removed. Finally, it is pressed and dried to make new paper. Overall, this is a simple process that turns waste into a useful product.",
  },
  {
    type: "image",
    chart: { kind: "table", title: "Average hours per week, by age group", columns: ["Age", "Exercise", "Television", "Reading"], rows: [["15 to 24", 6, 8, 3], ["25 to 44", 4, 12, 2], ["45 to 64", 3, 18, 4], ["65 and over", 5, 24, 7]] },
    ideas: [
      { idea: "The topic: hours per week by age group", words: [["hour", "time"], ["age", "group", "people"]] },
      { idea: "Television takes the most time, up to 24 hours", words: [["television", "tv"], ["most", "24", "highest", "increas", "longest"]] },
      { idea: "Young people exercise most, 6 hours", words: [["exercis"], ["young", "15", "6", "six", "most"]] },
      { idea: "People over 65 read most, 7 hours", words: [["read"], ["65", "old", "7", "seven", "most"]] },
      { idea: "A conclusion", words: [["conclusion", "overall", "to sum up", "in summary", "therefore"]] },
    ],
    sample: "The table shows how many hours per week different age groups spend on exercise, television and reading. Television takes the most time in every group, and it increases from 8 hours for young people to 24 hours for those over 65. Young people exercise most, with 6 hours, while the oldest group reads most, with 7 hours. Overall, older people spend far more time watching television.",
  },

  {
    type: "lecture", topic: "Why cities are warmer",
    audio: "Today I want to look at why cities are warmer than the countryside around them. This is known as the urban heat island effect. The main cause is the material that we build with. Concrete and asphalt absorb heat from the sun during the day, and they release it slowly at night. That is why a city street can still feel hot at midnight. The second cause is the loss of plants. Trees and grass cool the air by releasing water, and when we replace them with buildings, that natural cooling disappears. A third factor is human activity. Cars, factories and air conditioners all produce heat of their own. So what can be done? Some cities are painting roofs white, because light colors reflect sunlight. Others are planting trees along streets or creating gardens on top of buildings. These solutions are not expensive, and they also make cities more pleasant to live in.",
    ideas: [
      { idea: "Cities are warmer than the countryside", words: [["cit", "urban"], ["warm", "hot", "heat"]] },
      { idea: "Concrete and asphalt absorb and release heat", words: [["concrete", "asphalt", "building", "material", "road"], ["absorb", "release", "store", "heat"]] },
      { idea: "There are fewer trees and plants to cool the air", words: [["tree", "plant", "grass"], ["cool", "loss", "lack", "less", "few", "water"]] },
      { idea: "Cars, factories and air conditioners add heat", words: [["car", "factor", "air condition", "human"]] },
      { idea: "Solutions: white roofs, trees, roof gardens", words: [["white", "roof", "garden", "plant"], ["solution", "reflect", "can", "should", "paint"]] },
    ],
    sample: "The lecture was about why cities are warmer than the countryside. The speaker explained that concrete and asphalt absorb heat during the day and release it at night. In addition, cities have fewer trees to cool the air, and cars, factories and air conditioners produce more heat. Finally, the speaker suggested solutions, such as painting roofs white and planting trees.",
  },
  {
    type: "lecture", topic: "How habits are formed",
    audio: "Let us talk about habits, and why they are so difficult to change. Psychologists describe a habit as a loop with three parts. First there is a signal, such as a time of day, a place or a feeling. The signal leads to an action, and the action brings a reward. For example, you feel bored, which is the signal. You pick up your phone, which is the action, and you enjoy something new, which is the reward. After many repetitions, the brain follows this loop without thinking. This saves energy, but it also means that bad habits continue even when we want to stop. Research suggests that the best method is not to remove the habit, but to replace the action. Keep the same signal and the same reward, but choose a better action in the middle. And be patient. On average, a new habit takes about two months to become automatic.",
    ideas: [
      { idea: "Habits are difficult to change", words: [["habit"], ["difficult", "hard", "change", "form"]] },
      { idea: "A habit has three parts: signal, action, reward", words: [["signal", "action", "reward", "three", "loop"]] },
      { idea: "The brain repeats the loop without thinking", words: [["brain", "automatic", "without thinking", "energy", "repe"]] },
      { idea: "Replace the action, not the whole habit", words: [["replace", "better action", "instead"]] },
      { idea: "A new habit takes about two months", words: [["two month", "2 month", "patient", "month"]] },
    ],
    sample: "The lecture was about habits and why they are difficult to change. The speaker said that a habit has three parts: a signal, an action and a reward. After many repetitions, the brain follows them without thinking. The best method is to replace the action but keep the signal and the reward. Finally, a new habit takes about two months to become automatic.",
  },

  { type: "short", text: "What do we call a person who designs buildings?", answers: ["architect", "an architect"] },
  { type: "short", text: "Which season comes after winter and before summer?", answers: ["spring"] },
  { type: "short", text: "What instrument do scientists use to look at very small things?", answers: ["microscope"] },
  { type: "short", text: "If a meeting starts at half past two and lasts for one hour, when does it end?", answers: ["half past three", "three thirty", "3:30", "3 30", "330"] },
  { type: "short", text: "What do you call the money that you pay to travel on a bus?", answers: ["fare", "bus fare", "ticket", "fair"] },

  {
    type: "discussion", topic: "Should lectures be recorded?",
    lines: [
      [0, "I think the university should record every lecture and put it online. Students are sometimes ill, or they have a job, and they shouldn't fall behind because of that."],
      [1, "I can see the advantage, but I'm worried about attendance. When my course started recording lectures, half of the seats were empty after a few weeks."],
      [2, "That happened in my department as well. But to be honest, the students who stayed away were often the ones who were already struggling with the topic."],
      [0, "But for international students like me, recordings are really useful. I can pause and listen again when the teacher speaks quickly. My notes are much better now."],
      [1, "That's a fair point. Maybe the recordings could be put online a few days later, so that people still have a reason to come to class."],
      [2, "I like that idea. And teachers could use the time in class for discussion, because you can't get that from a video."],
      [0, "Yes, I would agree with that. Record everything, but make the classes more active, so that it's worth being there."],
      [1, "Then perhaps we should suggest a trial for one semester, and compare the exam results afterwards."],
    ],
    ideas: [
      { idea: "The topic: recording lectures", words: [["record"], ["lecture", "class"]] },
      { idea: "For: it helps ill, working and international students", words: [["ill", "sick", "job", "work", "international", "pause", "listen again", "notes"]] },
      { idea: "Against: fewer students come to class", words: [["attend", "empty", "come to class", "absent", "stay away", "stayed away"]] },
      { idea: "Solution: put recordings online a few days later", words: [["later", "delay", "few days"]] },
      { idea: "Solution: more discussion in class", words: [["discussion", "active", "interact"]] },
      { idea: "They agree to suggest a trial", words: [["trial", "test", "one semester", "compare", "agree"]] },
    ],
    sample: "Three people discussed whether lectures should be recorded. The first speaker supported the idea, because recordings help students who are ill or have a job, and international students can listen again. However, the second speaker was worried about attendance, since half of the seats were empty after a few weeks. The third speaker had seen the same problem. They then looked for a solution. One suggestion was to put the recordings online a few days later, and another was to use the time in class for discussion. In the end, they agreed to suggest a trial for one semester and to compare the exam results.",
  },
  {
    type: "discussion", topic: "A new use for an empty building",
    lines: [
      [0, "So the old post office on campus is empty, and the student council has asked us for ideas. I'd love to see a repair shop, where people learn to fix bikes and electronics."],
      [1, "That's interesting, and it would reduce waste. My first thought was a quiet study space, because the library is always full before exams."],
      [2, "We do need study space, but the building is next to the bus station. It's far too noisy for that. I was thinking of a cheap kitchen where students can cook together."],
      [1, "You're right about the noise. I hadn't thought of that. A kitchen sounds good, but wouldn't it be expensive to install?"],
      [2, "It would, but food is the biggest cost for most students after rent, so it would help a lot of people."],
      [0, "Could we do both? The ground floor is large. We could have a small repair corner and a kitchen, and the repair corner needs almost no equipment."],
      [1, "I think that's the best plan. We could start with the repair corner, because it's cheap, and ask for money for the kitchen next year."],
      [2, "Agreed. Let's write that down and send it to the council."],
    ],
    ideas: [
      { idea: "The topic: a new use for an empty building on campus", words: [["building", "post office"], ["empty", "old", "use", "campus"]] },
      { idea: "Idea: a repair shop that reduces waste", words: [["repair", "fix"]] },
      { idea: "Idea: a study space, but it is too noisy", words: [["study"], ["nois", "loud", "bus"]] },
      { idea: "Idea: a kitchen, which helps with the cost of food", words: [["kitchen", "cook"]] },
      { idea: "A problem: the kitchen is expensive", words: [["expensive", "cost", "money"]] },
      { idea: "They agree to do both, and start with the repair corner", words: [["both", "first", "start", "agree", "next year"]] },
    ],
    sample: "Three students discussed a new use for an empty building on campus, the old post office. The first student suggested a repair shop, which would reduce waste. The second student wanted a quiet study space, but the third pointed out that the building is next to the bus station and too noisy. The third student proposed a kitchen where students can cook together, because food is a big cost. However, a kitchen is expensive to install. In the end, they agreed to do both. They will start with the repair corner, because it is cheap, and ask for money for the kitchen next year.",
  },

  {
    type: "situation",
    text: "You have a group presentation tomorrow, but you have lost your voice and cannot speak. Your classmate Maya is in your group. Call her, explain the problem, and suggest what the group could do.",
    ideas: [
      { idea: "Speak to Maya directly", words: [["maya", "hi", "hello", "hey"]] },
      { idea: "Explain the problem", words: [["voice", "speak", "talk", "throat"], ["lost", "can't", "cannot", "can not", "unable", "not able"]] },
      { idea: "Mention the presentation tomorrow", words: [["presentation"], ["tomorrow"]] },
      { idea: "Suggest a solution", words: [["could you", "can you", "you could", "maybe", "perhaps", "how about", "suggest", "would you", "we could"]] },
      { idea: "Be polite: apologize or thank her", words: [["sorry", "thank", "apolog", "please"]] },
    ],
    sample: "Hi Maya, I'm really sorry to call you so late, but I have a problem. I've lost my voice and I can't speak, so I won't be able to do my part of the presentation tomorrow. Could you present my slides for me? I can send you my notes tonight, and I'll prepare the handouts and control the computer. Alternatively, we could ask the teacher to move us to next week. Let me know what you prefer. Thank you so much.",
  },
  {
    type: "situation",
    text: "You borrowed a book from your professor, Dr. Evans, and promised to return it today. You have left it at home, and you live an hour away. Explain the situation to Dr. Evans and say what you will do.",
    ideas: [
      { idea: "Speak to the professor politely", words: [["evans", "professor", "doctor", "dr"]] },
      { idea: "Say sorry", words: [["sorry", "apolog"]] },
      { idea: "Explain that the book is at home", words: [["book"], ["home", "left", "forgot", "forgotten"]] },
      { idea: "Say when you will return it", words: [["tomorrow", "bring", "return", "tonight", "first thing", "monday"]] },
      { idea: "Ask whether that is all right", words: [["would that", "is that", "if that", "okay", "all right", "alright", "need it", "convenient"]] },
    ],
    sample: "Good morning, Dr. Evans. I'm very sorry, but I've left your book at home. I know I promised to return it today. Unfortunately, I live an hour away, so I can't collect it before my next class. I'll bring it to your office first thing tomorrow morning. Would that be all right? If you need it today, I can go home after class and bring it this evening. I apologize again for the trouble.",
  },

  {
    type: "summary", id: "t1-bikes", title: "Shared bicycles",
    text: `Shared bicycles have appeared in hundreds of cities over the past two decades. Users find a bicycle with a mobile app, ride it for a small fee and leave it near their destination. City leaders hoped that these systems would reduce traffic, improve public health and solve what planners call the last mile problem, which is the difficulty of getting from a station to the front door of a home or an office.

Studies suggest that the results are mixed. In cities with safe cycle paths, shared bicycles are used several times a day, often by people who would otherwise drive or take a taxi. Where roads are dangerous, however, many bicycles stand unused, and some are damaged or left across pavements, where they block people who are walking. Several companies have closed because repairs cost more than they earned.

Researchers conclude that bicycles alone do not change how a city moves. The most successful systems were introduced together with protected cycle paths, clear parking areas and a connection to bus and train tickets. In those places, the number of short car journeys has fallen noticeably.`,
    ideas: [
      { idea: "Shared bicycles were introduced to reduce traffic and improve short trips", words: [["bicycle", "bike", "cycl"], ["traffic", "health", "short", "travel", "transport", "journey", "car"]] },
      { idea: "Results are mixed: they fail where roads are dangerous", words: [["mixed", "fail", "unused", "danger", "unsafe", "only", "depend", "safe"]] },
      { idea: "They work best with cycle paths, parking and links to public transport", words: [["path", "lane", "parking", "ticket", "public transport", "infrastructure"]] },
    ],
    sample: "Although shared bicycles were introduced to reduce traffic and make short journeys easier, they often fail where roads are dangerous, and they succeed only when cities also provide protected paths, parking areas and links to public transport.",
  },
  {
    type: "summary", id: "t1-bilingual", title: "Growing up with two languages",
    text: `For many years, parents were advised to speak only one language to their children. Teachers feared that two languages would cause confusion and slow a child's progress at school. This advice was based on early studies that compared poor immigrant children with richer children who spoke one language, and so the results said more about income than about language.

Later research, which compared children from similar families, reached a different conclusion. Children who grow up with two languages may know slightly fewer words in each language at first, but their total vocabulary is the same or larger, and the gap usually disappears by the age of ten. They also appear to be better at tasks that require them to ignore distractions, perhaps because they constantly choose between two languages.

Not all scientists agree on how large this advantage is, and some recent studies have found no difference at all in general thinking skills. What is no longer in doubt is that two languages do no harm. The social benefits are also clear, since children can speak to grandparents and take part in the culture of both parents.`,
    ideas: [
      { idea: "People once believed that two languages harm children", words: [["two language", "biling", "second language", "both language"], ["harm", "confus", "fear", "believ", "thought", "once", "slow", "worr"]] },
      { idea: "Later research shows that they do no harm", words: [["research", "stud", "evidence", "scien"], ["no harm", "not harm", "harmless", "disprov", "wrong", "safe", "not confus", "different"]] },
      { idea: "There may be benefits for attention, family and culture", words: [["benefit", "advantage", "better", "improv", "help", "allow"], ["attention", "famil", "cultur", "focus", "social", "distract", "grandparent", "think"]] },
    ],
    sample: "Although parents were once told that two languages confuse children, later research shows that bilingual children are not harmed and may gain better attention as well as closer contact with their family and culture.",
  },
  {
    type: "essay", id: "t1-technology", title: "Technology and jobs",
    prompt: "Machines and computer programs now do many jobs that were once done by people. Some believe that this will lead to mass unemployment, while others think that it will create better work. Discuss both views and give your own opinion, with reasons and examples.",
    topic: [["machine", "robot", "computer", "technolog", "automat"], ["job", "work", "employ"], ["unemploy", "lose", "loss", "replac"], ["create", "new", "better", "opportunit"]],
    plan: ["Introduction: technology changes work; I believe it creates better jobs if people are trained", "Against: drivers, factory and office workers may lose jobs", "For: new jobs, safer work, past examples", "Conclusion: training is the answer"],
    sample: `Technology has changed the way people work for centuries, and today computers can perform tasks that once required human skill. Some people fear mass unemployment as a result. I believe, however, that new technology will create better jobs, provided that workers receive proper training.

It is easy to understand why many are worried. Robots already assemble cars, and software can answer customers or prepare simple reports. Employees who do routine work, such as drivers and cashiers, may lose their positions within a few years. For those who are older or have little education, finding a new career can be extremely difficult, and whole towns may suffer when a factory closes.

On the other hand, history shows that machines also produce new opportunities. For example, the arrival of the internet removed some jobs in shops, yet it created millions of others in design, delivery and online security. Moreover, automation often takes over dangerous or boring duties, which allows staff to concentrate on creative tasks and on helping people. Nurses, for instance, can spend more time with patients when computers complete the paperwork.

In conclusion, although some roles will certainly disappear, I am convinced that the long-term effect will be positive. Governments and companies should therefore invest in courses for adults, so that nobody is left behind when their industry changes.`,
  },
];

const reading = [
  { type: "dropdown", title: "Deserts", text: "Deserts are often described as empty places, but they [[support|supply|suggest|suppose]] a surprising variety of life. Plants have developed deep roots that [[allow|let|make|give]] them to reach water far below the surface, while many animals avoid the heat [[by|with|from|for]] sleeping during the day. Some insects even collect drops of water from morning fog. These examples show how living things can [[adapt|adopt|accept|admit]] to extreme conditions." },
  { type: "dropdown", title: "Music and the brain", text: "Learning a musical instrument has a lasting [[effect|affect|reason|cause]] on the brain. Children who practice regularly tend to perform better on tasks that [[involve|invest|consist|insist]] memory and attention. It is not yet [[clear|clean|light|open]] whether music itself is responsible, or whether the habit of daily practice makes the difference. [[Nevertheless|Therefore|Because|Unless]], many schools have decided to protect music lessons when budgets are cut." },
  { type: "dropdown", title: "Cash", text: "The use of cash has [[declined|refused|denied|descended]] in many countries as more people pay with cards and phones. Supporters say that digital payments are faster and make it easier to [[prevent|protect|provide|refuse]] crime. Critics point [[out|up|on|off]] that older people and those without a bank account may be left behind. For this reason, some governments have passed laws that [[require|inquire|acquire|insist]] shops to continue accepting cash." },
  { type: "dropdown", title: "Early maps", text: "The earliest maps were not [[intended|pretended|attended|extended]] to help travelers. Many were made to show who owned the land, or to [[represent|reply|replace|remind]] religious ideas about the world. Only when sea trade expanded did accuracy become a [[priority|prior|privilege|property]]. Sailors needed to know the exact position of coasts and islands, and a small mistake could [[result|cause|lead|bring]] in the loss of a ship." },
  { type: "dropdown", title: "Volunteers", text: "Many organizations rely [[on|at|in|with]] volunteers, yet keeping them is a common problem. Surveys show that people rarely leave because of the amount of work. They leave because they feel that nobody [[notices|informs|advises|looks]] what they do. Simple steps, such as thanking volunteers and explaining how their work makes a [[difference|different|differ|differing]], can have a greater impact [[than|then|as|from]] expensive training programs." },

  {
    type: "chooseMany", title: "Working at night",
    text: `Around one in five workers in industrial countries has a job that includes night shifts. Hospitals, factories and transport systems could not operate without them. However, the human body follows an internal clock that is set mainly by daylight, and working against this clock has a price.

Night workers sleep between one and two hours less than people who work during the day. Daytime sleep is lighter, since it is interrupted by noise, light and family duties. Over several years, the lack of good sleep is linked to a higher risk of heart disease and weight gain. Accidents are also more frequent, especially in the early hours of the morning, when attention is at its lowest.

Some employers have begun to respond. Moving shifts forward, from morning to evening to night, is easier for the body than moving them backward. Bright light in the workplace at the beginning of a shift helps workers to stay alert, and a short sleep during a break has been shown to reduce mistakes. None of these measures removes the problem completely, but together they can make night work safer.`,
    question: "According to the text, which of these statements about night work are true?",
    options: ["Night workers usually sleep less than day workers.", "Accidents happen most often at the beginning of a night shift.", "A short sleep during a break can reduce mistakes.", "Bright light makes it harder to stay awake.", "Shifts that move forward are easier for the body."],
    answers: [0, 2, 4],
    why: "The text says night workers sleep one to two hours less, that a short sleep reduces mistakes, and that moving shifts forward is easier. Accidents are most frequent in the early hours of the morning, and bright light helps workers to stay alert.",
  },
  {
    type: "chooseMany", title: "The history of the pencil",
    text: `In the sixteenth century, a storm in the north of England is said to have pulled up a tree and uncovered a large amount of a dark, soft material. Local farmers used it to mark their sheep. They believed that it was a kind of lead, and for this reason we still speak of the lead in a pencil, although the material was in fact graphite, a form of carbon.

Because the graphite from this area was so pure, it could be cut into sticks and wrapped in string or wood. It was also valuable for making cannon balls, so the mine was guarded and the graphite was sometimes smuggled out at night. Other countries had to find another solution. During a war at the end of the eighteenth century, France could no longer buy English graphite, and an officer named Conté discovered that poor graphite powder could be mixed with clay and baked. By changing the amount of clay, he could make pencils that were harder or softer. This method is still used today.`,
    question: "Which of these statements does the text support?",
    options: ["Pencils contain a small amount of lead.", "English graphite was valuable for military reasons.", "Conté's method was developed because of a shortage.", "Adding clay makes it possible to control how hard a pencil is.", "Pencils are no longer made with clay."],
    answers: [1, 2, 3],
    why: "Graphite was used for cannon balls, France could not buy it during a war, and the amount of clay changes the hardness. Pencils contain graphite, not lead, and the clay method is still used.",
  },

  {
    type: "reorder", title: "Ice cream",
    sentences: ["Long before refrigerators existed, people in hot countries enjoyed frozen desserts.", "To make them, they mixed fruit juice with snow that was carried down from the mountains.", "This was slow and expensive work, so only the rich could afford such a treat.", "That changed in the nineteenth century, when machines made it possible to produce ice cheaply.", "As a result, ice cream soon became a dessert for everyone."],
  },
  {
    type: "reorder", title: "A failed glue",
    sentences: ["In 1968, a scientist named Spencer Silver was trying to create a very strong glue.", "Instead, he produced a weak one that could be removed without leaving a mark.", "For several years, he could not find any use for this strange invention.", "Then a colleague used it to keep paper markers in place in his song book.", "These markers later became the sticky notes that are now found in every office."],
  },

  { type: "dragGaps", title: "Sea salt", text: "Salt was once so [[valuable]] that it was used as a form of payment. Roads were built to [[transport]] it from the coast, and cities on these [[routes]] became rich. Today it is cheap, but it remains [[essential]] for human health.", extra: ["value", "essence", "rooms"] },
  { type: "dragGaps", title: "Owls", text: "Many owls hunt at night and rely mainly on their [[hearing]]. One ear is slightly [[higher]] than the other, which helps them to judge the exact [[position]] of a mouse. Their soft feathers [[reduce]] the sound of their wings.", extra: ["increase", "highly", "possession"] },
  { type: "dragGaps", title: "Online reviews", text: "Most customers read reviews before they [[purchase]] a product. However, not every review is [[honest]]. Some are written by people who were [[paid]] to praise it. Experts [[recommend]] reading several opinions before making a decision.", extra: ["honesty", "recover", "bought"] },
  { type: "dragGaps", title: "Bridges", text: "Engineers must [[consider]] many factors when they design a bridge. Strong winds can [[cause]] it to move, and heavy traffic slowly [[weakens]] the materials. Regular [[inspections]] help to find small problems before they become dangerous.", extra: ["weakness", "considerate", "invitations"] },

  {
    type: "chooseOne", title: "Handwriting",
    text: "Several studies have compared students who write notes by hand with those who type. The typists recorded far more words, but they performed worse when they were asked to explain the ideas. The researchers believe that because handwriting is slow, students have to listen, choose the main points and put them into their own words. This effort is itself a form of learning.",
    question: "Why did students who wrote by hand understand the ideas better?",
    options: ["They wrote down more words than the typists.", "They had more time to review their notes.", "They had to select and rephrase the main points.", "They were better students before the study."],
    answer: 2, why: "The text says that slow writing forces students to choose the main points and use their own words.",
  },
  {
    type: "chooseOne", title: "Street markets",
    text: "City officials often see street markets as a source of noise and traffic. Yet a recent report found that shops near a weekly market earned up to a quarter more on market days. Visitors came for fresh food but stayed for coffee, clothes and conversation. The report suggests that cities should improve parking and cleaning rather than move markets away from the center.",
    question: "What is the main point of the text?",
    options: ["Street markets are too noisy for city centers.", "Markets bring benefits that cities should support.", "Shops lose customers on market days.", "Visitors prefer markets to shops."],
    answer: 1, why: "The report shows that nearby shops earn more, and it advises cities to support markets rather than move them.",
  },
];

const listening = [
  {
    type: "spokenSummary", title: "Food waste",
    audio: "About one third of all the food that we produce is never eaten. In poorer countries, most of the loss happens before the food reaches the market. Farmers may not have cold storage, and roads are often bad, so fruit and vegetables spoil on the way. In richer countries, the problem is at the other end. Supermarkets reject vegetables that have an unusual shape, and families buy more than they need and throw the rest away. This is not only a waste of food. It is also a waste of the water, land and energy that were used to grow it. When food rots, it produces gases that warm the planet. The good news is that there are practical answers. Better storage and roads would help farmers. In cities, several new phone apps connect shops with people who want to buy unsold food at a low price. And at home, simply planning meals for the week can cut waste by a quarter.",
    ideas: [
      { idea: "A third of all food is wasted", words: [["food"], ["third", "wast", "never eaten", "lost", "thrown"]] },
      { idea: "In poorer countries it spoils before the market; in richer ones shops and families throw it away", words: [["storage", "road", "transport", "poor", "developing", "farmer"], ["rich", "famil", "supermarket", "shop", "consumer", "household"]] },
      { idea: "It also wastes resources and harms the climate", words: [["water", "land", "energy", "resource", "gas", "climate", "planet", "environment", "warm"]] },
      { idea: "Solutions: better storage, apps and planning", words: [["app", "plan", "better storage", "storage", "solution", "solve", "improv"]] },
    ],
    sample: "About one third of all food is wasted. In poorer countries, it spoils because of bad storage and roads, whereas in richer countries, supermarkets and families throw it away. This also wastes water, land and energy and produces gases that warm the planet. However, better storage, apps that sell unsold food and careful meal planning can reduce the problem significantly.",
  },
  {
    type: "chooseMany", title: "Urban beekeeping",
    audio: "When people think of beekeeping, they usually imagine the countryside, with green fields and a wooden house. They don't think of an office building in the middle of a busy city. But over the last ten years, the number of bee hives in cities has grown quickly, and the results have surprised many experts. In several studies, bees in cities were healthier than bees on farmland. One reason is food. Large farms often grow a single crop, which flowers for only a few weeks. City parks and gardens, on the other hand, contain hundreds of different plants, so there is something in flower from early spring to late autumn. You can even taste the difference, because city honey often has a richer flavor. Another reason is that fewer chemicals are used in gardens than in fields. However, scientists also have a warning. In some cities there are now so many hives that there aren't enough flowers for all of them. This is a problem for wild bees, which have to compete with honey bees for food. So if you want to help, the advice is simple. Don't buy a hive. Plant flowers instead, and choose ones that bloom at different times of the year.",
    question: "Which of these points does the speaker make?",
    options: ["Bees in cities can be healthier than bees on farms.", "City gardens offer flowers for a longer part of the year.", "More chemicals are used in gardens than in fields.", "Honey bees can take food from wild bees.", "Everyone should buy a bee hive."],
    answers: [0, 1, 3],
    why: "The speaker says city bees were healthier, gardens flower from spring to autumn, and wild bees have to compete for food. Fewer chemicals are used in gardens, and the advice is not to buy a hive.",
  },
  {
    type: "chooseMany", title: "The first day of a course",
    audio: "Good morning, everyone, and welcome to Introduction to Economics. My name is Doctor Harris, and I'll be teaching you this semester. Before we begin, let me explain how the course works. There are two lectures each week, on Monday and Wednesday, and one small group class on Friday. In the lectures, I'll present the main ideas, and in the group class you'll discuss them and solve problems together. The Friday class is not optional. Your teacher will take attendance, and it counts for ten percent of your final mark. There is no final exam this year. Instead, you will write two essays, one in the middle of the semester and one at the end, and give a short presentation with a partner. I'll hand out a list of topics in the third week. You don't need to buy the textbook, because the library has an online copy that everyone can use. But please don't print the whole book, as that is against the rules. If you have questions, the best way to reach me is during my office hours on Tuesday afternoon. I do read my email, but I receive around a hundred messages a day, so a reply may take some time.",
    question: "What does the speaker tell the students?",
    options: ["They must attend the Friday class.", "There is an exam at the end of the course.", "They have to give a presentation with a partner.", "They need to buy the textbook.", "Email is the fastest way to contact the teacher."],
    answers: [0, 2],
    why: "The Friday class is not optional, and there is a presentation with a partner. There is no final exam, the book is online, and office hours are better than email.",
  },

  { type: "typeGaps", title: "Tea", text: "Tea is grown in many parts of the world, but the best quality often comes from high [[mountains]]. The air there is cool, and the plants grow [[slowly]], which gives the leaves a stronger taste. The leaves are still picked by hand, because machines can [[damage]] them. After that, they are dried and sorted before they are sent to [[factories]] around the world. Green tea and black tea come from the same plant. The difference is only in the way the leaves are treated after the harvest." },
  { type: "typeGaps", title: "Time zones", text: "Before the railways, every town kept its own time, based on the [[position]] of the sun. This was not a problem when people [[traveled]] by horse. But trains needed a clear [[schedule]], and different local times caused confusion and even [[accidents]]. In the end, the railway companies introduced a [[standard]] time, and governments later made it law. Today, the world is divided into more than twenty time zones, and most travelers hardly think about it." },

  {
    type: "pickSummary", title: "Walking and thinking",
    audio: "Many famous writers and scientists went for a walk every day, and research suggests that they were right. In one study, people were asked to think of new uses for ordinary objects, such as a button or a tire. Some were sitting, and some were walking. Those who were walking produced about sixty percent more ideas. Interestingly, it made no difference whether they walked outside or on a machine facing an empty wall. So it wasn't the fresh air or the view. It was the movement itself. But there is a limit. When the task had only one correct answer, the walkers did slightly worse. So walk when you need ideas, and sit down when you need to concentrate on a single solution.",
    options: [
      "Walking outside improves creativity because of the fresh air and the view, so people should work outdoors when they need to solve a problem.",
      "Walking helps people to produce more ideas, wherever they walk, but sitting is better for tasks that have a single correct answer.",
      "A study of famous writers and scientists showed that those who walked every day were more successful than those who did not.",
      "People who walk regularly perform better on all kinds of thinking tasks than people who spend most of the day sitting.",
    ],
    answer: 1, why: "The place made no difference, and walkers did slightly worse on tasks with one correct answer.",
  },
  {
    type: "pickSummary", title: "Old buildings",
    audio: "When an old office building is empty, the usual decision is to knock it down and build a new one. New buildings use less energy for heating and lighting, so this may look like the green choice. But this ignores the energy that is needed to produce the steel and concrete, and to carry them to the site. If we include that, a new building may need between twenty and fifty years before it has saved as much energy as its construction used. In many cases it makes more sense to keep the structure and improve it, for example with better windows and insulation. Of course, this isn't always possible. Some buildings are unsafe. But renovation should be the first option that we consider, not the last.",
    options: [
      "New buildings should replace old ones as soon as possible, because they use less energy for heating and lighting.",
      "Old buildings are usually unsafe, so renovation is possible only in a small number of cases.",
      "Building a new office uses so much energy that it is often better to renovate an old one, if it is safe.",
      "Steel and concrete should be replaced with other materials, because they are expensive to transport.",
    ],
    answer: 2, why: "The speaker says that construction uses so much energy that renovation should be the first option, unless a building is unsafe.",
  },

  {
    type: "chooseOne", title: "A change of plan",
    audio: "I know that many of you were looking forward to the field trip to the coast next Thursday. I'm afraid we have to change the plan. It isn't the weather this time. The bus company has just told us that two of its drivers are ill. We thought about going by train, but the station is too far from the beach where we want to collect samples. So we'll go a week later instead, and everything else stays the same. Please tell me by Monday if you can't come on the new date.",
    question: "Why has the field trip been moved?",
    options: ["The weather will be bad.", "There are not enough bus drivers.", "The train station is closed.", "Too few students can come."],
    answer: 1, why: "The speaker says that two of the bus company's drivers are ill.",
  },
  {
    type: "chooseOne", title: "Advice about sources",
    audio: "I've now read the first drafts of your essays, and overall I'm pleased. Your arguments are clear, and the structure is much better than last time. What I'd like you to work on is your sources. Many of you used only websites, and some of these were not very reliable. For the final version, I expect at least three articles from academic journals. You can find them through the library page, and the staff there are happy to help you search.",
    question: "What does the speaker want the students to improve?",
    options: ["The structure of their essays", "The clarity of their arguments", "The quality of their sources", "The length of their drafts"],
    answer: 2, why: "The speaker is pleased with the arguments and structure, but asks for more reliable, academic sources.",
  },

  {
    type: "missingWord", title: "Learning from mistakes",
    audio: "In many schools, a mistake is something to be ashamed of. Students lose marks, and so they learn to stay silent when they are not sure. But studies show that we remember information better when we first guess wrongly and are then corrected. So a good teacher should not try to prevent every error. Instead, students should feel free to",
    options: ["stay silent", "make mistakes", "leave the class", "copy the answer"],
    answer: 1, why: "The speaker argues that errors help learning, so students should feel free to make mistakes.",
  },

  { type: "wrongWords", title: "Penguins", text: "Penguins cannot fly, but they are excellent [[runners|swimmers]]. Their wings work like paddles and push them through the water at great speed. On land, they often slide on their stomachs to save energy. During the coldest [[weeks|months]] of the year, the birds stand close together in large [[families|groups]] and take turns on the outside, where the wind is strongest. In this way, every bird stays [[dry|warm]]." },
  { type: "wrongWords", title: "The marathon", text: "The marathon is named after a [[village|town]] in Greece. According to an old story, a soldier ran from there to Athens to report a victory in battle. When the modern Olympic Games began, the organizers wanted a [[popular|famous]] event that would remind people of ancient history. The distance was not [[measured|fixed]] until several years later, and today more than a thousand marathons are held every [[summer|year]]." },

  { type: "dictation", text: "The library is open until midnight during the examination period." },
  { type: "dictation", text: "Students should compare different sources before reaching a conclusion." },
  { type: "dictation", text: "Climate change has a direct effect on the production of food." },
];

export default {
  id: "test-1",
  title: "Mock test 1",
  parts: [
    { id: "speaking", name: "Speaking and writing", time: "about 76 to 84 minutes", items: speaking },
    { id: "reading", name: "Reading", time: "27 minutes", clock: 27 * 60, items: reading },
    { id: "listening", name: "Listening", time: "about 35 minutes", clock: 25 * 60, items: listening },
  ],
};
