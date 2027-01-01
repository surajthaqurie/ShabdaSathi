// Original practice material for Summarize Written Text and Write Essay.
// In `words`, an idea counts as covered when the answer has a word starting with one entry from each group.

export const SUMMARIES = [
  {
    id: "urban-trees",
    title: "Trees in cities",
    text: `As cities grow, planners are looking again at the value of trees. For much of the last century, trees in urban areas were seen mainly as decoration, and many were removed to make space for roads and car parks. Research now shows that this was a costly mistake. Trees cool the streets around them by giving shade and releasing water through their leaves, which can lower summer temperatures by several degrees. They also trap dust, absorb rainwater that would otherwise flood drains, and provide homes for birds and insects.

The benefits are not only environmental. People who live near green spaces tend to exercise more and report lower levels of stress. However, planting trees is not a simple solution. Young trees need regular care for several years, and many die because councils pay for planting but not for maintenance. Experts therefore argue that cities should plan for the whole life of a tree, not just the day it is planted.`,
    ideas: [
      { idea: "City trees help the environment, for example by cooling streets", words: [["tree", "green"], ["cool", "temperature", "environment", "heat", "flood", "dust", "pollut", "climate"]] },
      { idea: "They also improve people's health", words: [["health", "stress", "exercis", "wellbeing", "people", "resident", "mental"]] },
      { idea: "They need long-term care, not only planting", words: [["care", "maint", "long-term", "look after", "after plant", "whole life", "years"]] },
    ],
    sample: "Although trees were once treated as decoration in cities, they cool streets, reduce flooding and improve people's health, but these benefits last only if councils pay for long-term care as well as planting.",
  },
  {
    id: "remote-work",
    title: "Working from home",
    text: `Working from home was once a privilege offered to a small number of employees. Improvements in technology have since made it a normal part of working life in many industries. Supporters point out that staff save hours of travel each week, and that companies can reduce spending on office space. Several studies have also found that people complete focused tasks faster at home, where there are fewer interruptions.

Yet the picture is not entirely positive. New employees often learn by watching and talking to experienced colleagues, and this kind of informal learning is difficult to copy through a screen. Some workers also report feeling isolated, while others find that the line between work and private life disappears and they work longer hours than before. For these reasons, a growing number of companies are choosing a mixed model, in which staff spend part of the week in the office and the rest at home. Early results suggest that this approach keeps most of the advantages while limiting the problems.`,
    ideas: [
      { idea: "Working from home saves time and money and helps people focus", words: [["home", "remote"], ["time", "money", "cost", "travel", "focus", "productiv", "save", "faster", "efficien"]] },
      { idea: "It can harm learning and wellbeing", words: [["learn", "isolat", "lonel", "private life", "longer hours", "balance", "train"]] },
      { idea: "Many companies now choose a mix of home and office", words: [["mix", "hybrid", "combin", "part of the week", "both", "balance"]] },
    ],
    sample: "Working from home saves time and money and helps people to focus, but because it can limit informal learning and leave staff isolated or overworked, many companies now prefer a mixed model that combines home and office work.",
  },
  {
    id: "sleep-memory",
    title: "Sleep and memory",
    text: `Scientists once believed that the brain simply rested during sleep. It is now clear that the sleeping brain is busy, and that one of its most important jobs is to organize memory. During deep sleep, the brain repeats patterns of activity from the day, moving new information from short-term storage into more permanent networks. At the same time, less useful details are removed, which makes room for learning the next day.

This discovery has practical consequences for students. In one experiment, two groups studied the same list of words. The group that slept before being tested remembered far more than the group that stayed awake, even though both had studied for the same length of time. Researchers have also found that missing sleep before studying is just as harmful, because a tired brain struggles to form new memories in the first place. Despite this evidence, surveys show that many students sleep less during examination periods, exactly when they need it most.`,
    ideas: [
      { idea: "During sleep the brain organizes and stores memories", words: [["sleep"], ["memor", "information", "learn"], ["stor", "organi", "process", "strengthen", "move", "sort", "permanent"]] },
      { idea: "Students who sleep remember more", words: [["student", "stud", "learner"], ["remember", "perform", "recall", "better", "more", "improv"]] },
      { idea: "Many students still sleep less before exams", words: [["exam", "test"], ["less", "lack", "not enough", "too little", "reduc", "miss"]] },
    ],
    sample: "Because the sleeping brain organizes and stores new information, students who sleep well before and after studying remember more, yet many of them sleep less during exams, when they need it most.",
  },
  {
    id: "plastic-oceans",
    title: "Plastic in the oceans",
    text: `Millions of tonnes of plastic enter the oceans every year. Much of it begins on land, where rubbish that is not collected is carried by rain into rivers and then out to sea. Once there, sunlight and waves break it into tiny pieces that are almost impossible to remove. Fish and seabirds mistake these pieces for food, and traces of plastic have now been found in the seafood that people eat.

Projects that collect plastic from the surface of the sea attract a great deal of public attention. They are useful, but scientists warn that they deal with only a small part of the problem, since most plastic sinks or breaks up before it can be caught. A more effective approach is to stop the waste at its source. This means improving rubbish collection in fast-growing cities, designing packaging that can be used again, and making companies responsible for the materials they produce. Countries that have introduced such measures have already seen less plastic on their beaches.`,
    ideas: [
      { idea: "Plastic from land pollutes the sea and harms animals and people", words: [["plastic"], ["ocean", "sea", "marine"], ["harm", "pollut", "damag", "threat", "fish", "animal", "wildlife", "food", "danger"]] },
      { idea: "Collecting it from the sea solves only a small part", words: [["collect", "clean", "remov"], ["small", "limit", "only", "not enough", "cannot", "less effective", "little", "part"]] },
      { idea: "Stopping waste at its source works better", words: [["source", "prevent", "stop", "reduc", "before it", "land"], ["better", "effective", "best", "should", "more", "need", "must"]] },
    ],
    sample: "Plastic washed from land into the oceans harms wildlife and even reaches our food, and since cleaning the sea removes only a small part of it, it is more effective to stop waste at its source through better collection, packaging and company responsibility.",
  },
  {
    id: "language-loss",
    title: "Disappearing languages",
    text: `There are around seven thousand languages in the world today, but linguists estimate that as many as half of them may disappear by the end of this century. A language is usually lost slowly. Parents decide to speak a more widely used language with their children, hoping that it will bring better education and employment. Within two or three generations, only the oldest members of the community can speak the original language.

When a language disappears, more than words are lost. Many small languages contain detailed knowledge about local plants, weather and history that has never been written down. Communities also lose an important part of their identity. Some groups are fighting back. Schools that teach in the local language, along with radio programmes, mobile apps and online dictionaries, have helped several languages to gain new speakers. These efforts are most successful when they are led by the community itself and when young people see the language as useful in modern life.`,
    ideas: [
      { idea: "Many languages may disappear as families switch to bigger ones", words: [["language"], ["disappear", "lost", "lose", "die", "dying", "vanish", "extinct", "risk"]] },
      { idea: "Knowledge and identity are lost with them", words: [["knowledge", "identity", "cultur", "histor"]] },
      { idea: "Community-led efforts, such as schools and apps, can save them", words: [["communit", "school", "app", "technolog", "young", "local", "teach"], ["sav", "help", "protect", "reviv", "preserv", "gain", "success", "keep"]] },
    ],
    sample: "Half of the world's languages may disappear this century as parents choose more common ones, which destroys local knowledge and identity, although schools, media and apps led by the community can help them to survive.",
  },
  {
    id: "electric-cars",
    title: "Electric cars",
    text: `Sales of electric cars have risen quickly, helped by falling battery prices and government support. Because they produce no exhaust gases, they improve air quality in crowded cities, and they are cheaper to run than cars that use petrol. Many governments now plan to end the sale of new petrol cars within the next few decades.

However, electric cars are not free of environmental cost. Producing a battery requires large amounts of energy and metals such as lithium and cobalt, and mining these can damage land and water supplies. The overall benefit also depends on how electricity is generated: a car charged with power from coal causes far more pollution than one charged with wind or solar energy. Transport experts add that replacing every petrol car with an electric one would do nothing to reduce traffic. They recommend that investment in electric cars should go together with cleaner power, battery recycling and better public transport.`,
    ideas: [
      { idea: "Electric cars are growing and make city air cleaner", words: [["electric"], ["air", "clean", "pollut", "popular", "cheap", "emission", "exhaust", "sales"]] },
      { idea: "Batteries and electricity generation still harm the environment", words: [["batter", "mining", "metal", "electricity", "coal", "power"], ["damag", "harm", "cost", "pollut", "environment", "impact"]] },
      { idea: "They should be combined with clean power, recycling and public transport", words: [["public transport", "recycl", "clean power", "cleaner power", "clean energy", "renewable", "cleaner energy", "solar", "wind"]] },
    ],
    sample: "Electric cars are increasingly popular and make city air cleaner, but because batteries and coal power still harm the environment and traffic remains, they should be combined with cleaner energy, recycling and better public transport.",
  },
];

export const ESSAYS = [
  {
    id: "online-learning",
    title: "Online or classroom learning",
    prompt: "Many universities now offer full degrees online. Some people think that online learning is as good as studying on a campus, while others disagree. Discuss both views and give your own opinion, with examples.",
    topic: [["online", "digital", "internet"], ["universit", "campus", "classroom", "college"], ["student", "learner"], ["learn", "stud", "educat", "degree"]],
    plan: ["Introduction: online degrees are growing; I believe they are equal for some subjects only", "For online: flexible and cheaper, for example for people who work", "For campus: practical work, discussion, friendships", "Conclusion: a mix of both is best"],
    sample: `Online degrees have become common in recent years, and many people now earn a qualification without visiting a campus. Although this way of learning has clear strengths, I believe that it can replace traditional study only in certain subjects.

The main benefit of online education is flexibility. Students can watch lectures at any time, which helps those who have jobs or families. For example, a nurse who works at night can complete a management course from home. In addition, online courses are usually cheaper, because students do not pay for travel or accommodation. As a result, higher education is open to people who could not afford it before.

On the other hand, studying on a campus offers experiences that are difficult to copy on a screen. Future doctors and engineers need laboratories, equipment and direct guidance from experts. Moreover, group discussions and friendships teach young people how to communicate and work in a team. Without this contact, some learners lose motivation and fail to finish their courses.

In conclusion, online learning is a valuable choice for theoretical subjects and for busy adults, whereas practical subjects still require a real classroom. In my view, universities should combine both methods, so that students enjoy the freedom of digital study while gaining the skills that only personal contact can provide.`,
  },
  {
    id: "public-transport",
    title: "Free public transport",
    prompt: "Some people believe that public transport should be free for everyone in large cities. To what extent do you agree or disagree with this idea? Support your opinion with reasons and examples.",
    topic: [["public transport", "bus", "train"], ["free", "cost", "price", "fare"], ["city", "cities", "urban"], ["government", "tax", "money", "fund"]],
    plan: ["Introduction: traffic is a serious problem; I partly agree", "For: fewer cars, cleaner air, help for poor families", "Against: high cost, and quality matters more than price", "Conclusion: free for some groups, better service for all"],
    sample: `Traffic and air pollution are serious problems in most large cities, and making buses and trains free is often suggested as a solution. I partly agree with this idea, because cost is only one of the reasons why people prefer to drive.

There are strong arguments for removing fares. If travel cost nothing, many commuters would leave their cars at home, which would reduce traffic and improve air quality. Free travel would also support families with low incomes. For instance, a parent who spends a large part of each salary on tickets could use that money for food or education instead.

However, free transport is expensive to run. Without income from tickets, governments would need to raise taxes or spend less on hospitals and schools. Furthermore, price is not always the main problem. People often avoid buses because they are slow, crowded or unreliable. If a service is poor, drivers will not use it even when it is free. Therefore, investment in more frequent and comfortable vehicles may bring better results.

In conclusion, I believe that free travel should be offered to students, older people and those with low incomes, while other passengers pay a fair price. This approach would protect the most vulnerable and still provide the money that cities need to improve the service for everybody.`,
  },
  {
    id: "social-media",
    title: "Social media and friendship",
    prompt: "Social media has changed the way people communicate. Some say it brings people closer together, while others say it makes them more lonely. What is your opinion? Give reasons and examples from your own experience.",
    topic: [["social media", "social network", "online", "facebook"], ["communicat", "contact", "connect", "touch"], ["lonel", "isolat", "alone"], ["friend", "famil", "relationship", "together"]],
    plan: ["Introduction: almost everyone uses it; I think it helps if used with care", "Closer: family abroad, groups with shared interests", "Lonelier: less time face to face, comparing lives", "Conclusion: a tool, not a replacement"],
    sample: `Social media is now part of daily life, and it has changed how we keep in touch with others. While some critics claim that it makes people lonely, I believe that it strengthens relationships when it is used with care.

The greatest advantage of these platforms is that distance no longer matters. Millions of families are separated by work or study, and a simple video call allows them to share important moments. For example, my cousin lives overseas, yet she speaks to her parents every evening and never misses a festival. Social networks also help people with unusual interests or rare illnesses to find others who understand them, which is often impossible in a small town.

Nevertheless, there are real dangers. Some users spend hours looking at their phones and have little time left for meeting friends in person. Moreover, they compare their own lives with the perfect pictures that others post, and this can lead to sadness and low confidence. In such cases, technology creates isolation rather than connection.

In conclusion, social media can bring us closer or push us apart, depending on our habits. In my opinion, it is a useful tool for staying connected, but it should support real friendships and not replace them. Setting a daily limit is a sensible way to enjoy the benefits and avoid the harm.`,
  },
  {
    id: "working-week",
    title: "A four-day working week",
    prompt: "Some companies have introduced a working week of four days instead of five, with no reduction in pay. Do you think this is a good idea for employees and employers? Support your answer with reasons and examples.",
    topic: [["work", "job"], ["four", "five", "week", "shorter"], ["employee", "staff", "worker"], ["employer", "compan", "business"]],
    plan: ["Introduction: the idea is growing; I think it is good for many companies", "Employees: rest, health, family time", "Employers: focus, lower costs, but difficult for hospitals and shops", "Conclusion: good where the work allows it"],
    sample: `The idea of working four days for the same salary has attracted attention around the world. In my opinion, it is a positive change for most employees and for many employers, although it does not suit every type of business.

For staff, the benefits are obvious. An extra free day gives them time to rest, exercise and look after their families, which reduces stress. For example, parents can attend medical appointments or school events without asking for leave. People who feel healthy and respected are also more likely to stay in their jobs for a long time.

Employers can gain as well. When time is limited, teams tend to hold shorter meetings and concentrate on important tasks. As a result, some firms have found that they produce the same amount in fewer hours, while spending less on electricity and sick leave. However, this system is difficult for hospitals, shops and factories, which must operate every day. These organizations would need to hire additional workers, and smaller firms may not be able to afford this.

In conclusion, I believe that a shorter week can improve both wellbeing and performance. Nevertheless, it should be introduced gradually and only where the nature of the work allows it, so that customers continue to receive a reliable service.`,
  },
  {
    id: "tourism",
    title: "The effects of tourism",
    prompt: "Tourism brings money to many countries, but it can also damage the environment and local culture. Do the advantages of tourism outweigh the disadvantages? Give reasons and examples to support your view.",
    topic: [["touris", "visitor", "travel"], ["money", "income", "econom", "job"], ["environment", "nature", "pollut", "waste"], ["cultur", "tradition", "local"]],
    plan: ["Introduction: both sides; I believe the advantages are greater if it is managed", "Advantages: jobs, roads, schools, pride in culture", "Disadvantages: waste, crowds, lost traditions", "Conclusion: rules can protect places"],
    sample: `Tourism is one of the largest industries in the world, and many regions depend on it. Although uncontrolled tourism can harm nature and traditions, I believe that its advantages are greater when it is managed well.

The strongest argument in favour of tourism is economic. Visitors need guides, drivers, hotels and restaurants, so they create work in places where there are few other opportunities. In mountain villages in Nepal, for instance, income from trekking has paid for schools, bridges and health posts. In addition, tourists are often interested in local music, food and crafts, which encourages young people to value their own heritage.

On the other hand, popular destinations can suffer. Large crowds leave waste, use scarce water and damage paths and ancient buildings. Festivals may also become performances for outsiders and lose their original meaning. However, these problems can be controlled. Some countries limit the number of permits, while others charge a small fee that is spent on cleaning and protection.

In conclusion, tourism can be harmful when profit is the only goal, but it offers jobs, better services and cultural pride to communities that need them. In my view, the benefits outweigh the drawbacks, provided that governments set clear limits and share the income fairly with local people.`,
  },
  {
    id: "exams",
    title: "Exams or coursework",
    prompt: "Some educators believe that final exams should be replaced by coursework and projects completed during the year. To what extent do you agree? Use reasons and examples to support your position.",
    topic: [["exam", "test"], ["coursework", "project", "assignment"], ["student", "learner"], ["skill", "knowledge", "learn", "assess"]],
    plan: ["Introduction: assessment affects how we learn; I think both are needed", "For coursework: real skills, less stress", "For exams: fair, each person works alone", "Conclusion: combine both"],
    sample: `The way students are assessed has a strong influence on how they learn. While projects completed during the year have many advantages, I do not think that they should replace final exams completely.

Coursework reflects the demands of real life more closely. In most careers, people research a problem, work with others and improve their ideas over several weeks. For example, a business student who prepares a plan for a local shop develops skills that no written test can measure. Furthermore, this method is fairer to those who know the subject well but become nervous in an exam hall.

Nevertheless, exams have an important role. They show what a person can do alone, without help from parents, private tutors or computer programs. It is much harder to be certain who really completed a project at home. In addition, the need to revise for a test encourages learners to return to earlier topics and connect them, which leads to deeper knowledge.

In conclusion, both forms of assessment measure different abilities, and depending on only one would give an incomplete picture. I believe that the final grade should be divided equally between the two. In this way, students would be rewarded for steady effort during the year as well as for the knowledge they can use independently.`,
  },
];
