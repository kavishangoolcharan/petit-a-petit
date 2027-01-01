// Swedish. Format: see build.js.
export default {
  praise: ['Jättebra!', 'Perfekt!', 'Precis!', 'Rätt!'], greet: ['God dag!', 'God kväll!'],
  unlock: { gender: 'nouns', conj: 'verbs', past: 'past' },
  genderRules: [['a', 'c', 'en flicka'], ['ing', 'c', 'en tidning'], ['het', 'c', 'en lägenhet'], ['are', 'c', 'en lärare'], ['ion', 'c', 'en station'], ['ande', 'n', 'ett meddelande'], ['um', 'n', 'ett museum']],
  extra: { en: 'a (en-word); one', ett: 'a (ett-word); one', och: 'and', i: 'in', på: 'on, at', till: 'to', från: 'from', med: 'with', för: 'for; too', av: 'of, by', att: 'to; that', det: 'it, that', den: 'it, the', som: 'who, which, as', mig: 'me', dig: 'you', min: 'my', din: 'your', mitt: 'my (ett-word)' },
  conj: { persons: ['jag'], names: ['presens', 'preteritum'], verbs: {
    tala: ['to speak', 'talar', 'talade'], arbeta: ['to work', 'arbetar', 'arbetade'], bo: ['to live (reside)', 'bor', 'bodde'], läsa: ['to read, to study', 'läser', 'läste'], äta: ['to eat', 'äter', 'åt'], dricka: ['to drink', 'dricker', 'drack'],
    vara: ['to be', 'är', 'var'], ha: ['to have', 'har', 'hade'], gå: ['to go, to walk', 'går', 'gick'], komma: ['to come', 'kommer', 'kom'], se: ['to see', 'ser', 'såg'], ta: ['to take', 'tar', 'tog'], göra: ['to do', 'gör', 'gjorde'], förstå: ['to understand', 'förstår', 'förstod'], köpa: ['to buy', 'köper', 'köpte'], åka: ['to go (by vehicle)', 'åker', 'åkte'] } },
  lessons: [
    { id: 'hello', title: 'Hej!', en: 'Greetings and politeness',
      w: `hej|hi, hello
god morgon|good morning
god kväll|good evening
god natt|good night
hej då|bye
vi ses|see you
tack|thank you; please
tack så mycket|thank you very much
varsågod|here you go; you're welcome
ursäkta|excuse me
förlåt|sorry
ja|yes|adv
nej|no|adv
trevligt att träffas|nice to meet you`,
      t: [{ h: 'Hello and goodbye', p: '*hej* works with everyone. Swedes use one “you”, *du*, for friends, teachers and bosses alike.', ex: `hej = hi, hello
god morgon = good morning
god kväll = good evening
hej då = bye
vi ses = see you` },
      { h: 'Tack for everything', p: 'Swedish has no separate word for “please”: *tack* does both jobs.', ex: `tack så mycket = thank you very much
En kaffe, tack. = A coffee, please.
Varsågod! = Here you go! / You're welcome!
Ursäkta! = Excuse me!` },
      { h: 'Introducing yourself', ex: `Vad heter du? = What's your name?
Jag heter Anna. = My name is Anna.
Hur mår du? = How are you?
Jag mår bra, tack. = I'm well, thanks.
Trevligt att träffas! = Nice to meet you!`, tip: '*jag* is usually pronounced “yah”.' }],
      q: `? Order a coffee politely: => En kaffe, tack. || En kaffe, förlåt. || En kaffe, hej då.
? You bump into someone: => Förlåt! || Varsågod! || Vi ses!
? “What's your name?” => Vad heter du? || Hur mår du? || Var är du?` },
    { id: 'sounds', title: 'Ljuden', en: 'How to say what you read',
      w: `språk|language|n
väder|weather|n
öl|beer|c
hus|house|n
sju|seven|num
skön|comfortable, lovely|adj
kött|meat|n
köpa|to buy|v
ljus|light; candle|n
flicka|girl|c
pojke|boy|c
år|year|n`,
      t: [{ h: 'Three extra letters', tb: `*example|letter|sound
språk|å|aw, as in “law”
väder|ä|e, as in “bet”
öl|ö|“uh” with rounded lips, as in French “deux”` },
      { h: 'Soft and hard', p: 'Before **e, i, y, ä, ö**, the letters k, g and sk turn soft.', tb: `*example|letters|sound
köpa, kött|k + soft vowel|sh, tongue forward
göra|g + soft vowel|y, as in “yes”
skön, sju|sk + soft vowel, sj|a breathy “hw-sh” made far back
ljus|lj|y, as in “yes”
hus|u|“oo” with the lips pushed forward` },
      { h: 'The Swedish melody', p: 'Many two-syllable words have two beats, going down and then up. It is what makes Swedish sound sung.', ex: `flicka = girl
pojke = boy
tala = to speak`, tip: 'Listen to the recordings and copy the tune, not only the letters.' }],
      q: `e The k in *köpa* sounds like… => sh || k || g
e The g in *göra* sounds like… => y in “yes” || hard g || j in “jam”
e The å in *språk* sounds like… => aw in “law” || a in “cat” || ee` },
    { id: 'be', title: 'Jag är…', en: 'To be, and word order',
      w: `vara|to be|v
jag|I|pron
du|you|pron
han|he|pron
hon|she|pron
vi|we|pron
ni|you (several people)|pron
de|they|pron
trött|tired|adj
glad|happy|adj
här|here|adv
student|student|c
svensk/svenskt|Swedish|adj`,
      t: [{ h: 'One form for everyone', p: 'Swedish verbs do **not** change with the person. *är* is am, are and is.', tb: `*|English
jag är|I am
du är|you are
han är, hon är|he is, she is
vi är|we are
ni är|you (all) are
de är|they are`, tip: '*de* (they) is pronounced “dom”.' },
      { h: 'In sentences', ex: `Jag är trött. = I'm tired.
Hon är svensk. = She's Swedish.
Jag är student. = I'm a student.
Vi är här. = We're here.
Jag kommer från Kanada. = I'm from Canada.` },
      { h: 'The verb comes second', p: 'If something else starts the sentence, the verb stays in second place. In a question it goes first.', ex: `Idag är jag trött. = Today I'm tired.
Är du svensk? = Are you Swedish?
Är de här? = Are they here?` }],
      q: `? “She is Swedish.” => Hon är svensk. || Hon vara svensk. || Han är svensk.
? Idag ___ trött. (I am) => är jag || jag är || vara jag ## The verb stays second.
? “Are you here?” => Är du här? || Du här är? || Är här du är?
t vi ___ (vara) => är` },
    { id: 'nouns', title: 'En eller ett', en: 'Articles that come after the noun',
      w: `man|man, husband|c
kvinna|woman|c
barn|child|n
bok|book|c
bord|table|n
bil|car|c
vän|friend|c
stad|city, town|c
lägenhet|apartment|c
stor/stort|big|adj
liten/litet|small|adj
röd/rött|red|adj`,
      t: [{ h: 'A car, the car', p: 'About three quarters of nouns are **en**-words, the rest are **ett**-words. “The” is added to the **end**.', tb: `|*a|*the
en-word|en bil|bilen
en-word in -a|en flicka|flickan
ett-word|ett hus|huset`, tip: 'In this app *en*-words are blue and *ett*-words green.' },
      { h: 'Plurals', tb: `*one|*several|*the …s
en flicka|flickor|flickorna
en bil|bilar|bilarna
en bok|böcker|böckerna
ett hus|hus|husen
ett äpple|äpplen|äpplena`, p: 'Words in *-a* take **-or**, many en-words **-ar** or **-er**, and short ett-words do not change.' },
      { h: 'Adjectives agree', p: 'Add **-t** with ett-words and **-a** in the plural and after “the”.', ex: `en stor bil = a big car
ett stort hus = a big house
stora bilar = big cars
den röda bilen = the red car
Huset är stort. = The house is big.` }],
      q: `? “the car” => bilen || en bil || bilar
? “the house” => huset || husen || ett hus
? “a big house” => ett stort hus || ett stor hus || en stort hus
? “the red car” => den röda bilen || den röd bil || röda bilen den` },
    { id: 'numbers', title: 'Siffrorna', en: 'Numbers, age and prices',
      w: `ett|one; a|num
två|two|num
tre|three|num
fyra|four|num
fem|five|num
sex|six|num
åtta|eight|num
nio|nine|num
tio|ten|num
tjugo|twenty|num
hundra|one hundred|num
hur mycket|how much|adv
kosta|to cost|v`,
      t: [{ h: '0 to 19', tb: `|*|||*
0|noll||10|tio
1|ett||11|elva
2|två||12|tolv
3|tre||13|tretton
4|fyra||14|fjorton
5|fem||15|femton
6|sex||16|sexton
7|sju||17|sjutton
8|åtta||18|arton
9|nio||19|nitton` },
      { h: 'Up to 100', tb: `|*|||*
20|tjugo||50|femtio
21|tjugoett||60|sextio
30|trettio||70|sjuttio
35|trettiofem||80|åttio
40|fyrtio||90, 100|nittio, hundra`, tip: 'In speech the final -o of the tens often disappears: *tretti*, *femti*.' },
      { h: 'Age and prices', ex: `Hur gammal är du? = How old are you?
Jag är trettio år gammal. = I'm thirty years old.
Hur mycket kostar det? = How much does it cost?
Det kostar hundra kronor. = It costs a hundred kronor.` }],
      q: `? 35 => trettiofem || femtiotre || tretton fem
? “How much does it cost?” => Hur mycket kostar det? || Hur gammal är det? || Vad heter det?
e *femtio* = => 50 || 15 || 5
t 8 in Swedish: => åtta` },
    { id: 'have', title: 'Familjen', en: 'To have, family and my / your',
      w: `ha|to have|v
familj|family|c
mamma|mom|c
pappa|dad|c
bror|brother|c
syster|sister|c
son|son|c
dotter|daughter|c
hund|dog|c
katt|cat|c
hungrig|hungry|adj
törstig|thirsty|adj
det finns|there is, there are`,
      t: [{ h: 'Har: have and has', ex: `Jag har två bröder. = I have two brothers.
Har du barn? = Do you have children?
Hon har en hund. = She has a dog.` },
      { h: 'My, your, his', p: '*min* and *din* agree with the noun. *hans* (his), *hennes* (her) and *deras* (their) never change.', tb: `|*my|*your
en-word|min bil|din bil
ett-word|mitt hus|ditt hus
plural|mina böcker|dina böcker`, ex: `Min mamma bor i Malmö. = My mom lives in Malmö.
Är det din hund? = Is that your dog?
Det är hennes syster. = That's her sister.` },
      { h: 'Hungry, and there is', p: '*det finns* covers both “there is” and “there are”.', ex: `Jag är hungrig. = I'm hungry.
Är du törstig? = Are you thirsty?
Det finns en katt i huset. = There's a cat in the house.
Det finns två hotell här. = There are two hotels here.` }],
      q: `? “my house” => mitt hus || min hus || mina hus är
? “She has a dog.” => Hon har en hund. || Hon är en hund. || Hon har ett hund.
? “There are two hotels here.” => Det finns två hotell här. || Det har två hotell här. || Två hotell det här.
? “I'm hungry.” => Jag är hungrig. || Jag har hungrig. || Jag är törstig.` },
    { id: 'verbs', title: 'Jag läser svenska', en: 'The present tense',
      w: `tala|to speak|v
arbeta|to work|v
bo|to live (reside)|v
läsa|to read, to study|v
förstå|to understand|v
göra|to do, to make|v
svenska|Swedish (language)|c
engelska|English (language)|c
jobb|job|n
alltid|always|adv
lite|a little|adv
varje dag|every day|adv
inte|not|adv
gilla|to like|v`,
      t: [{ h: 'Ending in -r', p: 'The present nearly always ends in **-r**, and one form works for every person.', tb: `*infinitive|*present|meaning
tala|talar|speak, speaks
arbeta|arbetar|work, works
bo|bor|live, lives
läsa|läser|read, reads
göra|gör|do, does`, tip: 'The present also covers “-ing”: *Jag arbetar* = I work, I am working.' },
      { h: 'In sentences', ex: `Jag talar lite svenska. = I speak a little Swedish.
Var bor du? = Where do you live?
Vi arbetar varje dag. = We work every day.
Hon läser engelska. = She's studying English.` },
      { h: 'Not: inte', p: '*inte* comes right **after** the verb.', ex: `Jag förstår inte. = I don't understand.
Han arbetar inte idag. = He's not working today.
Jag gillar inte snö. = I don't like snow.
Jag gillar att läsa. = I like to read.` }],
      q: `? Hon ___ i Stockholm. (bo) => bor || bo || boar
? “I don't understand.” => Jag förstår inte. || Jag inte förstår. || Inte jag förstår.
? “We work every day.” => Vi arbetar varje dag. || Vi arbeta varje dag. || Vi varje dag arbetar.
t jag ___ (tala) => talar` },
    { id: 'questions', title: 'Frågor', en: 'Asking questions',
      w: `vad|what|pron
vem|who|pron
var|where|adv
när|when|adv
varför|why|adv
därför att|because|conj
hur|how|adv
ingenting|nothing|pron
aldrig|never|adv
veta|to know (a fact)|v
också|also, too|adv
men|but|conj`,
      t: [{ h: 'Question words', p: 'The verb follows the question word at once.', ex: `Vad är det? = What is that?
Vem är hon? = Who is she?
När arbetar du? = When do you work?
Varför läser du svenska? = Why are you studying Swedish?
Därför att jag gillar Sverige. = Because I like Sweden.` },
      { h: 'Ja, nej and jo', p: 'To say “yes” to a negative question, use *jo*.', ex: `Talar du engelska? = Do you speak English?
Ja, det gör jag. = Yes, I do.
Gillar du inte kaffe? = Don't you like coffee?
Jo! = Yes, I do!` },
      { h: 'Survival phrases', ex: `Jag vet inte. = I don't know.
Kan du säga det igen? = Can you say that again?
Lite långsammare, tack. = A bit slower, please.
Vad betyder det? = What does that mean?` }],
      q: `? ___ bor du? (where) => Var || Vem || När
? «Gillar du inte kaffe?» You do like it: => Jo! || Ja! || Nej!
? “I don't know.” => Jag vet inte. || Jag inte vet. || Jag vet nej.
e *Vem är det?* means… => Who is that? || Where is that? || What is that?` },
    { id: 'food', title: 'Fika!', en: 'Food and ordering',
      w: `äta|to eat|v
dricka|to drink|v
kaffe|coffee|n
vatten|water|n
bröd|bread|n
ost|cheese|c
fisk|fish|c
kyckling|chicken|c
äpple|apple|n
bulle|bun|c
nota|bill, check|c
utan|without|prep
god/gott|good, tasty|adj`,
      t: [{ h: 'Ordering', p: '*Jag skulle vilja ha…* (I would like to have) is polite. In a café, name it and add *tack*.', ex: `Jag skulle vilja ha en kaffe. = I'd like a coffee.
Jag tar fisken. = I'll have the fish.
Ett bord för två, tack. = A table for two, please.
Kan jag få notan? = Can I have the bill?`, tip: '*fika* is the Swedish coffee break: coffee, something sweet and a chat, often twice a day.' },
      { h: 'Likes', ex: `Jag gillar ost. = I like cheese.
Jag äter inte kött. = I don't eat meat.
Gillar du fisk? = Do you like fish?
Jag älskar kanelbullar! = I love cinnamon buns!` },
      { h: 'At the table', ex: `Vad rekommenderar du? = What do you recommend?
Jag är vegetarian. = I'm vegetarian.
Utan socker, tack. = Without sugar, please.
Det är jättegott! = It's really good!
Smaklig måltid! = Enjoy your meal!` }],
      q: `? Order politely: => Jag skulle vilja ha en kaffe. || Jag är en kaffe. || Ge kaffe nu.
e A *fika* is… => a coffee break || a fish dish || a bill
? “I don't eat meat.” => Jag äter inte kött. || Jag inte äter kött. || Jag äter kött nej.
? “without sugar” => utan socker || med socker || inte med` },
    { id: 'go', title: 'I stan', en: 'Going places and asking the way',
      w: `gå|to go, to walk|v
åka|to go (by vehicle)|v
affär|store, shop|c
station|station|c
flygplats|airport|c
tåg|train|n
buss|bus|c
biljett|ticket|c
vänster|left|adv
höger|right|adv
rakt fram|straight ahead|adv
nära|near|adv
långt|far|adv`,
      t: [{ h: 'On foot or by vehicle?', p: '*gå* is on foot. For a car, bus, train or plane, use *åka*.', ex: `Jag går till affären. = I'm walking to the store.
Vi åker till Göteborg. = We're going to Gothenburg.
Hon åker tåg. = She's taking the train.` },
      { h: 'The future: ska', p: '*ska* + infinitive is a plan.', ex: `Jag ska äta. = I'm going to eat.
Imorgon ska vi arbeta. = Tomorrow we're going to work.
Vad ska du göra? = What are you going to do?` },
      { h: 'Finding your way', ex: `Var är stationen? = Where is the station?
Gå till vänster. = Go left.
Gå rakt fram. = Go straight ahead.
Är det långt? = Is it far?
En biljett till Uppsala, tack. = A ticket to Uppsala, please.` }],
      q: `? By train to Gothenburg: => Vi åker till Göteborg. || Vi går till Göteborg. || Vi ska Göteborg.
? “I'm going to eat.” => Jag ska äta. || Jag ska att äta. || Jag går äter.
e *till höger* means… => to the right || to the left || straight ahead
? “the train” => tåget || tågen || ett tåg` },
    { id: 'time', title: 'Tiden', en: 'Days, time and daily routine',
      w: `idag|today|adv
imorgon|tomorrow|adv
igår|yesterday|adv
nu|now|adv
morgon|morning|c
vecka|week|c
klocka|clock|c
måndag|Monday|c
fredag|Friday|c
lördag|Saturday|c
söndag|Sunday|c
tidigt|early|adv
gå upp|to get up|v`,
      t: [{ h: 'The days', p: 'Not capitalized. Use *på*: *på måndag*.', ex: `måndag, tisdag, onsdag = Monday, Tuesday, Wednesday
torsdag, fredag = Thursday, Friday
lördag, söndag = Saturday, Sunday
På måndag arbetar jag. = On Monday I work.` },
      { h: 'What time is it?', p: 'Careful: *halv nio* is half **before** nine, so 8:30.', ex: `Vad är klockan? = What time is it?
Klockan är tre. = It's three o'clock.
Klockan är halv nio. = It's half past eight.
Lektionen börjar klockan nio. = The class starts at nine.` },
      { h: 'Daily routine', ex: `Jag går upp tidigt. = I get up early.
När går du upp? = When do you get up?
På morgonen dricker jag kaffe. = In the morning I drink coffee.
Jag går och lägger mig klockan elva. = I go to bed at eleven.` }],
      q: `e *halv nio* is… => 8:30 || 9:30 || 9:00
? “It's three o'clock.” => Klockan är tre. || Det klockan tre är. || Klockan har tre.
? “I get up early.” => Jag går upp tidigt. || Jag upp går tidigt. || Jag gå upp tidigt.
e *igår* means… => yesterday || tomorrow || today` },
    { id: 'past', title: 'Igår…', en: 'Talking about the past',
      w: `komma|to come|v
se|to see|v
ta|to take|v
titta på|to watch|v
film|movie|c
bio|movie theatre|c
igår kväll|last night|adv
förra veckan|last week|adv
mycket|very, a lot|adv
dålig|bad|adj
först|first|adv
sedan|then, afterwards|adv`,
      t: [{ h: 'The simple past', p: 'Verbs in *-ar* take **-ade**; most *-er* verbs take **-te** or **-de**. One form for everyone.', tb: `*infinitive|*past|meaning
tala|talade|spoke
arbeta|arbetade|worked
köpa|köpte|bought
bo|bodde|lived` },
      { h: 'Irregular ones to memorize', tb: `*infinitive|*past|meaning
vara|var|was, were
ha|hade|had
gå|gick|went, walked
se|såg|saw
göra|gjorde|did
äta|åt|ate
komma|kom|came` },
      { h: 'Telling someone about your day', ex: `Vad gjorde du igår? = What did you do yesterday?
Jag gick på bio med min syster. = I went to the movies with my sister.
Vi såg en mycket bra film. = We saw a very good movie.
Sedan åt vi pizza. = Then we ate pizza.`, tip: 'For “have done”, use *har* + a form in -t: *Jag har ätit* (I have eaten).' }],
      q: `? Past of «vara»: => var || är || varade
? “What did you do yesterday?” => Vad gjorde du igår? || Vad gör du igår? || Vad du gjorde igår?
? “We ate pizza.” => Vi åt pizza. || Vi äter pizza. || Vi ätte pizza.
t Past of «gå»: => gick` },
  ],
  scenes: [
    { id: 'fika', title: 'Dags för fika', en: 'Time for fika', place: 'Stockholm', decor: '☕ 🥮 🌲', after: 'food', cast: { A: ['Servitören', 'm'], B: ['Elsa', 'f'] },
      lines: `A Hej! Vad får det lov att vara? = Hi! What can I get you?
B Hej! En kaffe och en kanelbulle, tack. = Hi! A coffee and a cinnamon bun, please.
A Vill du ha mjölk i kaffet? = Do you want milk in the coffee?
B Ja tack, lite mjölk men inget socker. = Yes please, a little milk but no sugar.
A Det blir sjuttiofem kronor. = That's seventy-five kronor.
B Kan jag betala med kort? = Can I pay by card?
A Självklart. Varsågod! = Of course. Here you go!
B Tack så mycket. Hej då! = Thank you very much. Bye!`,
      quiz: [['What does Elsa want in her coffee?', 'A little milk', 'Sugar', 'Milk and sugar'], ['What does she eat?', 'A cinnamon bun', 'An apple', 'Cheese bread']] },
    { id: 'kurs', title: 'På kursen', en: 'At the language class', place: 'Lund', decor: '📚 🎓 🚲', after: 'questions', cast: { A: ['Oskar', 'm'], B: ['Leila', 'f'] },
      lines: `A Hej, är den här platsen ledig? = Hi, is this seat free?
B Ja, varsågod! Jag heter Leila. = Yes, go ahead! My name is Leila.
A Oskar. Trevligt att träffas! Var kommer du ifrån? = Oskar. Nice to meet you! Where are you from?
B Jag kommer från Kanada, men jag bor i Lund nu. = I'm from Canada, but I live in Lund now.
A Talar du franska? = Do you speak French?
B Ja, lite. Och jag läser svenska varje dag. = Yes, a little. And I study Swedish every day.
A Är svenska svårt? = Is Swedish hard?
B Nej, men jag förstår inte när ni talar snabbt! = No, but I don't understand when you talk fast!`,
      quiz: [['Where does Leila live now?', 'Lund', 'Stockholm', 'Canada'], ['When does she have trouble understanding?', 'When people talk fast', 'When she reads', 'On the phone']] },
  ],
  expressions: ['Övning ger färdighet. = Practice gives skill. = Practice makes perfect.', 'Bättre sent än aldrig. = Better late than never.', 'Borta bra men hemma bäst. = Away is good but home is best.', 'Det är ingen ko på isen. = There is no cow on the ice. = There’s no rush.'],
  channels: ['Easy Swedish|A2–B2|Street interviews with subtitles in two languages.', 'Say It In Swedish|A1–B1|Short, useful everyday phrases.', 'Swedish Linguist|A1–B1|Pronunciation and grammar made clear.'],
};
