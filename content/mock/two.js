// Mock test 2. All questions are original. See one.js for how questions are written.

const speaking = [
  { type: "intro", text: "Please introduce yourself. For example, you could talk about your family, the place where you live, and what you would like to study or do in the future." },

  { type: "read", text: "Wind has been used as a source of power for thousands of years. Ancient sailors crossed the sea with it, and farmers used it to grind grain. Modern wind turbines follow the same principle, but they turn the movement of the air into electricity for whole cities." },
  { type: "read", text: "Most of the ocean floor has never been seen by human eyes. The water is dark, cold and extremely heavy, which makes exploration difficult and expensive. Scientists now send robots to these depths, and nearly every journey brings back a species that nobody has described before." },
  { type: "read", text: "Languages change all the time, although we rarely notice it. New words appear when we need to talk about new things, and old words slowly disappear. Older people often complain about the way the young speak, just as their own grandparents once did." },
  { type: "read", text: "The first chocolate was not sweet at all. In ancient Mexico, people mixed crushed cocoa beans with water and spices to make a bitter drink. Sugar was added only after the beans reached Europe, and solid chocolate bars did not appear until much later." },
  { type: "read", text: "Regular exercise does not have to mean hours in a gym. Walking to work, climbing stairs or dancing at home can all improve your health. What matters most is that you enjoy the activity, because you are then far more likely to continue." },
  { type: "read", text: "Ants can carry objects many times heavier than their own bodies. They also work together in a remarkably organized way, although no single ant gives orders. By following simple signals from their neighbors, thousands of them can build bridges, find food and defend their nest." },

  { type: "repeat", text: "The lecture will begin ten minutes later than usual." },
  { type: "repeat", text: "You should discuss your topic with your teacher first." },
  { type: "repeat", text: "The new sports center is open to all members of staff." },
  { type: "repeat", text: "Many species are disappearing because forests are being cut down." },
  { type: "repeat", text: "Please switch off your phones before the performance begins." },
  { type: "repeat", text: "The book is available in both printed and digital form." },
  { type: "repeat", text: "Our understanding of the brain has improved greatly." },
  { type: "repeat", text: "The train to the airport leaves from the second platform." },
  { type: "repeat", text: "Students who miss the test must speak to the course leader." },
  { type: "repeat", text: "The price of food has risen faster than most people expected." },

  {
    type: "image",
    chart: { kind: "lines", title: "Tourists in two towns, 2021 to 2026", unit: "Visitors (thousands)", labels: ["2021", "2022", "2023", "2024", "2025", "2026"], series: [{ name: "Hill town", values: [10, 18, 30, 42, 55, 70] }, { name: "Beach town", values: [60, 62, 58, 61, 59, 60] }] },
    ideas: [
      { idea: "The topic: tourists in two towns", words: [["tourist", "visitor"], ["town", "hill", "beach"]] },
      { idea: "The hill town grew, from 10 to 70 thousand", words: [["hill"], ["increas", "grew", "rose", "growth", "70", "seventy"]] },
      { idea: "The beach town stayed almost the same, about 60 thousand", words: [["beach"], ["same", "stable", "steady", "constant", "change", "60"]] },
      { idea: "The hill town passed the beach town between 2025 and 2026", words: [["2026", "2025", "overtook", "passed", "more than the beach", "higher"]] },
      { idea: "A conclusion", words: [["conclusion", "overall", "to sum up", "in summary", "therefore"]] },
    ],
    sample: "The line graph shows the number of tourists in two towns from 2021 to 2026. The hill town had only 10 thousand visitors at the beginning, but the number increased every year and reached 70 thousand. In contrast, the beach town stayed almost the same, at about 60 thousand. The hill town overtook it after 2025. Overall, the hill town has become a much more popular destination.",
  },
  {
    type: "image",
    chart: { kind: "columns", title: "Books read per year, by country", unit: "Average number of books", labels: ["Country A", "Country B", "Country C", "Country D"], values: [12, 7, 16, 4] },
    ideas: [
      { idea: "The topic: books read per year in four countries", words: [["book", "read"], ["countr"]] },
      { idea: "The highest: Country C, 16 books", words: [["country c", "16", "sixteen"], ["most", "highest", "16", "sixteen"]] },
      { idea: "The lowest: Country D, 4 books", words: [["country d", "4", "four"], ["least", "lowest", "fewest", "only"]] },
      { idea: "A comparison, such as four times as many", words: [["times", "twice", "half", "more than", "compared", "followed by", "second"]] },
      { idea: "A conclusion", words: [["conclusion", "overall", "to sum up", "in summary", "therefore"]] },
    ],
    sample: "The column chart shows the average number of books that people read per year in four countries. People in Country C read the most, with 16 books. Country A is second with 12, followed by Country B with 7. The lowest number is in Country D, where people read only 4 books, which is only a quarter of the number in Country C. Overall, there are large differences in reading habits between these countries.",
  },
  {
    type: "image",
    chart: { kind: "steps", title: "How tea gets from the plant to the cup", labels: ["Pick the leaves", "Dry the leaves in the air", "Roll and heat them", "Pack the tea in boxes", "Transport it to shops"] },
    ideas: [
      { idea: "The topic: how tea is produced", words: [["tea"], ["produc", "made", "process", "from the plant", "steps"]] },
      { idea: "First, the leaves are picked", words: [["pick"]] },
      { idea: "They are dried, rolled and heated", words: [["dr"], ["roll", "heat"]] },
      { idea: "The tea is packed in boxes", words: [["pack", "box"]] },
      { idea: "Finally, it is transported to shops", words: [["transport", "shop", "deliver"], ["final", "last", "end"]] },
    ],
    sample: "The diagram shows the process of producing tea in five steps. First, the leaves are picked. After that, they are dried in the air. In the third step, the leaves are rolled and heated. Then the tea is packed in boxes. Finally, it is transported to shops, where people can buy it. Overall, it is a simple process that begins on a farm and ends in the cup.",
  },
  {
    type: "image",
    chart: { kind: "pie", title: "What students spend their money on", labels: ["Rent", "Food", "Transport", "Entertainment"], values: [50, 25, 15, 10] },
    ideas: [
      { idea: "The topic: what students spend their money on", words: [["student"], ["spend", "money", "cost"]] },
      { idea: "The largest part: rent, 50 percent", words: [["rent"], ["half", "50", "fifty", "largest", "most"]] },
      { idea: "Food, 25 percent", words: [["food"], ["25", "twenty", "quarter", "second"]] },
      { idea: "The smallest part: entertainment, 10 percent", words: [["entertainment"], ["10", "ten", "smallest", "least", "only"]] },
      { idea: "A conclusion", words: [["conclusion", "overall", "to sum up", "in summary", "therefore"]] },
    ],
    sample: "The pie chart shows what students spend their money on. The largest part is rent, which takes half of the total. Food is second with 25 percent, and transport follows with 15 percent. The smallest part is entertainment, with only 10 percent. Overall, students spend three quarters of their money on rent and food, so very little is left for other things.",
  },
  {
    type: "image",
    chart: { kind: "table", title: "Weather in two cities", columns: ["Month", "City A (°C)", "City B (°C)", "Rain in City A (mm)", "Rain in City B (mm)"], rows: [["January", 2, 24, 50, 10], ["April", 11, 28, 45, 60], ["July", 23, 30, 40, 310], ["October", 12, 27, 65, 90]] },
    ideas: [
      { idea: "The topic: temperature and rain in two cities", words: [["temperature", "weather", "warm"], ["rain"], ["cit"]] },
      { idea: "City A changes from 2 to 23 degrees", words: [["2", "two", "cold"], ["23", "twenty", "change", "warmest", "summer", "july"]] },
      { idea: "City B is warm all year", words: [["city b"], ["warm", "hot", "all year", "always", "24", "30"]] },
      { idea: "Most rain: City B in July, 310 millimeters", words: [["july", "310", "three hundred"], ["rain"]] },
      { idea: "A conclusion", words: [["conclusion", "overall", "to sum up", "in summary", "therefore"]] },
    ],
    sample: "The table compares the temperature and the rain in two cities. City A is cold in January, with 2 degrees, and reaches 23 degrees in July, while its rain changes very little. In contrast, City B is warm all year, between 24 and 30 degrees. However, it is very wet in July, with 310 millimeters of rain. Overall, City A has clear seasons, whereas City B has a dry and a rainy period.",
  },

  {
    type: "lecture", topic: "Coral reefs",
    audio: "Coral reefs cover less than one percent of the ocean floor, and yet about a quarter of all sea animals depend on them. That is why they are often called the forests of the sea. Many people believe that coral is a plant or a kind of stone. In fact, it is made by tiny animals, which build hard homes around their soft bodies. Inside them live even smaller plants, which give the coral its color and most of its food. Now, here is the problem. When the water becomes too warm, the coral loses these plants. It turns white, and if the water stays warm for several weeks, it dies. This matters to us as well. Reefs protect the coast from storms, and millions of people earn their living from fishing and tourism around them. Some scientists are now growing stronger types of coral in tanks and planting them back in the sea. This helps in small areas, but they all agree on one point. Without cooler oceans, it will not be enough.",
    ideas: [
      { idea: "Reefs are small, but many sea animals depend on them", words: [["reef", "coral"], ["quarter", "depend", "animal", "forest"]] },
      { idea: "Coral is made by tiny animals, with plants inside", words: [["tiny", "small", "animal"], ["plant"]] },
      { idea: "Warm water makes coral white and kills it", words: [["warm", "temperature", "heat"], ["white", "die", "kill", "lose"]] },
      { idea: "Reefs protect coasts and give people work", words: [["protect", "storm", "coast", "fish", "tourism", "living"]] },
      { idea: "Scientists plant new coral, but oceans must be cooler", words: [["scientist", "grow", "planting"], ["cool", "enough", "stronger"]] },
    ],
    sample: "The lecture was about coral reefs. Although they are small, a quarter of all sea animals depend on them. Coral is made by tiny animals, and plants inside them give it color and food. When the water becomes too warm, the coral turns white and dies. This is a problem for people too, because reefs protect the coast. Scientists are planting stronger coral, but without cooler oceans, it will not be enough.",
  },
  {
    type: "lecture", topic: "First impressions",
    audio: "How long does it take to form an opinion about a stranger? You may think that it takes a few minutes, but experiments show that it takes less than a second. In one study, people looked at a photo of a face for a tenth of a second, and then said whether the person seemed honest. Others had as much time as they wanted. The answers were almost the same. So our first impressions are fast, but are they correct? Unfortunately, they often aren't. We judge people by things like their clothes, their voice, or whether they look like somebody we know. And once we have made up our mind, we notice only the facts that support our opinion. This can be unfair, for example in job interviews. For this reason, many companies now ask every person the same questions in the same order, and they give marks for each answer. This slows the decision down, and the results are fairer. The lesson for the rest of us is simple. Give people a second chance before you decide.",
    ideas: [
      { idea: "First impressions are formed in less than a second", words: [["impression", "opinion", "judge"], ["second", "quick", "fast"]] },
      { idea: "They are often wrong", words: [["wrong", "not correct", "incorrect", "often aren't", "not always", "mistake"]] },
      { idea: "We judge by clothes, voice or similar faces", words: [["clothes", "voice", "look"]] },
      { idea: "Companies ask everyone the same questions to be fair", words: [["compan", "interview"], ["same question", "fair", "same"]] },
      { idea: "Give people a second chance", words: [["second chance", "slow", "before"]] },
    ],
    sample: "The lecture was about first impressions. The speaker explained that we form an opinion about a stranger in less than a second. However, these opinions are often wrong, because we judge people by their clothes or their voice, and then notice only the facts that support our view. This is unfair in job interviews, so many companies now ask everyone the same questions. The speaker recommended giving people a second chance.",
  },

  { type: "short", text: "What do you call a person who writes books?", answers: ["author", "an author", "writer", "a writer", "novelist"] },
  { type: "short", text: "Which part of the body do we use to hear?", answers: ["ears", "ear", "the ears", "the ear"] },
  { type: "short", text: "What is the opposite of ancient?", answers: ["modern", "new", "recent", "contemporary"] },
  { type: "short", text: "What do we call a row of people who are waiting to buy a ticket?", answers: ["line", "queue", "a queue", "q"] },
  { type: "short", text: "How many months are there in half a year?", answers: ["six", "6", "six months"] },

  {
    type: "discussion", topic: "Phones in the classroom",
    lines: [
      [0, "Our college is thinking about a complete ban on phones in class. Personally, I would support it. I look at mine every few minutes, and then I lose the topic."],
      [1, "I understand that, but I use my phone to translate words and to take photos of the board. Without it, I would have much more trouble in science classes."],
      [2, "I'm a teacher's assistant, so I see it from the other side. Even when only a few students use their phones, the people around them can't concentrate."],
      [0, "Exactly. And I've read that students remember less when a phone is on the table, even if it's switched off."],
      [1, "That's interesting, but a ban feels too strict. We're adults, and some people need to be reachable, for example if they have small children."],
      [2, "That's true. Perhaps there is something in between. Phones could stay in the bag, and the teacher could allow them for certain tasks."],
      [1, "I could accept that. I could look up words during the exercises, and not during the explanation."],
      [0, "Fine, that would work for me too. But the rule should be the same in every class, because otherwise nobody will follow it."],
      [2, "Good point. Let's suggest that to the college. Phones in the bag, unless the teacher says otherwise."],
    ],
    ideas: [
      { idea: "The topic: a ban on phones in class", words: [["phone"], ["ban", "class"]] },
      { idea: "For a ban: phones disturb students", words: [["concentrat", "distract", "disturb", "remember less", "lose"]] },
      { idea: "Against a ban: phones help with translation and photos", words: [["translat", "photo", "useful", "word"]] },
      { idea: "Some people need to be reachable", words: [["children", "reach", "strict", "adult", "emergenc"]] },
      { idea: "A solution: phones in the bag, unless the teacher allows them", words: [["bag"], ["teacher", "allow"]] },
      { idea: "The rule should be the same in every class", words: [["same"]] },
    ],
    sample: "Three people discussed whether phones should be banned in class. The first speaker supported a ban, because phones make it hard to concentrate. The second speaker disagreed and said that phones are useful for translating words and taking photos. This speaker also found a ban too strict, since some people have small children. The third speaker, who is a teacher's assistant, suggested a solution in between. Phones could stay in the bag, unless the teacher allows them for a task. In the end, everyone agreed, and they said that the rule should be the same in every class.",
  },
  {
    type: "discussion", topic: "Planning a charity event",
    lines: [
      [0, "We have six weeks to raise money for the children's hospital. Last year we sold cakes, and we earned about two hundred dollars. I think we can do better."],
      [1, "What about a concert? Several students play in bands, and they would perform for free. We could sell tickets for five dollars."],
      [2, "A concert would be fun, but we would need to rent a hall and pay for the sound system. If few people come, we could lose money."],
      [0, "That's what worries me too. What about a charity run? People pay to take part, and their friends promise money for every kilometer."],
      [2, "My old school did that, and it earned over two thousand dollars. The park was free, and we needed only a few volunteers and some water."],
      [1, "Hmm, that does sound safer. But not everybody likes running."],
      [2, "They don't have to run. At my school, a lot of people simply walked, and some brought their dogs."],
      [1, "All right, I'm convinced. And maybe one of the bands could play at the finish line. Then we'd have music as well."],
      [0, "Perfect. I'll ask the city about the park tomorrow. Can you two make a poster and find volunteers?"],
      [1, "Sure. Let's meet again on Friday and see how far we are."],
    ],
    ideas: [
      { idea: "The topic: raising money for a hospital", words: [["money", "charity", "raise"], ["hospital", "charity", "event"]] },
      { idea: "First idea: a concert with student bands", words: [["concert"]] },
      { idea: "The problem: a hall and sound system cost money", words: [["hall", "sound", "cost", "expensive", "lose money", "rent"]] },
      { idea: "Second idea: a charity run or walk in the park", words: [["run", "walk"]] },
      { idea: "It was successful at another school and is cheap", words: [["school", "two thousand", "2000", "free", "cheap"]] },
      { idea: "They agree on the run, with a band at the finish", words: [["agree", "decid", "chose", "in the end"], ["band", "music", "run"]] },
    ],
    sample: "Three students discussed how to raise money for a children's hospital. The second speaker suggested a concert with student bands. However, the others were worried, because they would have to rent a hall and could lose money. The first speaker then proposed a charity run. The third speaker supported this idea, since it earned over two thousand dollars at another school and the park was free. People who do not like running can walk. In the end, they agreed on the run, and one of the bands will play at the finish line. They will meet again on Friday.",
  },

  {
    type: "situation",
    text: "Your neighbor, Mr. Lopez, has been playing loud music late at night this week. You have an important exam on Friday and need to sleep. You meet Mr. Lopez in front of the building. Explain the problem politely and ask for a solution.",
    ideas: [
      { idea: "Speak to the neighbor politely", words: [["lopez", "excuse me", "hello", "good morning", "good evening"]] },
      { idea: "Explain the problem: loud music at night", words: [["music", "noise", "loud"], ["night", "late", "evening"]] },
      { idea: "Give the reason: an exam on Friday", words: [["exam", "test"], ["friday", "sleep"]] },
      { idea: "Ask for a solution", words: [["could you", "would you", "would it be possible", "can you"]] },
      { idea: "Thank the neighbor", words: [["thank", "appreciate", "grateful"]] },
    ],
    sample: "Hello, Mr. Lopez, how are you? I wanted to ask you a small favor. This week I've heard your music quite late at night, and my bedroom is right next to your living room. I have an important exam on Friday, so I really need to sleep well. Could you turn the music down after ten o'clock, at least until Friday? After the exam, it will be much less of a problem. Thank you so much for your understanding.",
  },
  {
    type: "situation",
    text: "You have a job interview at a company at ten o'clock. Your train has stopped because of a technical problem, and you will be about forty minutes late. Call the manager, Ms. Khan, explain the situation, and ask what you should do.",
    ideas: [
      { idea: "Say who you are and greet Ms. Khan", words: [["khan", "good morning", "hello"], ["my name", "interview", "calling", "this is"]] },
      { idea: "Say sorry", words: [["sorry", "apolog"]] },
      { idea: "Explain: the train has stopped", words: [["train"], ["stop", "problem", "late", "delay"]] },
      { idea: "Say how late you will be", words: [["forty", "40", "minutes"]] },
      { idea: "Ask what to do, or suggest a new time", words: [["would it be possible", "could we", "could i", "should i", "another time", "later"]] },
    ],
    sample: "Good morning, Ms. Khan. I'm calling about my interview with you at ten o'clock today. I'm very sorry, but my train has stopped because of a technical problem, and I'll be about forty minutes late. I'm still very interested in the position. Would it be possible to meet at a quarter to eleven instead? If that doesn't suit you, I can come later today or on any other day this week. I apologize again, and thank you for your patience.",
  },

  {
    type: "summary", id: "t2-seawater", title: "Drinking water from the sea",
    text: `About two billion people live in countries where fresh water is scarce, although many of these countries lie beside the sea. It is therefore not surprising that governments are investing in plants that remove salt from seawater. More than fifteen thousand of them are already in operation, and in some desert states they supply almost all of the water that people drink.

The technology has clear advantages. It does not depend on rain, and the price has fallen by more than half since the nineteen nineties. However, it still requires a great deal of electricity, which is often produced from oil or gas. In addition, the plants pump very salty water back into the sea, where it sinks to the bottom and can harm fish and other living things.

Engineers are working on both problems. New plants in Australia and the Middle East run partly on solar energy, and researchers are trying to recover useful minerals from the salty waste. Most experts nevertheless agree that removing salt should be the last step and not the first. Repairing old pipes, which lose up to a third of their water in many cities, is usually cheaper and does no damage to the environment.`,
    ideas: [
      { idea: "Removing salt from seawater supplies dry countries with drinking water", words: [["salt", "sea"], ["water", "seawater"], ["dry", "scarce", "countr", "supply", "supplie", "provid", "drink"]] },
      { idea: "It uses a lot of energy and harms sea life", words: [["energy", "electric"], ["harm", "damage", "pollut", "sea life", "environment"]] },
      { idea: "Saving water, such as repairing pipes, should come first", words: [["repair", "pipe", "saving", "save", "cheaper"]] },
    ],
    sample: "Although removing salt from seawater provides a reliable supply for dry countries, it needs a lot of energy and can harm sea life, so experts recommend cheaper measures first, such as repairing old pipes.",
  },
  {
    type: "summary", id: "t2-offices", title: "Offices without walls",
    text: `In the nineteen sixties, designers began to remove the walls between offices. They believed that people who could see one another would talk more, share ideas and solve problems faster. Companies also liked the plan for a simpler reason: more desks fit into an open room, and so it costs less. Today, the majority of office workers in many countries sit in such spaces.

Recent studies, however, have questioned these benefits. When two large companies moved from separate rooms to an open floor, researchers measured how often employees spoke to each other. Instead of increasing, conversations in person fell by about seventy percent, and the number of emails went up. People wore headphones and avoided eye contact in order to protect what was left of their privacy.

Noise is the most common complaint. Workers who are interrupted need many minutes to return to a difficult task, and they also report more stress and more days of illness. Some firms have responded by offering a mixture of spaces, with quiet rooms for concentrated work and shared tables for projects. Early results suggest that staff are happier when they can choose where to sit.`,
    ideas: [
      { idea: "Open offices were meant to improve cooperation and save money", words: [["open", "wall"], ["office"], ["communicat", "talk", "cooperat", "ideas", "cheap", "cost", "money"]] },
      { idea: "Studies show less conversation, more noise and stress", words: [["less", "fewer", "reduc", "fell", "noise", "stress", "distract"]] },
      { idea: "A choice of quiet and shared spaces works better", words: [["choice", "choose", "mixture", "quiet", "different spaces", "variety"]] },
    ],
    sample: "Open offices were designed to save money and help employees share ideas, but research shows that they reduce conversation and increase noise and stress, which is why some firms now let staff choose between quiet and shared spaces.",
  },
  {
    type: "essay", id: "t2-university", title: "The purpose of university",
    prompt: "Some people think that universities should teach only the skills that students need for their future jobs. Others believe that knowledge is valuable for its own sake. Discuss both views and give your own opinion, with reasons and examples.",
    topic: [["universit", "college", "higher education"], ["skill", "practical", "training"], ["job", "career", "work", "employ", "profession"], ["knowledge", "learn", "understand"], ["student", "graduate", "course", "subject"]],
    plan: ["Introduction: both views; I believe universities should offer both", "Jobs: education is expensive, companies need skills, medicine and engineering", "Knowledge: jobs change, thinking skills last, discoveries", "Conclusion: practical courses with room for other subjects"],
    sample: `The purpose of higher education is widely discussed. While some people argue that universities should prepare students only for their careers, others see knowledge as a goal in itself. In my opinion, a good university must offer both.

On the one hand, there are strong reasons for practical courses. Studying is expensive, and many families borrow money to pay for it, so graduates need to find employment quickly. Companies also complain that new staff cannot write a clear report or work in a team. Subjects such as nursing and engineering show that training for a profession can be useful for the whole of society.

On the other hand, the world of work changes fast. A computer program that is popular today may be forgotten in ten years. However, people who have learned to think critically and to ask good questions can adapt to any situation. Moreover, many important inventions began with simple curiosity. For example, early research on light had no practical purpose, yet it later made lasers and fast internet connections possible. If universities had ignored such topics, we would all have lost something.

To conclude, I believe that job skills and general knowledge support each other. Universities should therefore include practical projects in every degree, but they should also give students the freedom to explore history, art or science for pure interest.`,
  },
];

const reading = [
  { type: "dropdown", title: "Cycling", text: "Cycling to work has become more popular in many cities. It [[saves|spares|rescues|keeps]] money and keeps people fit, and it does not [[pollute|waste|infect|spend]] the air. However, many people are still [[afraid|fear|frightening|scare]] of riding in heavy traffic. Experts believe that separate paths are the best way to [[encourage|courage|insist|demand]] them to try." },
  { type: "dropdown", title: "Advertising", text: "Advertisers know that people remember stories better than facts. For this [[reason|cause|result|excuse]], many advertisements say very little about the product itself. [[Instead|Unless|Although|Because]], they tell a short story that creates a strong feeling. Viewers then connect this feeling [[with|for|at|of]] the name of the company. The method is so [[effective|affected|effect|effectively]] that it is now used in politics as well." },
  { type: "dropdown", title: "The history of glass", text: "People have been making glass [[for|since|during|from]] more than four thousand years. At first it was so expensive that only kings could [[afford|effort|spend|cost]] it. The price fell when workers in the Middle East [[discovered|recovered|invented|explored]] that hot glass could be blown into shape. This technique [[made|let|allowed|did]] it possible to produce bottles quickly, and glass became part of daily life." },
  { type: "dropdown", title: "Teamwork", text: "A team of talented people does not always [[perform|reform|inform|conform]] well. Research at a large technology company found that the most successful teams had one thing [[in|at|on|by]] common. Their members felt safe enough to [[admit|emit|agree|apologize]] mistakes and ask questions. The leader has a great [[influence|influential|affect|influenced]] on this, because people copy the way that he or she reacts to bad news." },
  { type: "dropdown", title: "Rivers", text: "Rivers have always attracted people, because they provide water, food and a way to travel. Most large cities were [[founded|funded|invented|composed]] beside one. Living near a river also [[involves|consists|evolves|insists]] risks, however. After heavy rain, the water can rise [[rapidly|rapid|hurry|fastly]] and flood entire districts. Modern cities therefore leave open land along the banks, [[which|what|who|where]] can hold the extra water." },

  {
    type: "chooseMany", title: "Seeds for the future",
    text: `On a cold island far north of Norway, a long tunnel leads deep into a mountain. Behind its steel doors lie more than a million packets of seeds from almost every country in the world. The store was opened in 2008, and its purpose is simple. If a country loses its own seeds because of war, floods or an accident, it can ask for a copy.

The location was chosen with care. The ground is permanently frozen, so the seeds would stay cold for a long time even if the electricity failed. The rock is stable, and the entrance is high enough to remain dry if the level of the sea rises.

The store does not own the seeds. Each packet belongs to the country or organization that sent it, and nobody else may open it. The first request came in 2015, when scientists from Syria could no longer reach their own collection because of the war. They received their seeds, grew new plants in other countries, and later sent fresh seeds back to the island.

Critics say that a store in the ice cannot replace farmers who grow many different crops in their fields, since plants there continue to adapt to new conditions. The managers of the store agree. They see it as insurance, not as a solution.`,
    question: "Which of these statements about the seed store are true according to the text?",
    options: ["Any scientist may open the packets for research.", "The frozen ground would protect the seeds if the power failed.", "The store bought its seeds from many countries.", "Seeds have already been returned to the scientists who sent them.", "The managers think that the store makes farmers unnecessary."],
    answers: [1, 3],
    why: "The ground is permanently frozen, and the scientists from Syria received their seeds in 2015. Packets still belong to the sender, and only the sender may open them. The managers call the store insurance, not a solution.",
  },
  {
    type: "chooseMany", title: "Why we get bored",
    text: `Boredom has a bad reputation. Parents try to prevent it, and adults reach for their phones at the first sign of it. Yet psychologists have begun to ask whether this unpleasant feeling has a purpose.

One answer is that boredom works like hunger. Hunger tells us to look for food, and boredom tells us that what we are doing has no meaning for us and that it is time to look for something else. Without it, we might continue with useless activities for hours.

It may also help us to be creative. In one experiment, a group of volunteers had to copy numbers from a telephone book for fifteen minutes. Afterwards, they were asked to find as many uses as possible for two plastic cups. They had more ideas than a second group, which had started without the boring task. The researchers believe that the mind begins to wander when it has nothing to do, and that it makes unusual connections on the way.

Not all boredom is useful, however. People who feel bored most of the time are more likely to eat badly, to drive dangerously and to suffer from depression. What matters is how we react. Those who fill every empty minute with a screen remove the feeling for a moment, but they also lose the message that it carries.`,
    question: "Which points does the writer make about boredom?",
    options: ["It can show us that we need to do something more meaningful.", "A boring task can be followed by more creative ideas.", "People who are often bored are usually more creative at work.", "Using a phone is the best way to learn from boredom.", "Being bored most of the time is linked to health problems."],
    answers: [0, 1, 4],
    why: "The text compares boredom to hunger, describes the experiment with plastic cups, and links constant boredom to bad eating and depression. It says that screens remove the feeling but also its message.",
  },

  {
    type: "reorder", title: "The first traffic light",
    sentences: ["In 1868, a railway engineer built a signal to control the horses and carriages near the British parliament.", "It used red and green gas lamps, which a police officer had to turn by hand.", "Only a few weeks later, one of these lamps exploded and injured the officer.", "Because of this accident, the idea was forgotten for more than forty years.", "It returned in America, this time with electric lights, when cars began to fill the streets."],
  },
  {
    type: "reorder", title: "Learning from birds",
    sentences: ["Some of the fast trains in Japan once had an unexpected problem.", "Whenever they left a tunnel, they made a noise as loud as thunder.", "One of the engineers, who loved watching birds, thought of the kingfisher, which enters the water almost without a sound.", "He therefore gave the front of the train the shape of this bird's beak.", "The new trains were not only quieter but also used less electricity."],
  },

  { type: "dragGaps", title: "Lighthouses", text: "For centuries, lighthouses [[warned]] sailors of dangerous rocks. Keepers lived in them and had to keep the light [[burning]] through the night. It was a lonely job, often far from the nearest [[village]]. Today, almost all of them work [[automatically]], and some have become hotels.", extra: ["automatic", "warning", "villages"] },
  { type: "dragGaps", title: "Spices", text: "Spices were once among the most [[expensive]] goods in the world. European traders paid high prices for them because they [[improved]] the taste of simple food. The [[search]] for a shorter route to Asia led to many long sea [[voyages]].", extra: ["expense", "improvement", "travelers"] },
  { type: "dragGaps", title: "Public speaking", text: "Many people are nervous when they speak in [[public]]. Good preparation is the best way to gain [[confidence]]. Practice your talk aloud several times, and ask a friend to [[listen]]. On the day, speak [[slowly]] and look at your audience.", extra: ["confident", "hear", "slowness"] },
  { type: "dragGaps", title: "Snow", text: "Fresh snow is mostly air, which makes it an excellent [[protection]] against the cold. Small animals dig [[tunnels]] under it, where the temperature stays close to zero. Farmers also [[welcome]] snow, because it covers young plants and [[supplies]] water in spring.", extra: ["protective", "refuse", "supplier"] },

  {
    type: "chooseOne", title: "Later school hours",
    text: "When several schools in the United States moved the first lesson from half past seven to half past eight, teachers expected students simply to go to bed later. This did not happen. Teenagers slept longer, came to class more regularly and had fewer car accidents on the way. Biology explains why: during these years, the body does not feel tired until late in the evening.",
    question: "What does the text say about teenagers?",
    options: ["They went to bed later when school began later.", "Their bodies naturally become tired later in the evening.", "They had more accidents because they were in a hurry.", "They needed fewer hours of sleep than teachers believed."],
    answer: 1, why: "The last sentence explains that teenagers do not feel tired until late in the evening. They did not go to bed later, and they had fewer accidents.",
  },
  {
    type: "chooseOne", title: "Repairing things",
    text: "In hundreds of towns, volunteers now meet once a month to repair broken lamps, clothes and bicycles for free. The organizers want to reduce waste, but visitors mention another benefit just as often. While they wait, they drink coffee, talk to neighbors whom they had never met, and learn how their own things work. Many come back even when they have nothing to repair.",
    question: "What does the last sentence of the text suggest?",
    options: ["The repairs are not very good.", "People have too many broken things.", "Visitors enjoy meeting other people there.", "The volunteers need more help."],
    answer: 2, why: "People return without anything to repair, so they come for the company and the conversation that the text describes.",
  },
];

const listening = [
  {
    type: "spokenSummary", title: "Medicine from plants",
    audio: "When we talk about medicine, we usually think of modern laboratories. But around a quarter of the medicines that we use today were first found in plants, and in many cases local people had used those plants for hundreds of years. The best known example is a tree in South America. Its bark was used against fever long before scientists turned it into a treatment for malaria. Today, this kind of knowledge is in danger for two reasons. First, forests are being cut down, so some plants disappear before anybody has studied them. Second, the knowledge itself is being lost. It was never written down, and young people move to the cities and do not learn it from their grandparents. Several universities have now started projects to record what older people know about plants. It's important, though, that this is done in a fair way. If a company earns money from such knowledge, the community that shared it should receive a part of the profit.",
    ideas: [
      { idea: "Many modern medicines come from plants that local people used", words: [["medicine", "drug"], ["plant"]] },
      { idea: "Plants disappear because forests are cut down", words: [["forest", "disappear"]] },
      { idea: "The knowledge is lost, because it is not written down or passed on", words: [["knowledge"], ["lost", "losing", "written", "young", "danger", "disappear"]] },
      { idea: "Universities record it, and communities should share the profit", words: [["universit", "record"], ["profit", "fair", "communit", "money"]] },
    ],
    sample: "About a quarter of modern medicines come from plants that local people have used for centuries. However, this knowledge is in danger, because forests are being cut down and young people no longer learn from their grandparents. As a result, universities have begun to record it. The speaker adds that communities should receive a part of the profit when companies use their knowledge.",
  },
  {
    type: "chooseMany", title: "Cooking changed us",
    audio: "What makes humans different from other animals? Some people say language, and others say tools. But there is another answer, and it's in your kitchen. Humans are the only animals that cook. Some scientists believe that cooking changed our bodies as well as our meals. Raw food takes a long time to chew. Large apes spend around six hours a day on it. Cooked food is soft, and the body gets more energy from it with less work. This has two important results. Our ancestors needed smaller teeth and smaller stomachs, and they had more energy for a larger brain. There was also a social effect. A fire brings people together. Food had to be collected, shared and watched, so people had to cooperate, and they had time to talk in the evening. I should say that not everybody accepts this theory. The main problem is time. It's very difficult to find clear evidence of fires that are more than a million years old, and the brain began to grow before that. So the question is still open. But it's a nice thought for the next time you make dinner. You may be doing the very thing that made us human.",
    question: "Which of these points does the speaker make?",
    options: ["Cooked food gives the body more energy with less effort.", "Large apes spend several hours a day chewing.", "All scientists accept the theory about cooking.", "Cooking encouraged people to work together.", "Our ancestors had smaller brains after they began to cook."],
    answers: [0, 1, 3],
    why: "Cooked food gives more energy, apes chew for around six hours, and a fire brought people together. The speaker says that not everybody accepts the theory, and that energy was available for a larger brain.",
  },
  {
    type: "chooseMany", title: "Student housing",
    audio: "Hello, and thank you for coming to this talk about student housing. I know that you all have a lot of questions, so let me begin with the most common ones. There are three student houses on campus, and two more in the city, close to the main station. The rooms on campus are more expensive, but you save the cost of the bus. All rooms have a desk, a bed and fast internet, and most of them have a small balcony. Kitchens are shared by six people, and you need to bring your own plates and pans. Now, the contract. It always runs for ten months, from September to June. If you want to stay during the summer, you have to apply again in April. Please read the rules about guests carefully. Friends may stay for up to three nights, but you must tell the office before they arrive. You apply online, and the system opens next Monday at nine. Last year, the rooms on campus were gone in two days, so don't wait too long. And one more thing. You don't pay anything when you apply. If somebody sends you an email and asks for money, please don't answer it. Tell us about it.",
    question: "What does the speaker tell the students?",
    options: ["Rooms on campus cost less than rooms in the city.", "Students must bring their own kitchen equipment.", "The contract includes the summer months.", "The office must know about guests before they come.", "Students have to pay a fee when they apply."],
    answers: [1, 3],
    why: "Students bring their own plates and pans, and they must tell the office before guests arrive. Campus rooms cost more, the contract ends in June, and applying is free.",
  },

  { type: "typeGaps", title: "Bamboo", text: "Bamboo is one of the fastest growing plants in the world. Some types can grow almost a [[meter]] in a single day. It is light but very [[strong]], so it has been used for building [[houses]] and bridges for centuries. Because it needs little water and no [[chemicals]], many designers see it as a material for the future. Today, it is used for furniture, floors and even bicycles. After it is cut, the plant grows back from its own roots." },
  { type: "typeGaps", title: "Emergency numbers", text: "Before telephone numbers for emergencies existed, people had to call the [[local]] police station and hope that somebody would [[answer]]. In 1935, a fire in London changed this. A [[neighbor]] tried to call for help but had to wait in a line of calls. Two years after his [[complaint]], the city introduced a short number that everyone could [[remember]]. In the first week, more than a thousand people used it. Most countries have a similar number today." },

  {
    type: "pickSummary", title: "Learning with music",
    audio: "Many students say that they can't study without music. So does it help, or is it just a habit? The answer depends on two things. The first is the music. Songs with words make reading more difficult, because the brain tries to understand two texts at the same time. Quiet music without words does much less harm. The second is the task. If you're doing something simple, like putting your notes in order, music can keep you awake and in a good mood. But if you're trying to understand something new, silence is better. Interestingly, the students in one study didn't notice this. They thought that they had learned just as much with their favorite songs, and their test results showed that they were wrong.",
    options: [
      "Music improves the results of all students, as long as they choose songs that they like and know well.",
      "Students should never listen to music while they work, because it always makes them tired and slow.",
      "Students learn new things best with their favorite songs, although most of them do not notice it.",
      "Music can help with simple tasks, but silence is better for difficult ones, especially compared with songs that have words.",
    ],
    answer: 3, why: "The speaker says that the effect depends on the music and on the task. Silence is better for new ideas, and songs with words make reading harder.",
  },
  {
    type: "pickSummary", title: "Small shops",
    audio: "Ten years ago, many experts said that bookshops would disappear. Customers could order any book online, often at a lower price, and have it the next day. And it's true that many shops closed, above all the large chains. But in the last few years, something unexpected has happened. The number of small, independent bookshops has gone up again. How do they survive? They don't try to be cheaper, because they can't. Instead, they offer things that a website can't offer. The staff know their customers and recommend books personally. There are readings, children's afternoons and often a small cafe. In other words, people don't come only to buy a book. They come because it is a pleasant place to be.",
    options: [
      "Small bookshops are growing again, because they offer personal advice and events that online shops cannot provide.",
      "Large bookshop chains survive because they sell books more cheaply than websites do.",
      "Bookshops are disappearing, since customers can now order every book online at a lower price.",
      "Small bookshops have become successful by opening their own websites and delivering books the next day.",
    ],
    answer: 0, why: "The number of small shops has gone up, and the speaker explains it with personal advice, events and a pleasant place. They do not compete on price.",
  },

  {
    type: "chooseOne", title: "A museum guide",
    audio: "Before we go into the next room, I'd like to ask you for something. You may take as many photos as you like in the rest of the museum, but not in this room, please. The paintings here are more than five hundred years old, and strong light slowly destroys the colors. That's also why the lamps are so weak. Give your eyes a minute, and you will see that there is enough light. If you would like a picture to take home, there are very good postcards in the shop.",
    question: "Why are photos not allowed in the next room?",
    options: ["The museum wants to sell more postcards.", "The room is too dark for good pictures.", "Light can damage the old paintings.", "There are too many visitors in the room."],
    answer: 2, why: "The guide explains that strong light slowly destroys the colors. The dark room and the postcards are only details.",
  },
  {
    type: "chooseOne", title: "Talking to a teacher",
    audio: "I've looked at your plan for the research project, and I like the question. It's clear, and nobody in the class has chosen it. My only concern is the number of interviews. You want to speak to sixty people, and you have only eight weeks. Each interview will take you an hour, and then you need several hours to write it down and study it. I would choose ten or twelve people and go deeper. You'll learn more from them, and you'll finish on time.",
    question: "What does the teacher advise the student to do?",
    options: ["Interview fewer people", "Choose a clearer question", "Ask for more time", "Work with another student"],
    answer: 0, why: "The teacher likes the question, but thinks that sixty interviews are too many, and recommends ten or twelve.",
  },

  {
    type: "missingWord", title: "Old and new maps",
    audio: "We often think of a map as a simple picture of the world. But every map is the result of choices. The person who draws it decides what to show, what to leave out and what to put in the center. A map for drivers doesn't show the same things as a map for walkers, and neither of them is wrong. So when you look at a map, don't ask only what it shows. Ask also what it",
    options: ["costs to print", "looks like", "shows to drivers", "leaves out"],
    answer: 3, why: "The speaker says that people who draw maps choose what to show and what to leave out. The last sentence sets these two against each other.",
  },

  { type: "wrongWords", title: "Elephants", text: "Elephants live in family groups that are led by the [[strongest|oldest]] female. She remembers where to find [[food|water]] in dry years, and the others follow her. When a young elephant is in danger, the adults form a [[line|circle]] around it. Elephants can also [[see|hear]] sounds that are far too low for human ears, and they use them to stay in contact over several kilometers." },
  { type: "wrongWords", title: "The electric light", text: "Electric light changed the way people lived. Before it was [[discovered|invented]], most families went to bed soon after sunset, because candles were [[dangerous|expensive]]. With electric lamps, factories could work through the night, and shops stayed open [[longer|later]]. Streets also became [[cleaner|safer]]. Some scientists now warn that we have too much light, and that it [[damages|disturbs]] our sleep." },

  { type: "dictation", text: "The seminar will focus on the causes of the economic crisis." },
  { type: "dictation", text: "New students must register with the health center during the first week." },
  { type: "dictation", text: "The researchers were surprised by the results of their second experiment." },
];

export default {
  id: "test-2",
  title: "Mock test 2",
  parts: [
    { id: "speaking", name: "Speaking and writing", time: "about 76 to 84 minutes", items: speaking },
    { id: "reading", name: "Reading", time: "27 minutes", clock: 27 * 60, items: reading },
    { id: "listening", name: "Listening", time: "about 35 minutes", clock: 25 * 60, items: listening },
  ],
};
