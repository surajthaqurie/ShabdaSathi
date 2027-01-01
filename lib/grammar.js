// Rules for common learner mistakes. Each rule is [type, pattern, fix, why].
// `fix` is a replacement string for the match ("$1" allowed) or "" when there is no single fix.
// Rules should stay quiet when unsure: a wrong correction is worse than a missed one.

const list = (words) => words.trim().split(/\s+/).join("|");

const COUNTABLE = list(`student problem reason advantage disadvantage country city benefit factor issue way example solution
  effect child person job school company teacher parent idea skill car book language change opportunity challenge`);
const COUNTABLE_PLURAL = list(`students problems reasons advantages disadvantages countries cities benefits factors issues ways
  examples solutions effects children people jobs schools companies teachers parents ideas skills cars books languages changes
  opportunities challenges things`);
const UNCOUNTABLE = { informations: "information", advices: "advice", equipments: "equipment", furnitures: "furniture",
  homeworks: "homework", knowledges: "knowledge", luggages: "luggage", softwares: "software", sceneries: "scenery",
  pollutions: "pollution", transportations: "transportation", feedbacks: "feedback" };
const PAST_TO_BASE = { went: "go", gave: "give", became: "become", took: "take", knew: "know", ate: "eat", wrote: "write",
  chose: "choose", began: "begin", got: "get" };
const PAST_TO_PARTICIPLE = { went: "gone", did: "done", took: "taken", gave: "given", wrote: "written", knew: "known",
  ate: "eaten", chose: "chosen", began: "begun" };
const keys = (o) => Object.keys(o).join("|");
// After these words a bare verb is correct: "does it have", "let him go", "suggest that she take".
const BARE_VERB_OK = "(?<!\\b(?:do|does|did|can|could|will|would|should|may|might|must|let|lets|make|makes|made|help|helps|helped|see|saw|watch|hear|that|if|have|has|had|of|from|with)\\s)";
const S_FORM = { have: "has", do: "does", go: "goes", make: "makes", need: "needs", want: "wants", help: "helps", give: "gives",
  take: "takes", "don't": "doesn't", become: "becomes", provide: "provides", cause: "causes", play: "plays", affect: "affects",
  save: "saves", show: "shows", offer: "offers", reduce: "reduces", lead: "leads", allow: "allows", require: "requires", improve: "improves",
  seem: "seems", depend: "depends", agree: "agrees", believe: "believes", belong: "belongs", happen: "happens", exist: "exists", create: "creates", mean: "means", bring: "brings", say: "says", think: "thinks", know: "knows", use: "uses" };

const BASE_FORM = { ...Object.fromEntries(Object.entries(S_FORM).map(([base, s]) => [s, base])), is: "are", was: "were" };

const IRREGULAR_PLURAL = { child: "children", person: "people" };
const plural = (word) => IRREGULAR_PLURAL[word] ?? (/[^aeiou]y$/.test(word) ? word.replace(/y$/, "ies") : `${word}s`);
const SINGULAR = Object.fromEntries(COUNTABLE.split("|").map((word) => [plural(word), word]));

// The start of a clause. A noun here is the subject. Elsewhere it may not be: "users of technology have".
// "Suggest that" and similar words take a bare verb, so they don't count.
const CLAUSE = "(?<=^\\s*|[.!?]\\s+|\\n\\s*|,\\s+|\\b(?:because|although|though|while|whereas|when|if|how|but|nowadays|today)\\s+" +
  "|(?<!\\b(?:suggest|recommend|insist|demand|require|propose|request|ask|urge|advise|essential|important|vital|necessary|crucial)\\w*\\s+)\\bthat\\s+)";
const DESCRIBED = "(?:(?:the|our|their|my|modern|new|good|free|higher|online|digital|public|mental|air|water|plastic)\\s+){0,2}";
// Words without a plural. "Government" and "family" are not here, because British English allows "the government have".
const MASS = list(`technology education pollution information knowledge research equipment furniture homework traffic poverty
  unemployment globalization globalisation tourism health money news advice society internet environment economy`);
// These are also nouns ("technology use", "this change"), so they count as verbs only before an object.
const NOUN_OR_VERB = ["need", "help", "play", "cause", "show", "offer", "lead", "use", "want", "say", "think", "mean"];
const SURE_VERB = Object.keys(S_FORM).filter((verb) => !NOUN_OR_VERB.includes(verb));
const SINGULAR_VERB = `(?:${SURE_VERB.join("|")}|are|(?:${NOUN_OR_VERB.join("|")})(?=\\s+(?:an?|the|us|our|to|many|more|people|students|important)\\b))`;
const SUBJECTS = COUNTABLE_PLURAL.split("|").filter((word) => !["people", "children", "jobs"].includes(word)).join("|");

// "Is depend": a form of "be" before a verb that can't follow it. Left out are verbs where "ed" may be missing instead: "is require".
const STATE_VERB = { depend: "depended", agree: "agreed", disagree: "disagreed", belong: "belonged", happen: "happened", exist: "existed", suffer: "suffered", consist: "consisted" };
// After "it", these may be a passive without its ending: "it is believe that".
const PERSON_VERB = { believe: "believed", think: "thought", know: "knew", want: "wanted", need: "needed", go: "went" };
const ACTION_VERB = { work: "working", study: "studying" };
const BE_VERB = `(am|is|are|was|were)( not)? (?:(${keys(STATE_VERB)})`;
const NOT_BE_VERB = `(?! (?:not )?(?:${keys({ ...STATE_VERB, ...PERSON_VERB, ...ACTION_VERB })})\\b)`;
const isPlural = (subject, be) => /^(?:i|you|we|they|people)$/.test(subject) || SUBJECTS.split("|").includes(subject) || (/^(?:are|am|were)$/.test(be) && !/^(?:he|she|it)$/.test(subject));

function withoutBe(match, subject, be, not, state, person, action) {
  const who = subject.toLowerCase() === "peoples" ? "people" : subject;
  const verb = (state ?? person ?? action).toLowerCase();
  const past = /^was|were$/i.test(be);
  const many = isPlural(who.toLowerCase(), be.toLowerCase());
  if (action) return `${who} ${be}${not ?? ""} ${ACTION_VERB[verb]}`;
  if (not) return `${who} ${past ? "did" : many ? "do" : "does"} not ${verb}`;
  if (past) return `${who} ${{ ...STATE_VERB, ...PERSON_VERB }[verb]}`;
  return `${who} ${many ? verb : (S_FORM[verb] ?? `${verb}s`)}`;
}

const COMPARATIVE = (word) =>
  word === "big" ? "bigger" : word.endsWith("y") ? word.replace(/y$/, "ier") : word.endsWith("e") ? `${word}r` : `${word}er`;

const RULES = [
  ["grammar", /\bdiscuss(es|ed|ing)? about\b/gi, "discuss$1", "“Discuss” is not followed by “about”."],
  ["grammar", /\b(emphasi[sz]e[sd]?|emphasi[sz]ing) on\b/gi, "$1", "“Emphasize” is not followed by “on”."],
  ["grammar", /\baccording to me\b/gi, "in my opinion", "Use “according to” for other people, not for yourself."],
  ["grammar", /\b(?:on|as per) my opinion\b/gi, "in my opinion", "The phrase is “in my opinion”."],
  ["grammar", /\bin the other hand\b/gi, "on the other hand", "The phrase is “on the other hand”."],
  ["grammar", /\b(?:in contrary|in the contrary)\b/gi, "on the contrary", "The phrase is “on the contrary”."],
  ["grammar", /\blast but not the least\b/gi, "last but not least", "There is no “the” in this phrase."],
  ["grammar", /\bdespite of\b/gi, "despite", "Use “despite” or “in spite of”, not a mix of both."],
  ["grammar", /\bin ?spite (?!of\b)(?=\w)/gi, "in spite of ", "The phrase is “in spite of”."],
  ["grammar", new RegExp(`\\b(${keys(UNCOUNTABLE)})\\b`, "gi"), (m) => UNCOUNTABLE[m.toLowerCase()], "This noun has no plural form."],
  ["grammar", /\bchildrens\b(?!')/gi, "children", "“Children” is already plural."],
  ["grammar", /\b(many|most|some|these|those|all|young|old|poor|rich|other) peoples\b/gi, "$1 people", "“People” is already plural."],
  ["grammar", new RegExp(`\\bpeoples (is|are|have|has|need|needs|think|thinks|want|wants|do|does|can|will|should)\\b${NOT_BE_VERB}`, "gi"), (m, verb) => `people ${{ is: "are", has: "have", needs: "need", thinks: "think", wants: "want", does: "do" }[verb.toLowerCase()] ?? verb}`, "“People” is already plural and takes a plural verb."],
  ["grammar", /\bmore (better|worse|easier|faster|bigger|cheaper|stronger|higher|lower|smaller|healthier|happier|safer|older|younger)\b/gi, "$1", "This word already means “more”. Use “much” to make it stronger."],
  ["grammar", /\bmost (best|worst|easiest|biggest|fastest|strongest|highest|cheapest)\b/gi, "$1", "This word already means “most”."],
  ["grammar", /\b(will|would|should|may|might|must) able to\b/gi, "$1 be able to", "“Able to” needs “be” before it."],
  ["grammar", /\b(can|could) able to\b/gi, "$1", "Use “can” or “be able to”, not both."],
  ["grammar", /\b(return|revert)(s|ed|ing)? back\b/gi, "$1$2", "The verb already means “go back”."],
  ["grammar", new RegExp(`\\bmuch (${COUNTABLE_PLURAL})\\b`, "gi"), "many $1", "Use “many” with things you can count."],
  ["grammar", new RegExp(`\\bless (${COUNTABLE_PLURAL})\\b`, "gi"), "fewer $1", "Use “fewer” with things you can count."],
  ["grammar", new RegExp(`\\b(these|those|many|several|various) (${COUNTABLE})(?=[,.;]|\\s+(?:is|are|was|were|have|has|in|of|that|which|who|and|to|for|can|will)\\b)`, "gi"), (m, many, noun) => `${many} ${plural(noun.toLowerCase())}`, "Use the plural form of the noun here."],
  ["grammar", new RegExp(`\\bone of the (?:(?:most|main|best|biggest|major) )?(?:\\w+ )?(${COUNTABLE})(?=[,.;]|\\s+(?:is|was|of|in|that|which|for|why|to)\\b)`, "gi"), "", "After “one of the”, use a plural noun: “one of the reasons”."],
  ["grammar", new RegExp(`\\bthis (${COUNTABLE_PLURAL})\\b`, "gi"), "these $1", "Use “these” with a plural noun."],
  ["grammar", new RegExp(`${BARE_VERB_OK}\\b(he|she|it) (${keys(S_FORM)})\\b`, "gi"), (m, who, verb) => `${who} ${S_FORM[verb.toLowerCase()]}`, "After he, she or it, the verb needs its “s” form."],
  ["grammar", new RegExp(`\\b(they|we|you) (${Object.values(S_FORM).join("|")}|is|was)\\b${NOT_BE_VERB}`, "gi"), (m, who, verb) => `${who} ${BASE_FORM[verb.toLowerCase()]}`, "After they, we or you, the verb has no “s”."],
  ["grammar", /\bmore (healthy|easy|cheap|big|strong|happy|fast|safe|clean|rich|poor|hard|high|low)(?=[,.;!?]|\s+than\b)/gi, (m, word) => COMPARATIVE(word.toLowerCase()), "Short adjectives take “er” instead of “more”."],
  ["grammar", new RegExp(`${BARE_VERB_OK}\\b(everyone|everybody|someone|nobody|each person) (have|are|need|want|were)\\b`, "gi"), (m, who, verb) => `${who} ${{ have: "has", are: "is", need: "needs", want: "wants", were: "was" }[verb.toLowerCase()]}`, "“Everyone” and similar words take a singular verb."],
  ["grammar", new RegExp(`(?<!\\b(?:of|for|to|with|between|among|by|on|in|from|about|than)(?: [\\w-]+)? )\\b(people|children) (is|has|was|does|needs|thinks|wants)\\b${NOT_BE_VERB}`, "gi"), (m, who, verb) => `${who} ${{ is: "are", has: "have", was: "were", does: "do", needs: "need", thinks: "think", wants: "want" }[verb.toLowerCase()]}`, "“People” and “children” take a plural verb."],
  ["grammar", new RegExp(`${CLAUSE}(${DESCRIBED}(?:${MASS})|this(?! (?:need|help|offer|use) to\\b)) (${SINGULAR_VERB})\\b${NOT_BE_VERB}`, "gi"), (m, who, verb) => `${who} ${{ ...S_FORM, are: "is" }[verb.toLowerCase()]}`, "The subject is singular, so the verb needs its “s” form: “technology has”."],
  ["grammar", new RegExp(`${CLAUSE}((?:(?:the|these|those|some|many|most|all|several|our|their|my|young|other|new) ){0,2}(?:${SUBJECTS})) (is|was|has|does|(?:needs|wants)(?= to\\b))\\b${NOT_BE_VERB}`, "gi"), (m, who, verb) => `${who} ${BASE_FORM[verb.toLowerCase()]}`, "The subject is plural, so the verb has no “s”: “students are”."],
  ["grammar", new RegExp(`\\b(?!(?:do|does|did|done|doing|to|them|him|us|me|her)\\b)(\\w+) ${BE_VERB}|(?<=\\b(?:I|he|she|we|they|you|peoples?) (?:am|is|are|was|were)(?: not)? )(?:(${keys(PERSON_VERB)})|(${keys(ACTION_VERB)})(?=[,.;]| (?:in|at|on|for|with|from|hard|here|there|english)\\b)))\\b(?!-|(?<=know) (?:as|for)\\b)`, "gi"), withoutBe, "Don't put “am”, “is” or “are” before the base form of a verb: “it depends”, not “it is depend”."],
  ["grammar", new RegExp(`\\b(every|each)(?<!each(?= (?:changes|benefits|issues|challenges|books|factors|schools)\\b)) (${Object.keys(SINGULAR).join("|")})\\b(?!['’])`, "gi"), (m, every, noun) => `${every} ${SINGULAR[noun.toLowerCase()]}`, "After “every” and “each”, use a singular noun."],
  ["grammar", new RegExp(`(?<!\\b(?:the|a|an|political|free|good|strong|her|his|their|our|of|what|all|everything|whatever|(?:what|all|everything|whatever) \\w+)\\s)\\b(didn['’]t|did not|doesn['’]t|does not|don['’]t|do not|can['’]t|cannot|can|could|should|must|will|would) (${Object.values(S_FORM).filter((s) => !/['’]/.test(s)).join("|")})\\b`, "gi"), (m, before, verb) => `${before} ${BASE_FORM[verb.toLowerCase()]}`, "Use the base form of the verb here, without “s”."],
  ["grammar", /(?<!\b(?:a|as \w+|what \w+|all \w+) )\b(should|must) to (?=[a-z])/gi, "$1", "“Should” and “must” are followed by the verb without “to”."],
  ["grammar", new RegExp(`\\b(to|did|didn't|did not|does not|doesn't|do not|don't|cannot|can't|can|could|should|must|will|would) (${keys(PAST_TO_BASE)})\\b`, "gi"), (m, before, verb) => `${before} ${PAST_TO_BASE[verb.toLowerCase()]}`, "Use the base form of the verb here, not the past."],
  ["grammar", new RegExp(`\\b(has|have|had) (${keys(PAST_TO_PARTICIPLE)})\\b`, "gi"), (m, before, verb) => `${before} ${PAST_TO_PARTICIPLE[verb.toLowerCase()]}`, "After has, have or had, use the third form of the verb."],
  ["grammar", /\b(?:although|even though|though)\b[^.!?;,]*,\s*but\b/gi, "", "Use “although” or “but”, not both in one sentence."],
  ["grammar", /(?<=^|[.!?]\s+)(?:because|since)\b[^.!?;,]*,\s*so\b/gi, "", "Use “because” or “so”, not both in one sentence."],
  ["grammar", /\bsince ((?:\d+|two|three|four|five|ten|many|several|a few) (?:years|months|weeks|days))\b(?! ago)/gi, "for $1", "Use “for” with a length of time and “since” with a starting point."],
  ["grammar", /\b(depend(?:s|ed|ing)?) (?:of|in|to)\b/gi, "$1 on", "The phrase is “depend on”."],
  ["grammar", /\binterested (?:on|about)\b/gi, "interested in", "The phrase is “interested in”."],
  ["grammar", /\bmarried with\b/gi, "married to", "The phrase is “married to”."],
  ["grammar", /\blacks of\b/gi, "lacks", "The verb “lack” has no “of”. The noun does: “a lack of”."],
  ["grammar", /\b(more|less|better|worse|rather|higher|lower|greater|fewer|other) then\b/gi, "$1 than", "Use “than” to compare. “Then” is about time."],
  ["grammar", /\b(an?|the|negative|positive|bad|good|harmful|adverse|serious) affect(s?)(?=[,.;]|\s+(?:of|on|is|are|in)\b)/gi, "$1 effect$2", "“Effect” is the noun. “Affect” is the verb."],
  ["grammar", /\b(their|there) (is|are|was|were)\b/gi, (m, word, verb) => (word.toLowerCase() === "their" ? `there ${verb}` : null), "“Their” means belonging to them. Use “there” with is and are."],
  ["grammar", /\bits (a|an|the|not|very|important|necessary|clear|true|possible)\b/gi, "it is $1", "“Its” means belonging to it. Here you need “it is”."],
  ["grammar", /\ba ((?!one\b|once\b|eu|ewe)[aeio][a-z]+)/g, "an $1", "Use “an” before a vowel sound."],
  ["grammar", /\ban ((?:uni(?!n|m)|use|usu|eu|one\b)[a-z]*)/gi, "a $1", "This word starts with a “y” or “w” sound, so use “a”."],
  ["grammar", /\ban ((?!hour|honest|honou?r|heir)[bcdfghjklmnpqrstvwxyz][a-z]+)/g, "a $1", "Use “a” before a consonant sound."],
  ["grammar", /\b(?!had had|that that)(\w+) \1\b/gi, "$1", "This word is written twice."],
  ["spelling", /\balot\b/gi, "a lot", "This is two words."],
  ["spelling", /\b(?:now a days|now days|nowdays|now-a-days)\b/gi, "nowadays", "This is one word."],
  ["spelling", /\b(?:atleast|infront|eventhough|aswell)\b/gi, (m) => ({ atleast: "at least", infront: "in front", eventhough: "even though", aswell: "as well" })[m.toLowerCase()], "This is two words."],
  ["punctuation", /(?<![\w.'’])i(?=(?:['’](?:m|ve|ll|d))?(?:\s|[,;!?]|$))/g, "I", "“I” is always a capital letter."],
  ["punctuation", /(?<!\b(?:e\.g|i\.e|etc|vs))[.!?]\s+(?!i\b)[a-z]\w*/g, "", "Start a new sentence with a capital letter."],
  ["punctuation", /\w+\s+[,.;:!?](?!\d)/g, (m) => m.replace(/\s+/, ""), "There is no space before this mark."],
  ["punctuation", /[A-Za-z]+,[A-Za-z]+|[a-z]{2,}[.!?][A-Z][a-z]+/g, (m) => m.replace(/[,.!?]/, "$& "), "Put a space after this mark."],
  ["informal", /\b(?:\w+n['’]t|(?:I|you|we|they|he|she|it|that|there|what)['’](?:re|ll|ve|m|d|s))\b|\blet['’]s\b/gi, "", "Write the full form in formal writing."],
  ["informal", /\b(do|does|did|ca|is|are|was|were|have|has|would|should|could)nt\b/gi, (m, verb) => (verb.toLowerCase() === "ca" ? "cannot" : `${verb} not`), "Write the full form in formal writing."],
  ["informal", /\b(?:gonna|wanna|gotta|kids|guys|stuff|pls|plz|coz|bcz|cuz|ur|okay|ok)\b/gi, "", "This is informal. Choose a neutral word."],
];

/** Finds mistakes: [{ type, text, fix, why }], in the order they appear. */
export function checkGrammar(content) {
  const found = [];
  for (const [type, pattern, fix, why] of RULES) {
    for (const match of content.matchAll(pattern)) {
      const text = match[0];
      let suggestion = "";
      if (typeof fix === "function") suggestion = fix(...match);
      else if (fix) suggestion = fix.replace(/\$(\d)/g, (_, n) => match[n] ?? "");
      if (suggestion === null) continue;
      found.push({ type, text: text.trim(), fix: suggestion.trim(), why, at: match.index });
    }
  }
  return found.sort((a, b) => a.at - b.at).map(({ at, ...issue }) => issue);
}
