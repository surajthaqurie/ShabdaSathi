// Mock test 3. All questions are original. See one.js for how questions are written.

const speaking = [
  { type: "intro", text: "Please introduce yourself. For example, you could talk about your favorite subject at school, a skill that you are proud of, and where you would like to live in the future." },

  { type: "read", text: "Rice terraces are among the oldest examples of engineering in Asia. Farmers cut steps into steep hills so that water could flow slowly from one field to the next. Many of these terraces are still in use today, and they protect the soil from being washed away." },
  { type: "read", text: "Laughter is not only a response to something funny. Studies show that we laugh far more often when we are with other people than when we are alone. It is a signal that we feel safe, and it helps strangers to trust one another." },
  { type: "read", text: "The moon is slowly moving away from the Earth. The distance grows by only a few centimeters every year, about as fast as our fingernails grow. In the distant future, this movement will make our days longer, but nobody alive now will notice the difference." },
  { type: "read", text: "A good map must leave things out. If it showed every tree and every path, nobody could read it. The skill of the person who draws it lies in deciding what the reader needs to know and what would only cause confusion." },
  { type: "read", text: "Bread is eaten in almost every country, yet it looks and tastes different everywhere. Climate is one reason, because not every type of grain grows in every region. Tradition is another, since recipes are often passed from parents to children for hundreds of years." },
  { type: "read", text: "Many animals can sense an approaching storm long before we can. Birds fly lower, and bees return to their hives. They probably react to small changes in air pressure. Before modern instruments existed, farmers and sailors watched these signs carefully in order to plan their work." },

  { type: "repeat", text: "The results will be sent to you by email next week." },
  { type: "repeat", text: "Students may use a dictionary during the writing test." },
  { type: "repeat", text: "The company has developed a new type of battery." },
  { type: "repeat", text: "There is a strong link between diet and health." },
  { type: "repeat", text: "The guest speaker will answer questions at the end of the talk." },
  { type: "repeat", text: "The old theater is being turned into an art gallery." },
  { type: "repeat", text: "More evidence is needed to support this idea." },
  { type: "repeat", text: "The coffee shop on the ground floor closes at six." },
  { type: "repeat", text: "Water shortages are becoming more common in southern regions." },
  { type: "repeat", text: "You need to choose two courses from the following list." },

  {
    type: "image",
    chart: { kind: "columns", title: "How people get their news", unit: "Share of adults (%)", labels: ["Television", "Websites", "Social media", "Newspapers", "Radio"], values: [30, 25, 28, 7, 10] },
    ideas: [
      { idea: "The topic: how people get their news", words: [["news"]] },
      { idea: "The highest: television, 30 percent", words: [["television", "tv"], ["30", "thirty", "highest", "most", "first"]] },
      { idea: "Social media is close behind, 28 percent", words: [["social media"]] },
      { idea: "The lowest: newspapers, 7 percent", words: [["newspaper"], ["7", "seven", "lowest", "least", "only"]] },
      { idea: "A conclusion", words: [["conclusion", "overall", "to sum up", "in summary", "therefore"]] },
    ],
    sample: "The column chart shows how adults get their news. Television is the most popular source, with 30 percent. Social media is close behind with 28 percent, followed by websites with 25 percent. Only 10 percent listen to the radio, and newspapers have the lowest share, at 7 percent. Overall, more than half of the people now get their news online, and printed newspapers have become unimportant.",
  },
  {
    type: "image",
    chart: { kind: "table", title: "Electric buses in four cities", columns: ["City", "Buses in 2022", "Buses in 2026", "Share of all buses in 2026"], rows: [["North Port", 20, 180, "60%"], ["Green Hill", 50, 90, "30%"], ["Lake City", 5, 15, "5%"], ["West Bay", 80, 120, "45%"]] },
    ideas: [
      { idea: "The topic: electric buses in four cities", words: [["electric"], ["bus"], ["cit"]] },
      { idea: "All four cities have more electric buses in 2026", words: [["increas", "more", "grew", "rose"], ["all", "every", "each", "2026"]] },
      { idea: "The strongest growth: North Port, from 20 to 180", words: [["north port", "180"], ["most", "fastest", "strongest", "highest", "largest", "180"]] },
      { idea: "The lowest: Lake City, 15 buses or 5 percent", words: [["lake city"]] },
      { idea: "A conclusion", words: [["conclusion", "overall", "to sum up", "in summary", "therefore"]] },
    ],
    sample: "The table shows the number of electric buses in four cities in 2022 and 2026. The number increased in all four cities. The strongest growth was in North Port, from 20 to 180 buses, which is now 60 percent of its buses. West Bay had the most in 2022, but it grew more slowly. Lake City is far behind, with only 15 buses. Overall, electric buses are becoming more common, but the speed is very different.",
  },
  {
    type: "image",
    chart: { kind: "lines", title: "Sales of a cafe during one year", unit: "Cups per day", labels: ["Jan", "Mar", "May", "Jul", "Sep", "Nov"], series: [{ name: "Hot drinks", values: [300, 260, 180, 100, 170, 280] }, { name: "Cold drinks", values: [40, 80, 150, 260, 140, 60] }] },
    ideas: [
      { idea: "The topic: hot and cold drinks sold in a cafe", words: [["hot"], ["cold"], ["drink", "cafe", "sale", "sold", "cup"]] },
      { idea: "Hot drinks are highest in January, 300 cups", words: [["hot"], ["january", "300", "three hundred", "winter"]] },
      { idea: "Cold drinks are highest in July, 260 cups", words: [["cold"], ["july", "260", "summer"]] },
      { idea: "The two lines move in opposite directions", words: [["opposite", "while", "whereas", "in contrast", "but", "cross"]] },
      { idea: "A conclusion", words: [["conclusion", "overall", "to sum up", "in summary", "therefore"]] },
    ],
    sample: "The line graph shows the sales of hot and cold drinks in a cafe during one year. Hot drinks start at 300 cups per day in January, fall to 100 in July, and then rise again. In contrast, cold drinks begin at only 40 cups and reach their highest point in July, with 260. In summer, the cafe sells more cold drinks than hot ones. Overall, the sales depend strongly on the season.",
  },
  {
    type: "image",
    chart: { kind: "pie", title: "Where a city gets its electricity", labels: ["Gas", "Water power", "Solar power", "Wind power"], values: [40, 30, 18, 12] },
    ideas: [
      { idea: "The topic: where a city gets its electricity", words: [["electric", "power", "energy"], ["city"]] },
      { idea: "The largest source: gas, 40 percent", words: [["gas"], ["40", "forty", "largest", "most", "main"]] },
      { idea: "Water power is second, 30 percent", words: [["water"]] },
      { idea: "The smallest source: wind, 12 percent", words: [["wind"], ["12", "twelve", "smallest", "least", "lowest"]] },
      { idea: "A conclusion, such as: most of it is clean energy", words: [["conclusion", "overall", "to sum up", "in summary", "therefore"]] },
    ],
    sample: "The pie chart shows where a city gets its electricity. The largest source is gas, with 40 percent. Water power is second with 30 percent, and solar power follows with 18 percent. Wind is the smallest source, at 12 percent. If we add water, sun and wind, we get 60 percent. Overall, more than half of the electricity in this city comes from clean sources, although gas is still important.",
  },
  {
    type: "image",
    chart: { kind: "steps", title: "How to borrow a book from another library", labels: ["Search the online catalog", "Send a request", "The other library sends the book", "You receive an email", "Collect it at the front desk"] },
    ideas: [
      { idea: "The topic: borrowing a book from another library", words: [["book"], ["borrow", "library"]] },
      { idea: "First, search the online catalog", words: [["search", "catalog", "online"]] },
      { idea: "Then send a request", words: [["request"]] },
      { idea: "The book is sent, and you get an email", words: [["post", "sent", "sends"], ["email"]] },
      { idea: "Finally, collect it at the front desk", words: [["collect", "desk", "pick"], ["final", "last", "end"]] },
    ],
    sample: "The diagram explains how to borrow a book from another library in five steps. First, you search the online catalog. When you have found the book, you send a request. After that, the other library sends the book. In the fourth step, you receive an email. Finally, you can collect the book at the front desk. Overall, the process is easy, and most of it takes place online.",
  },

  {
    type: "lecture", topic: "Why we forget",
    audio: "We usually see forgetting as a weakness. We are angry with ourselves when we can't remember a name or the place where we left our keys. But imagine that you remembered everything, every face on the bus, every word of every conversation. You would hardly be able to think. There are a few people who have almost perfect memories of their own lives, and many of them describe it as a burden, because they can't escape from bad experiences. So forgetting is useful. The brain has to choose, and it keeps what seems important. And how does it know what's important? It looks at two things. One is emotion. We remember our first day at school, but not the third Tuesday. The other is repetition. Information that we use again and again is kept, and the rest slowly disappears. For students, this has a practical result. Reading a text five times on one evening doesn't help much. It's far better to come back to it after a day, then after a week, and to test yourself each time. In this way, you tell your brain that the information matters.",
    ideas: [
      { idea: "Forgetting is useful, not a weakness", words: [["forget"], ["useful", "weakness", "necessary", "important", "help"]] },
      { idea: "People who remember everything find it a burden", words: [["perfect", "everything", "burden", "bad experience"]] },
      { idea: "The brain keeps what is emotional", words: [["emotion", "feeling"]] },
      { idea: "The brain keeps what is repeated", words: [["repe", "again and again"]] },
      { idea: "Students should review after a day and a week, and test themselves", words: [["student", "review", "study", "learn"], ["day", "week", "test"]] },
    ],
    sample: "The lecture was about why we forget. The speaker said that forgetting is useful, because people who remember everything often see it as a burden. The brain keeps information for two reasons. The first is emotion, and the second is repetition. Therefore, students should not read a text many times on one evening. It is better to come back after a day and after a week, and to test yourself.",
  },
  {
    type: "lecture", topic: "The container",
    audio: "I want to talk today about a very boring object that changed the world. It's a metal box, the shipping container. Until the middle of the last century, goods were loaded onto ships by hand. Hundreds of workers carried sacks, barrels and boxes of every size. Loading a ship could take a week, and a part of the goods was broken or stolen on the way. In 1956, an American called Malcolm McLean had a simple idea. He owned a truck company, and he was tired of waiting. Why not lift the whole box from the truck onto the ship? At first, every company used boxes of a different size, so the system didn't work very well. The real change came when everyone agreed on one standard size. After that, the same box could travel by truck, train and ship, anywhere in the world. The cost of loading a ship fell by more than ninety percent, and transport became cheap. This is the reason why a shirt can be made on one side of the world and sold cheaply on the other. But there were losers too. Thousands of workers in the ports lost their jobs, and some old ports never recovered.",
    ideas: [
      { idea: "The topic: how the shipping container changed the world", words: [["container", "metal box", "box"]] },
      { idea: "Before, ships were loaded by hand, which was slow", words: [["hand", "worker", "week", "slow"]] },
      { idea: "McLean's idea: lift the whole box from truck to ship", words: [["truck", "mclean", "whole"], ["ship"]] },
      { idea: "One standard size made it work", words: [["standard", "same size", "one size"]] },
      { idea: "Transport became cheap, but port workers lost their jobs", words: [["cheap", "cost", "ninety", "90"], ["job", "port", "lost"]] },
    ],
    sample: "The lecture was about the shipping container. In the past, ships were loaded by hand, which could take a week. In 1956, the owner of a truck company had the idea of lifting the whole box from the truck onto the ship. It worked well when everyone agreed on one standard size. As a result, loading became much cheaper, and the cost fell by more than ninety percent. However, thousands of workers in the ports lost their jobs.",
  },

  { type: "short", text: "What do you call a doctor who takes care of your teeth?", answers: ["dentist", "a dentist"] },
  { type: "short", text: "Which is the largest ocean in the world?", answers: ["pacific", "the pacific", "pacific ocean"] },
  { type: "short", text: "What do we call the meal that we eat in the morning?", answers: ["breakfast"] },
  { type: "short", text: "In which building can you see a play or a show on a stage?", answers: ["theater", "theatre", "a theater", "the theater"] },
  { type: "short", text: "What do plants need from the sky in order to grow, apart from rain?", answers: ["sunlight", "light", "sun", "sunshine"] },

  {
    type: "discussion", topic: "Working during your studies",
    lines: [
      [0, "I've been offered a job in a restaurant, for about twenty hours a week. I need the money, but I'm worried about my grades. What do you think?"],
      [1, "I worked twenty hours last year, and honestly, it was too much. I was always tired, and I failed one of my exams. Now I do eight hours, and that's fine."],
      [2, "For me, it was different. I learned a lot at work, for example how to talk to difficult customers. And companies really look at experience when you apply for a job later."],
      [0, "That's what my brother says too. But a restaurant doesn't have much to do with my subject. I study biology."],
      [2, "Then why don't you ask at the university? The laboratories often look for student assistants. It's the same pay, and it's close to your classes."],
      [1, "Yes, and professors understand that you have exams. My boss at the supermarket never cared about that."],
      [0, "I hadn't thought of that. Do you know how many hours they offer?"],
      [2, "Usually ten a week. You would earn less than in the restaurant, of course."],
      [0, "I could live with that, if I share an apartment and save on rent. I'll write to the biology department today, and I'll say no to the restaurant."],
    ],
    ideas: [
      { idea: "The topic: working while you study", words: [["work", "job"], ["stud", "universit"]] },
      { idea: "Too many hours are bad for grades", words: [["tired", "fail", "exam", "grade", "too much", "too many"]] },
      { idea: "Work gives useful experience", words: [["experience", "learn", "customer"]] },
      { idea: "Suggestion: a job at the university laboratory", words: [["laborator", "assistant", "university"]] },
      { idea: "It has fewer hours and less money, but professors understand exams", words: [["fewer", "ten hours", "less", "understand", "close"]] },
      { idea: "The student decides to ask the biology department", words: [["decid", "in the end", "will write", "biology", "department"]] },
    ],
    sample: "Three students discussed working during their studies. The first student has an offer from a restaurant for twenty hours a week, but is worried about grades. The second student warned that so many hours are too much, and failed an exam because of work. In contrast, the third student said that work gives useful experience, and suggested a job as an assistant in a university laboratory. The pay is less, because there are fewer hours, but professors understand that students have exams. In the end, the first student decided to write to the biology department.",
  },
  {
    type: "discussion", topic: "Changing the cafeteria menu",
    lines: [
      [0, "The cafeteria wants to offer only vegetarian food on Mondays. They've asked the students for their opinion, so let's collect our ideas."],
      [1, "I like it. Producing meat uses a huge amount of water and land. One day a week isn't much, but with three thousand students it makes a difference."],
      [2, "I see the point, but I don't like being told what to eat. I play sports every day, and I need a proper meal. On Mondays I would simply go to the burger place across the street."],
      [0, "That's a real problem. If many people do that, the cafeteria loses money, and the environment gains nothing."],
      [1, "But beans and eggs have plenty of protein too. Maybe the food just has to be better. At the moment, the vegetarian dish is always the same boring pasta."],
      [2, "That's true. If there were something good, I might even choose it myself. I just want to have the choice."],
      [0, "So how about this? They keep one meat dish every day, but they make the vegetarian dishes more interesting and a little cheaper."],
      [1, "Cheaper is a good idea. At my sister's university, they did exactly that, and the students bought a third less meat without any rule."],
      [2, "I'd support that. Nobody is forced, and everyone gets better food."],
      [0, "Great, then that's our answer. I'll write it down and send it to the manager."],
    ],
    ideas: [
      { idea: "The topic: a vegetarian day in the cafeteria", words: [["vegetarian", "meat"], ["cafeteria", "monday", "menu"]] },
      { idea: "For: meat uses a lot of water and land", words: [["water", "land", "environment"]] },
      { idea: "Against: students want a choice", words: [["choice", "choose", "forced", "told"]] },
      { idea: "Students might eat somewhere else", words: [["somewhere else", "elsewhere", "burger", "across", "lose", "other restaurant"]] },
      { idea: "Solution: better and cheaper vegetarian dishes", words: [["cheap"], ["better", "interesting"]] },
      { idea: "It worked at another university, and they all agree", words: [["another university", "sister", "third", "agree"]] },
    ],
    sample: "Three students discussed a plan to offer only vegetarian food in the cafeteria on Mondays. The second speaker supported it, because meat production uses a lot of water and land. The third speaker disagreed and wanted to have a choice. This speaker would eat somewhere else, and then the cafeteria would lose money. The first speaker suggested a solution. The cafeteria could keep one meat dish, but make the vegetarian dishes more interesting and cheaper. This has already worked at another university. In the end, they all agreed and decided to send the idea to the manager.",
  },

  {
    type: "situation",
    text: "You ordered a jacket online, but the shop has sent you the wrong size. You need the jacket for a trip in five days. Call customer service, explain the problem, and ask for a solution that works before your trip.",
    ideas: [
      { idea: "Greet the person and say why you are calling", words: [["hello", "good morning", "good afternoon", "hi"], ["order", "calling"]] },
      { idea: "Explain: the jacket has the wrong size", words: [["jacket"], ["wrong", "size", "small", "large"]] },
      { idea: "Say when you need it", words: [["five days", "trip", "friday", "travel"]] },
      { idea: "Ask for a solution", words: [["could you", "can you", "would it be possible", "is it possible"]] },
      { idea: "Be polite and thank the person", words: [["thank", "appreciate", "please"]] },
    ],
    sample: "Good morning. I'm calling about a jacket that I ordered from your website last week. It arrived today, but it's the wrong size. I ordered a medium, and you sent me a small. The problem is that I'm going on a trip in five days, and I need the jacket for it. Could you send me the right size by express mail? I'll return the other one today. If that isn't possible, can I exchange it in one of your shops? Thank you very much for your help.",
  },
  {
    type: "situation",
    text: "Your friend Leo is starting at your university next week and is very nervous, because he doesn't know anybody there. Call Leo, make him feel better, and give him some practical advice for the first days.",
    ideas: [
      { idea: "Speak to Leo in a friendly way", words: [["leo", "hi", "hey", "hello"]] },
      { idea: "Show that you understand", words: [["nervous", "normal", "worry", "same", "understand"]] },
      { idea: "Give practical advice", words: [["join", "club", "welcome", "arrive", "talk to", "go to", "map"]] },
      { idea: "Offer your help", words: [["i can", "i'll", "i will", "show you", "meet", "together", "call me"]] },
      { idea: "End with something positive", words: [["you'll be fine", "great", "enjoy", "fun", "look forward", "see you", "love"]] },
    ],
    sample: "Hi Leo, how are you? I heard that you're a bit nervous about next week. That's completely normal, and I felt the same last year. Here's my advice. Go to the welcome day, because everybody is new there and wants to meet people. Then join a club or a sports team in the first week. That's how I found most of my friends. And if you like, I'll meet you on Monday and show you the campus. We can have lunch together. Don't worry, you'll be fine. See you on Monday!",
  },

  {
    type: "summary", id: "t3-fashion", title: "The price of cheap clothes",
    text: `Twenty years ago, most clothes shops presented two collections a year. Today, some brands offer new designs every week, at prices so low that a shirt may cost less than a sandwich. As a result, people buy about sixty percent more clothes than they did at the beginning of the century, and keep each item for only half as long.

This success has hidden costs. The production of a single cotton shirt requires around 2,700 liters of water, which is as much as one person drinks in two and a half years. Dyes from factories pollute rivers, and mountains of unsold or hardly used clothes end up in deserts in Africa and South America. In addition, low prices are often possible only because workers in the factories are poorly paid.

Several governments are now trying to change the system. France has forbidden companies to destroy unsold clothes, and other countries plan to make brands pay for the waste that they produce. Some companies have begun to rent or repair clothes, although this is still a small part of the market. Researchers point out that the most effective measure is also the simplest one: wearing each item twice as long would cut its effect on the climate by almost half.`,
    ideas: [
      { idea: "Cheap clothes are bought more often and worn for a shorter time", words: [["cheap", "low price", "fashion"], ["cloth", "fashion"]] },
      { idea: "They cause pollution and waste, and workers are badly paid", words: [["pollut", "waste", "water", "environment", "climate"]] },
      { idea: "Governments act, but wearing clothes longer helps most", words: [["longer", "twice"], ["wear", "keep", "use"]] },
    ],
    sample: "Although cheap fashion encourages people to buy more clothes than ever, it pollutes the environment and depends on badly paid workers, and while governments are introducing new laws, the most effective solution is to wear each item longer.",
  },
  {
    type: "summary", id: "t3-play", title: "Why children need to play",
    text: `In many countries, children spend less time playing outside than their parents did. School days have become longer, streets are full of traffic, and worried parents prefer activities that are organized by adults. At the same time, screens offer entertainment at home. One survey found that three quarters of children spend less than an hour a day outdoors, which is less than the time that many prisoners are given.

Doctors and psychologists are concerned about this development. Free play, in which children make their own rules, teaches skills that are difficult to learn in a classroom. They have to solve conflicts, judge risks and cope with losing. Children who play often are also more active, sleep better and find it easier to concentrate during lessons. Animals show a similar pattern, since young rats that are not allowed to play become fearful adults.

Some schools and cities are already reacting. In Finland, pupils have a break of fifteen minutes after every lesson, and their results are among the best in Europe. In London and other cities, streets are closed to cars for a few hours each week so that children can use them. Such measures cost very little, and parents report that neighbors also begin to talk to each other again.`,
    ideas: [
      { idea: "Children play outside less than in the past", words: [["child"], ["play"], ["less", "fewer", "rarely", "declin", "reduc"]] },
      { idea: "Free play teaches important skills and improves health", words: [["skill", "health", "concentrat", "learn", "develop"]] },
      { idea: "Breaks at school and streets without cars are cheap solutions", words: [["break", "street", "school"], ["cheap", "simple", "car", "cost", "solution", "help"]] },
    ],
    sample: "Children today play outside less than their parents did, which worries experts because free play develops social skills, health and concentration, but simple measures such as regular school breaks and streets without cars can help.",
  },
  {
    type: "essay", id: "t3-cities", title: "City or countryside",
    prompt: "In many countries, young people are leaving villages and moving to large cities. Is this a positive or a negative development? Give your opinion and support it with reasons and examples.",
    topic: [["village", "countryside", "rural"], ["city", "cities", "urban"], ["young", "generation", "youth"], ["mov", "leav", "migrat"]],
    plan: ["Introduction: many young people move; I see it as mostly negative unless villages are supported", "Positive: jobs, education, freedom", "Negative: old people alone, farms close, expensive cities", "Conclusion: fast internet and services can give people a real choice"],
    sample: `Every year, millions of young people leave their villages in order to start a new life in a large city. Although this brings clear benefits for individuals, I believe that it is a negative development for society as a whole.

It is easy to see why urban life is attractive. Universities, hospitals and most companies are located in big cities, so ambitious people can build a career there. They also enjoy more freedom and meet others with different ideas. For example, a young woman who dreams of becoming a designer will hardly find a suitable position in a small farming community.

However, the consequences for rural areas are serious. When the young generation moves away, schools and shops close, and elderly parents are left without support. Fields are no longer farmed, which can make a country dependent on imported food. Moreover, the cities themselves suffer from this growth. Rents rise, traffic becomes worse, and many newcomers end up in crowded apartments far from the center. As a result, their quality of life may be lower than it was at home.

In conclusion, I am convinced that this trend does more harm than good. Nobody should be forced to stay in a village, but governments can offer a real choice. If they invested in fast internet, good roads and local clinics, more people would be happy to build their future in the countryside.`,
  },
];

const reading = [
  { type: "dropdown", title: "Markets in the past", text: "Before there were shops, people bought and sold goods at markets. Farmers traveled for hours to [[reach|arrive|come|get]] the nearest town, often once a week. Markets were more than a place to [[exchange|transform|excuse|expand]] goods. They were also a chance to hear news and to meet friends, which was [[especially|special|specialized|specific]] important in quiet regions. Many towns still [[hold|make|do|take]] a weekly market today." },
  { type: "dropdown", title: "Robots in hospitals", text: "Robots are now used in many operating rooms. They do not work alone, but are [[controlled|contained|consisted|composed]] by a surgeon who sits at a screen. Their arms are steadier [[than|then|as|that]] a human hand, so smaller cuts are possible. Patients usually [[recover|repair|discover|replace]] more quickly as a result. The machines are expensive, however, and not every hospital is [[able|capable|possible|can]] to buy one." },
  { type: "dropdown", title: "Learning from history", text: "People often say that history repeats [[itself|himself|themselves|it]]. In fact, no two events are ever exactly the same. What does repeat is the way people [[react|reply|respect|reverse]] to fear, hope or sudden change. Studying the past cannot tell us what will [[happen|happened|happening|occurred]] tomorrow, but it can [[help|support|enable|assist]] us ask better questions about today." },
  { type: "dropdown", title: "Houseplants and light", text: "Most houseplants die because they receive too [[much|many|lots|more]] water, and not because they are forgotten. Roots need air as well as water, and wet soil [[prevents|avoids|forbids|refuses]] air from reaching them. Before you water a plant, [[check|look|prove|listen]] the soil with your finger. If it is still wet, wait a few days. Plants also need [[enough|plenty|sufficiently|many]] light, so place them near a window." },
  { type: "dropdown", title: "Small businesses", text: "Starting a business is exciting, but it also [[carries|wears|lifts|picks]] risks. About half of all new companies close [[within|until|by|since]] the first five years. The most common reason is not a bad idea but a lack [[of|on|for|from]] money in the early months. Advisers therefore recommend that owners [[save|rescue|serve|solve]] enough to live for at least half a year." },

  {
    type: "chooseMany", title: "The return of the wolf",
    text: `A hundred years ago, wolves had disappeared from most of Europe. Farmers and hunters had killed them for centuries, and governments even paid for dead animals. Since the nineteen eighties, however, wolves have been protected by law, and they have returned without any help from people. Today, more than twenty thousand of them live in Europe, some of them less than an hour from large cities.

Ecologists welcome this development. Wolves hunt deer, which would otherwise eat young trees and prevent forests from growing back. They also tend to take old and sick animals, so the remaining deer are healthier.

For farmers, the situation looks different. Wolves kill tens of thousands of sheep each year, and although many states pay for the loss, the process is slow and does not cover the work that a farmer has put into the animals. Protection is possible. Electric fences and specially trained dogs reduce attacks considerably, but they need daily care, and a dog can cost several thousand euros.

Attacks on people are extremely rare, and yet fear of the wolf is common even among those who have never seen one. Researchers believe that old stories are one reason. They recommend open discussions in the villages concerned, in which the worries of farmers are taken as seriously as the needs of nature.`,
    question: "Which of these statements does the text support?",
    options: ["People brought wolves back to Europe in the nineteen eighties.", "Wolves can help forests to grow.", "Fences and dogs make attacks on sheep less likely.", "Wolves often attack people near large cities.", "Farmers quickly receive money for every lost animal."],
    answers: [1, 2],
    why: "Wolves hunt the deer that eat young trees, and fences and trained dogs reduce attacks. The wolves returned without help, attacks on people are extremely rare, and payments are slow.",
  },
  {
    type: "chooseMany", title: "A language without sound",
    text: `Many hearing people believe that sign language is the same everywhere, or that it is simply a way of showing spoken words with the hands. Both ideas are wrong. There are more than three hundred sign languages in the world, and they have their own grammar. A person who signs in Britain cannot easily follow someone from the United States, although both countries share the same spoken language.

How such a language is born could be observed in Nicaragua. Until the late nineteen seventies, deaf children there lived separately with their families, and each of them used a few simple signs at home. When the first schools for deaf children opened, the teachers tried to teach them to read lips, without much success. In the playground, however, the pupils began to combine their signs from home. Younger children who joined the school later added rules, and within about ten years a complete language had developed. No adult had planned it.

For scientists, this was a unique chance. It showed that children do not only copy language, but can also create it, as long as they have a group to share it with. It also changed the way in which many schools work, since deaf children who learn to sign early usually find it easier to read and write later.`,
    question: "What does the text say about sign languages?",
    options: ["They have their own grammar.", "British and American signers use the same one.", "Teachers invented the one in Nicaragua.", "Children created a new one when they came together.", "Learning to sign early helps with reading later."],
    answers: [0, 3, 4],
    why: "Sign languages have their own grammar, children in Nicaragua developed one in the playground, and early signing makes reading and writing easier. The British and American languages differ, and no adult planned the one in Nicaragua.",
  },

  {
    type: "reorder", title: "The sandwich",
    sentences: ["The sandwich is named after an English lord who lived in the eighteenth century.", "He loved playing cards and did not want to stop for meals.", "One evening, he asked his servant to bring him some meat between two slices of bread.", "The other players saw this and began to order the same as Sandwich.", "Before long, the new snack was popular all over the country."],
  },
  {
    type: "reorder", title: "Moving a stone",
    sentences: ["For a long time, nobody knew how the heavy stones in Death Valley moved across the dry ground.", "They left long tracks behind them, but no one had ever seen them move.", "In 2013, a group of researchers finally solved the puzzle with cameras and small sensors.", "They found that thin sheets of ice form around the stones on cold winter nights.", "When the ice breaks in the morning, a light wind is enough to push them forward."],
  },

  { type: "dragGaps", title: "Silk", text: "Silk was first [[produced]] in ancient China. For a long time, the method was a [[secret]], and anyone who shared it was punished. Merchants carried the cloth to the West along a [[network]] of roads. These routes later became [[known]] as the Silk Road.", extra: ["production", "secretly", "knowing"] },
  { type: "dragGaps", title: "Bats", text: "Bats are the only mammals that can truly [[fly]]. Most of them hunt at night and find their way by [[sending]] out high sounds. When the sound hits an insect, it [[returns]] to their ears. In this way, they can [[catch]] hundreds of insects in an hour.", extra: ["flight", "turns", "caught"] },
  { type: "dragGaps", title: "Interviews", text: "A job interview is also a chance for you to ask [[questions]]. Find out as much as you can about the [[company]] before you go. Arrive a few minutes [[early]], and bring a copy of your letter. A short message of thanks afterwards leaves a good [[impression]].", extra: ["answers", "impressive", "soon"] },
  { type: "dragGaps", title: "Clouds", text: "A cloud is made of very small drops of water or [[pieces]] of ice. They are so light that the air can [[carry]] them. When many drops join together, they become too [[heavy]] and fall as rain. Dark clouds are simply [[thicker]] than white ones, so less light passes through.", extra: ["weight", "thickness", "wear"] },

  {
    type: "chooseOne", title: "Names of storms",
    text: "Storms have been given human names since the middle of the last century. Before that, they were described by their position, which was easy to confuse when two storms existed at the same time. Short names are quicker to say on the radio and easier to remember. Research even suggests that people take warnings more seriously when a storm has a name.",
    question: "Why were names for storms introduced?",
    options: ["To honor people who had survived them", "To make storms sound less dangerous", "To show where a storm had begun", "To avoid confusion between storms"],
    answer: 3, why: "Describing storms by their position was easy to confuse when there were two at once. Names are also easier to say and remember.",
  },
  {
    type: "chooseOne", title: "Reading aloud to children",
    text: "Parents usually stop reading aloud to their children when they can read on their own. Experts consider this a mistake. Until the age of about thirteen, children understand far more when they listen than when they read by themselves. Stories that are read to them therefore introduce words and ideas which they could not yet manage alone, and they also keep reading a shared pleasure.",
    question: "What is the writer's main point?",
    options: ["Parents should continue to read to children who can already read.", "Children should learn to read at an earlier age.", "Listening to stories is only useful for very young children.", "Children read better when they are alone."],
    answer: 0, why: "The writer calls it a mistake to stop, because children understand more by listening until they are about thirteen.",
  },
];

const listening = [
  {
    type: "spokenSummary", title: "Noise and health",
    audio: "When we speak about pollution, we usually mean dirty air or water. Today I'd like to speak about a kind of pollution that we can't see, and that is noise. According to health experts, traffic noise is one of the most serious environmental risks in European cities, second only to air pollution. Of course, it can damage our hearing, but that isn't the main problem. Noise causes stress. Even when we're asleep and don't wake up, the heart beats faster each time a loud motorbike passes. Over many years, this increases the risk of heart disease. Children are affected too. Pupils in schools near airports learn to read more slowly than others. So what can we do? Electric cars help a little, but only at low speed, because at higher speeds most of the noise comes from the tires. Lower speed limits and special quiet road surfaces are more effective. Trees and parks are useful as well. They don't block much sound, but people who live near green areas feel less disturbed.",
    ideas: [
      { idea: "Traffic noise is a serious kind of pollution", words: [["noise"], ["pollut", "serious", "risk", "traffic", "danger"]] },
      { idea: "It causes stress and heart disease, even during sleep", words: [["stress", "heart", "health"]] },
      { idea: "Children near airports learn to read more slowly", words: [["child", "pupil", "school"]] },
      { idea: "Solutions: lower speed limits, quiet roads and green areas", words: [["speed", "road", "surface"], ["limit", "quiet", "slow", "lower"]] },
    ],
    sample: "Traffic noise is one of the most serious environmental risks in European cities. It causes stress even during sleep, and over many years this can lead to heart disease. In addition, children in schools near airports learn to read more slowly. Electric cars help only at low speed. However, lower speed limits, quiet road surfaces and green areas can reduce the problem.",
  },
  {
    type: "chooseMany", title: "Waiting in line",
    audio: "Nobody likes waiting in line. But engineers and psychologists have studied it for more than a century, and they have found some interesting things. The first is that the length of the wait matters less than how it feels. There's a famous story about an airport where passengers complained about waiting for their bags. The airport hired more workers, and the wait became shorter, but the complaints continued. Then the managers did something clever. They moved the bags to a place that was further away. Now the passengers had to walk for six minutes and wait for only two. The complaints stopped almost completely. Why? Because time feels longer when we have nothing to do. That's also the reason why there are mirrors next to elevators. The second finding is about fairness. People accept a long line if everyone is served in the right order. They become angry when somebody who came later is served first. This is why many banks and shops now use one single line for all the desks. It isn't always faster, but it feels fair. And the third finding is about information. If you know that you have to wait for ten minutes, it's much easier than waiting without knowing.",
    question: "Which of these points does the speaker make?",
    options: ["Passengers stopped complaining because they got their bags sooner.", "Waiting feels shorter when people have something to do.", "A single line for all desks is always the fastest system.", "People are angry when others are served before them unfairly.", "It helps people to know how long they will have to wait."],
    answers: [1, 3, 4],
    why: "Walking filled the time, people become angry when the order is wrong, and knowing the waiting time makes it easier. The total time at the airport stayed the same, and a single line is not always faster.",
  },
  {
    type: "chooseMany", title: "A walk in the national park",
    audio: "Good morning, everybody, and welcome to the national park. My name is Ana, and I'll be your guide today. Before we set off, a few words about the plan. The walk is about eight kilometers long, and it will take us around four hours with breaks. The first part is quite steep, so please take your time. There's no prize for being first, and the view is beautiful from every point. We'll stop for lunch at a small lake. You can put your feet in the water, but swimming isn't allowed, because birds are nesting there at the moment. Please stay on the path at all times. It's for your own safety, and it also protects the plants, some of which grow only here. If you see any animals, keep your distance and don't feed them, even if they look hungry. There's no shop on the way, and your phone won't work for most of the walk. So if you need water, please fill your bottle now at the tap behind you. The weather should stay dry until the evening, but it's always cooler at the top, so I hope that you've all brought a jacket. Any questions? No? Then let's go.",
    question: "What does the guide tell the group?",
    options: ["They should fill their water bottles before they start.", "They can swim in the lake at lunchtime.", "It will probably rain during the walk.", "They will have no phone signal for most of the way.", "The path is flat from beginning to end."],
    answers: [0, 3],
    why: "There is no shop, so the guide tells them to fill their bottles now, and phones will not work for most of the walk. Swimming is not allowed, it should stay dry until the evening, and the first part is steep.",
  },

  { type: "typeGaps", title: "The wheel", text: "The wheel seems like a simple [[invention]], but it appeared quite late in human history. The difficult part was not the wheel itself but the [[connection]] to the cart. It had to be tight enough to hold and [[loose]] enough to turn. The first wheels were made of solid [[wood]] and were extremely heavy. Later, people cut out parts of the wheel, which made it lighter and faster. This allowed them to travel much longer distances." },
  { type: "typeGaps", title: "Student newspapers", text: "Our student newspaper is looking for new [[members]]. You do not need any [[experience]], because we will teach you everything. We meet every [[Wednesday]] in the library. You can write articles, take [[photographs]] or help with the website. If you are [[interested]], send us a short email by the end of the week. Tell us your name, what you study and what you would like to do. We look forward to meeting you, and there is always free coffee." },

  {
    type: "pickSummary", title: "Learning a skill as an adult",
    audio: "People often tell me that they're too old to learn the piano or a new language. They say that children are like sponges, and that adults are not. Well, it's partly true. Children are better at some things, above all at pronunciation. They learn to speak a language without an accent, and adults hardly ever do. But in other areas, adults have the advantage. They understand rules more quickly, they know how to organize their time, and they can connect new information with things that they already know. In the first months of a language course, adults usually make faster progress than children. So why do so many of them give up? The reason isn't the brain. It's that they have less time, and that they're more afraid of making mistakes.",
    options: [
      "Adults learn as well as children in every area, including pronunciation, if they have a good teacher.",
      "Children learn better than adults in all areas, because their brains work like sponges.",
      "Adults learn some things faster than children, but they often stop because of a lack of time and the fear of mistakes.",
      "Adults give up because their brains can no longer connect new information with what they know.",
    ],
    answer: 2, why: "The speaker says that adults have advantages and make faster progress at first, and that they give up because of time and fear, not because of the brain.",
  },
  {
    type: "pickSummary", title: "Sand",
    audio: "What's the most used material in the world after water? Most people guess oil or wood, but the answer is sand. We need it for glass, for computer chips and, above all, for concrete. And here's the surprise. We're running out of it. You may say that there's plenty of it in the desert. But desert sand is useless for building, because the wind has made the grains round and smooth, and they don't hold together. So we take sand from rivers, beaches and the sea floor. In some places, whole islands have disappeared. Rivers become deeper, bridges fall down, and fish lose their homes. What can be done? Engineers are testing crushed glass and ash instead of sand. But the first step is simply to notice the problem, because in most countries nobody even counts how much is taken.",
    options: [
      "Sand from the desert is the best material for concrete, but it is expensive to transport to the cities.",
      "Suitable sand for building is becoming rare, and taking it from rivers and coasts damages nature, so other materials are needed.",
      "Sand is the most used material after water, and there is enough of it in the deserts for many centuries.",
      "Engineers have solved the lack of sand by using crushed glass and ash in all new buildings.",
    ],
    answer: 1, why: "Desert sand cannot be used, other sand is running out, and removing it damages rivers and coasts. Engineers are still testing other materials.",
  },

  {
    type: "chooseOne", title: "A radio interview",
    audio: "I wrote my first novel at the kitchen table, between five and seven in the morning, before my children woke up. People think that this must have been terrible, but I loved it. It was the only quiet time of the day. Now my children are grown up, and I have a beautiful office and all the time in the world. And do you know what? I find it much harder to write. When you have only two hours, you don't waste a minute.",
    question: "Why does the speaker find it harder to write now?",
    options: ["She has to take care of her children.", "Her office is too noisy.", "She doesn't like getting up early.", "She has too much time."],
    answer: 3, why: "She says that with only two hours a day she never wasted a minute. Now she has all the time in the world, and it is harder.",
  },
  {
    type: "chooseOne", title: "A change at the gym",
    audio: "This is a short message for all members of the sports center. As you know, we planned to close the swimming pool in July for repairs. Many of you told us that July is the month when you use it most, so we've changed our plan. The pool will now be closed in October, for about three weeks. During that time, you can use the pool at the city sports hall for free. Just show your member card at the entrance. The gym and the tennis courts will stay open as usual.",
    question: "Why has the date of the repairs been changed?",
    options: ["The workers are not available in July.", "Many members use the pool in July.", "The city sports hall is closed in July.", "The repairs will take longer than planned."],
    answer: 1, why: "Members said that they use the pool most in July, so the repairs were moved to October.",
  },

  {
    type: "missingWord", title: "Asking for advice",
    audio: "Many people don't ask for advice at work, because they're afraid of looking stupid. Research shows that the opposite is true. In one study, people who asked a colleague for help with a difficult task were seen as more intelligent than those who didn't. The reason is simple. We like to be asked, and we think that a person who values our opinion must be clever. So the next time you don't know how to do something, don't be afraid to",
    options: ["hide the problem", "do it alone", "ask for help", "change your job"],
    answer: 2, why: "The whole talk is about the advantages of asking for advice, so the speaker encourages people to ask for help.",
  },

  { type: "wrongWords", title: "Desert plants", text: "Plants in the desert have clever ways to save water. A cactus has thick [[leaves|stems]], in which it can store water for months. Its [[flowers|needles]] protect it from thirsty animals. Other plants spend most of their lives as [[roots|seeds]] in the ground. After a heavy rain, they grow, bloom and die within a few [[days|weeks]], and for a short time the desert is full of color." },
  { type: "wrongWords", title: "The post office", text: "Before stamps were introduced, the person who [[wrote|received]] a letter usually had to pay for it. Many people [[forgot|refused]] to pay, and the post office lost money. In 1840, Britain introduced the first stamp, which was [[blue|black]] and cost one penny. Sending a letter became simple and [[fast|cheap]], and within a few years the number of letters had [[increased|doubled]]." },

  { type: "dictation", text: "The main argument of the article is supported by recent evidence." },
  { type: "dictation", text: "You must include a list of references at the end of your report." },
  { type: "dictation", text: "Several companies have offered to support the new research program." },
];

export default {
  id: "test-3",
  title: "Mock test 3",
  parts: [
    { id: "speaking", name: "Speaking and writing", time: "about 76 to 84 minutes", items: speaking },
    { id: "reading", name: "Reading", time: "27 minutes", clock: 27 * 60, items: reading },
    { id: "listening", name: "Listening", time: "about 35 minutes", clock: 25 * 60, items: listening },
  ],
};
