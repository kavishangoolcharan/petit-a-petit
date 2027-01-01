// Dutch. Format: see build.js.
export default {
  praise: ['Heel goed!', 'Perfect!', 'Precies!', 'Goed zo!'], greet: ['Goedendag!', 'Goedenavond!'],
  unlock: { gender: 'nouns', conj: 'verbs', past: 'past' },
  genderRules: [['je', 'n', 'het meisje'], ['ing', 'c', 'de woning'], ['heid', 'c', 'de vrijheid'], ['tie', 'c', 'de vakantie'], ['ment', 'n', 'het moment'], ['er', 'c', 'de bakker']],
  extra: { de: 'the (common gender; all plurals)', het: 'the (neuter); it', een: 'a, one', en: 'and', van: 'of, from', in: 'in', op: 'on', naar: 'to (a place)', uit: 'from, out of', met: 'with', voor: 'for; before', te: 'to; too', om: 'at (a time); in order to', mij: 'me', me: 'me', je: 'you, your', er: 'there', mijn: 'my', jouw: 'your', uw: 'your (formal)', 'z’n': 'his' },
  conj: { persons: ['ik', 'jij', 'hij/zij', 'wij', 'jullie', 'zij'], names: ['tegenwoordige tijd', 'voltooide tijd'], aux: { h: 'heb hebt heeft hebben hebben hebben', e: 'ben bent is zijn zijn zijn' }, verbs: {
    werken: ['to work', 'werk werkt werkt werken werken werken', 'h gewerkt'], wonen: ['to live (reside)', 'woon woont woont wonen wonen wonen', 'h gewoond'], leren: ['to learn', 'leer leert leert leren leren leren', 'h geleerd'], maken: ['to make', 'maak maakt maakt maken maken maken', 'h gemaakt'],
    spreken: ['to speak', 'spreek spreekt spreekt spreken spreken spreken', 'h gesproken'], eten: ['to eat', 'eet eet eet eten eten eten', 'h gegeten'], drinken: ['to drink', 'drink drinkt drinkt drinken drinken drinken', 'h gedronken'], doen: ['to do', 'doe doet doet doen doen doen', 'h gedaan'],
    zijn: ['to be', 'ben bent is zijn zijn zijn', 'e geweest'], hebben: ['to have', 'heb hebt heeft hebben hebben hebben', 'h gehad'], gaan: ['to go', 'ga gaat gaat gaan gaan gaan', 'e gegaan'], komen: ['to come', 'kom komt komt komen komen komen', 'e gekomen'] } },
  lessons: [
    { id: 'hello', title: 'Hallo!', en: 'Greetings and politeness',
      w: `hallo|hello
hoi|hi
goedemorgen|good morning
goedemiddag|good afternoon
goedenavond|good evening
dag|bye; hello (neutral)
tot ziens|goodbye, see you
dank je wel|thank you (informal)
dank u wel|thank you (polite)
alsjeblieft|please; here you go (informal)
sorry|sorry
ja|yes|adv
nee|no|adv
aangenaam|nice to meet you`,
      t: [{ h: 'Hello and goodbye', ex: `hallo = hello
hoi = hi (friends)
goedemorgen = good morning
goedemiddag = good afternoon
goedenavond = good evening
tot ziens = goodbye`, tip: 'People also say *doei!* (bye!) all day long.' },
      { h: 'jij or u', p: '*jij* (or *je*) is the everyday “you”. *u* is polite, for older people and customers. Dutch people switch to *jij* quickly.', ex: `Hoe gaat het met je? = How are you? (to a friend)
Hoe gaat het met u? = How are you? (polite)
Goed, dank je. En met jou? = Good, thanks. And you?` },
      { h: 'Introducing yourself', ex: `Hoe heet je? = What's your name?
Ik heet Anna. = My name is Anna.
Aangenaam! = Nice to meet you!
Dank je wel. = Thank you.
Alsjeblieft. = Here you go. / Please.`, tip: 'The polite forms end in *u*: *dank u wel*, *alstublieft*.' }],
      q: `? Ask an older stranger how they are: => Hoe gaat het met u? || Hoe gaat het met je? || Hoe heet je?
? You hand a friend their coffee: => Alsjeblieft. || Dank je wel. || Aangenaam.
? It's 8 p.m. You say: => Goedenavond. || Goedemorgen. || Goedemiddag.` },
    { id: 'sounds', title: 'De klanken', en: 'How to say what you read',
      w: `goed|good, well|adj
huis|house|n
ijs|ice, ice cream|n
boek|book|n
deur|door|c
school|school|c
vuur|fire|n
water|water|n
mooi|beautiful|adj
trein|train|c
oud|old|adj
jaar|year|n`,
      t: [{ h: 'The famous g', p: 'Both **g** and **ch** are a scrape at the back of the throat, like the end of Scottish “loch”. In the south and in Belgium it is much softer.', ex: `goed = good
acht = eight
school = school (s + ch)` },
      { h: 'Vowel pairs', p: 'Two letters, one sound:', tb: `*example|letters|sound
boek|oe|oo, as in “food”
ijs, trein|ij, ei|between “eye” and “ay”
huis|ui|say “ow” with rounded, tight lips
deur|eu|say “ay” with rounded lips
oud|ou, au|ow, as in “house”
vuur|uu|say “ee” with rounded lips` },
      { h: 'Single or double', p: 'Double vowels are long, single vowels before a consonant are short. That is why the spelling changes in plurals: the sound stays the same.', ex: `man, mannen = man, men (short a)
maan, manen = moon, moons (long a)`, tip: 'The **w** is a soft v, **v** sounds close to f, and **j** is the y in “yes”.' }],
      q: `e The oe in *boek* sounds like… => oo in “food” || o in “go” || oy
e The g in *goed* is made… => at the back of the throat || with the lips || like a hard English g
e *ij* and *ei* sound… => the same || completely different || silent` },
    { id: 'be', title: 'Ik ben…', en: 'To be, and word order',
      w: `zijn|to be|v
ik|I|pron
jij|you (informal)|pron
u|you (polite)|pron
hij|he|pron
zij|she; they|pron
wij|we|pron
jullie|you (several people)|pron
moe|tired|adj
blij|happy, glad|adj
hier|here|adv
student|student|c`,
      t: [{ h: 'Zijn: to be', p: 'Unstressed, *jij, zij, wij* become *je, ze, we*.', tb: `|*zijn
ik|ben
jij, u|bent
hij, zij, het|is
wij|zijn
jullie, zij|zijn` },
      { h: 'In sentences', ex: `Ik ben moe. = I'm tired.
Ik ben student. = I'm a student.
Hij is Nederlands. = He's Dutch.
Wij zijn hier. = We're here.
Ik kom uit Canada. = I'm from Canada.`, tip: 'No “a” before a job: *Ik ben leraar.*' },
      { h: 'The verb comes second', p: 'The verb is always the second element. In questions it goes first, and with *jij* after it, the **-t** drops.', ex: `Vandaag ben ik moe. = Today I'm tired.
Ben je moe? = Are you tired?
Jij bent moe. = You are tired.` }],
      q: `? “We are here.” => Wij zijn hier. || Wij is hier. || Wij bent hier.
? Vandaag ___ moe. (I am) => ben ik || ik ben || is ik ## The verb stays in second place.
? “Are you tired?” (informal) => Ben je moe? || Bent je moe? || Je bent moe is?
t hij ___ (zijn) => is` },
    { id: 'nouns', title: 'De of het', en: 'Articles, plurals and adjectives',
      w: `man|man, husband|c
vrouw|woman, wife|c
kind|child|n
meisje|girl|n
tafel|table|c
auto|car|c
vriend|friend (male), boyfriend|c
stad|city|c
woning|home, apartment|c
groot|big|adj
klein|small|adj
rood|red|adj`,
      t: [{ h: 'Two kinds of nouns', p: 'About three quarters of nouns take **de**, the rest take **het**. In this app *de* words are blue and *het* words green.', tb: `|*the|*a
de-word|de tafel|een tafel
het-word|het huis|een huis
all plurals|de huizen|huizen`, tip: 'Small things in **-je** are always *het*: *het meisje*, *het kopje*.' },
      { h: 'Plurals: -en or -s', p: 'Most nouns add **-en**. Words ending in -el, -er, -en, -je add **-s**.', tb: `*one|*several
het boek|de boeken
het huis|de huizen
de tafel|de tafels
het meisje|de meisjes` },
      { h: 'Adjectives add -e', p: 'Before a noun the adjective gets **-e**, except with *een* + a het-word.', ex: `de grote stad = the big city
een grote stad = a big city
het kleine huis = the small house
een klein huis = a small house
De auto is rood. = The car is red.` }],
      q: `? ___ meisje => het || de
? ___ woning => de || het ## Nouns in -ing take de.
? “a small house” => een klein huis || een kleine huis || het klein huis
? Plural of «het boek»: => de boeken || het boeken || de boeks` },
    { id: 'numbers', title: 'De getallen', en: 'Numbers, age and prices',
      w: `een|one; a|num
twee|two|num
drie|three|num
vier|four|num
vijf|five|num
zes|six|num
zeven|seven|num
acht|eight|num
negen|nine|num
tien|ten|num
twintig|twenty|num
honderd|one hundred|num
hoeveel|how much, how many|adv`,
      t: [{ h: '0 to 19', tb: `|*|||*
0|nul||10|tien
1|één||11|elf
2|twee||12|twaalf
3|drie||13|dertien
4|vier||14|veertien
5|vijf||15|vijftien
6|zes||16|zestien
7|zeven||17|zeventien
8|acht||18|achttien
9|negen||19|negentien` },
      { h: 'Units before tens', p: 'Like “four and twenty”: **vierentwintig** = 24.', tb: `|*|||*
20|twintig||50|vijftig
21|eenentwintig||60|zestig
30|dertig||70|zeventig
35|vijfendertig||80|tachtig
40|veertig||90, 100|negentig, honderd` },
      { h: 'Age and prices', ex: `Hoe oud ben je? = How old are you?
Ik ben dertig jaar oud. = I'm thirty years old.
Hoeveel kost dit? = How much does this cost?
Het kost tien euro. = It costs ten euros.` }],
      q: `? 24 => vierentwintig || tweeënveertig || twintigvier ## Units first: four-and-twenty.
e *vijfendertig* = => 35 || 53 || 305
? “I'm thirty.” => Ik ben dertig. || Ik heb dertig. || Ik ben dertien.
t 12 in Dutch: => twaalf` },
    { id: 'have', title: 'De familie', en: 'To have, family and my / your',
      w: `hebben|to have|v
familie|family|c
moeder|mother|c
vader|father|c
broer|brother|c
zus|sister|c
zoon|son|c
dochter|daughter|c
hond|dog|c
kat|cat|c
honger|hunger|c
dorst|thirst|c
er is|there is
er zijn|there are`,
      t: [{ h: 'Hebben: to have', tb: `|*hebben
ik|heb
jij, u|hebt
hij, zij|heeft
wij|hebben
jullie, zij|hebben`, ex: `Ik heb twee broers. = I have two brothers.
Heb je kinderen? = Do you have children?` },
      { h: 'My, your, his', p: 'These never change, except *ons / onze* (our).', tb: `*Dutch|English
mijn|my
jouw, je|your
zijn|his
haar|her
ons huis, onze auto|our house, our car
hun|their`, ex: `Mijn moeder woont in Utrecht. = My mother lives in Utrecht.
Is dat jouw hond? = Is that your dog?` },
      { h: 'Feelings you “have”, and er is', ex: `Ik heb honger. = I'm hungry.
Heb je dorst? = Are you thirsty?
Er is een kat in de tuin. = There's a cat in the garden.
Er zijn twee stations. = There are two stations.` }],
      q: `? “I'm hungry.” => Ik heb honger. || Ik ben honger. || Ik heb hongerig.
? “There are two cats.” => Er zijn twee katten. || Er is twee katten. || Zijn er twee katten is.
? “her brother” => haar broer || zijn broer || hun broer
t zij (she) ___ (hebben) => heeft` },
    { id: 'verbs', title: 'Ik leer Nederlands', en: 'The present tense',
      w: `werken|to work|v
wonen|to live (reside)|v
leren|to learn|v
spreken|to speak|v
maken|to make|v
doen|to do|v
Nederlands|Dutch (language)|n
Engels|English (language)|n
werk|work, job|n
altijd|always|adv
een beetje|a little|adv
elke dag|every day|adv
graag|gladly (ik … graag: I like to)|adv`,
      t: [{ h: 'One easy pattern', p: 'Drop *-en* to get the stem. *ik* = stem, *jij* and *hij* = stem + **t**, plural = the full verb.', tb: `|*werken|*wonen|*leren
ik|werk|woon|leer
jij, u|werkt|woont|leert
hij, zij|werkt|woont|leert
wij, jullie, zij|werken|wonen|leren`, tip: 'The long vowel is written double when the syllable closes: *wonen* → *ik woon*.' },
      { h: 'In sentences', ex: `Ik spreek een beetje Nederlands. = I speak a little Dutch.
Waar woon je? = Where do you live?
Wij werken elke dag. = We work every day.
Hij leert Engels. = He's learning English.` },
      { h: 'Liking to do something: graag', ex: `Ik leer graag Nederlands. = I like learning Dutch.
Ik ben aan het werken. = I'm working (right now).
Wat doe je graag? = What do you like to do?`, tip: '*aan het* + verb is the “-ing” form: *Ik ben aan het koken.*' }],
      q: `? Hij ___ in Gent. (wonen) => woont || woon || wonen
? Wij ___ elke dag. (werken) => werken || werkt || werk
? “I like learning Dutch.” => Ik leer graag Nederlands. || Ik graag leer Nederlands. || Ik hou leren Nederlands.
t ik ___ (spreken) => spreek` },
    { id: 'questions', title: 'Niet, geen en vragen', en: 'Saying no and asking questions',
      w: `wat|what|pron
wie|who|pron
waar|where; true|adv
wanneer|when|adv
waarom|why|adv
omdat|because|conj
hoe|how|adv
niet|not|adv
geen|no, not a|det
niets|nothing|pron
begrijpen|to understand|v
weten|to know (a fact)|v
ook|also, too|adv`,
      t: [{ h: 'niet or geen?', p: '**geen** replaces *een* or no article. **niet** negates everything else and usually comes late in the sentence.', ex: `Ik heb geen auto. = I don't have a car.
Ik heb geen honger. = I'm not hungry.
Ik begrijp het niet. = I don't understand.
Dat is niet goed. = That's not good.` },
      { h: 'Question words', ex: `Wat is dat? = What is that?
Wie is zij? = Who is she?
Wanneer werk je? = When do you work?
Waarom leer je Nederlands? = Why are you learning Dutch?` },
      { h: 'Survival phrases', p: 'After *omdat*, the verb goes to the **end**.', ex: `Ik weet het niet. = I don't know.
Kunt u dat herhalen? = Can you repeat that?
Langzamer, alstublieft. = Slower, please.
Omdat ik hier woon. = Because I live here.`, tip: 'Dutch people love to switch to English. Ask: *Kunnen we Nederlands praten?* (Can we speak Dutch?)' }],
      q: `? Ik heb ___ auto. (no car) => geen || niet || nee
? “I don't understand.” => Ik begrijp het niet. || Ik niet begrijp het. || Ik begrijp geen het.
? ___ woon je? (where) => Waar || Wie || Wanneer
? Because I live here: => Omdat ik hier woon. || Omdat ik woon hier. || Omdat woon ik hier.` },
    { id: 'food', title: 'In het restaurant', en: 'Food and ordering',
      w: `eten|to eat; food|v
drinken|to drink|v
koffie|coffee|c
thee|tea|c
bier|beer|n
brood|bread|n
kaas|cheese|c
vlees|meat|n
vis|fish|c
appel|apple|c
rekening|bill, check|c
zonder|without|prep
lekker|tasty, nice|adj`,
      t: [{ h: 'Ordering', p: '*Ik wil graag* and *Mag ik…* (may I have) are both friendly and polite.', ex: `Mag ik een koffie, alstublieft? = May I have a coffee, please?
Ik wil graag de vis. = I'd like the fish.
Een tafel voor twee, alstublieft. = A table for two, please.
De rekening, alstublieft. = The bill, please.` },
      { h: 'Likes', ex: `Ik hou van kaas. = I love cheese.
Ik drink graag thee. = I like drinking tea.
Ik eet geen vlees. = I don't eat meat.
Vind je dit lekker? = Do you like this? (taste)`, tip: '*lekker* is for food, but also for weather, sleep and anything pleasant: *lekker weer!*' },
      { h: 'At the table', ex: `Wat raadt u aan? = What do you recommend?
Ik ben vegetariër. = I'm vegetarian.
Zonder suiker, alstublieft. = Without sugar, please.
Eet smakelijk! = Enjoy your meal!` }],
      q: `? Order politely: => Mag ik een koffie, alstublieft? || Ik wil koffie nu. || Geef koffie.
? “The bill, please.” => De rekening, alstublieft. || De tafel, alstublieft. || De kaas, alstublieft.
? “I don't eat meat.” => Ik eet geen vlees. || Ik eet niet een vlees. || Ik geen eet vlees.
? “without sugar” => zonder suiker || met suiker || geen met suiker` },
    { id: 'go', title: 'In de stad', en: 'Going places and asking the way',
      w: `gaan|to go|v
fiets|bicycle|c
winkel|store, shop|c
station|train station|n
luchthaven|airport|c
bus|bus|c
kaartje|ticket|n
links|left|adv
rechts|right|adv
rechtdoor|straight ahead|adv
dichtbij|nearby|adv
ver|far|adv`,
      t: [{ h: 'Gaan: to go', tb: `|*gaan
ik|ga
jij, u|gaat
hij, zij|gaat
wij, jullie, zij|gaan`, ex: `Ik ga naar Amsterdam. = I'm going to Amsterdam.
We gaan met de fiets. = We're going by bike.` },
      { h: 'Going to do something', p: '*gaan* + verb is the near future. The second verb goes to the **end**.', ex: `Ik ga eten. = I'm going to eat.
Morgen gaan we werken. = Tomorrow we're going to work.
Wat ga je doen? = What are you going to do?` },
      { h: 'Finding your way', ex: `Waar is het station? = Where is the train station?
Ga hier naar links. = Go left here.
U gaat rechtdoor. = You go straight ahead.
Is het ver? = Is it far?
Het is dichtbij. = It's nearby.`, tip: 'Watch out for the *fietspad*, the red bike path. Bikes have priority!' }],
      q: `? “I'm going to Amsterdam.” => Ik ga naar Amsterdam. || Ik ga in Amsterdam. || Ik ga Amsterdam te.
? “We're going to eat.” => We gaan eten. || We gaan te eten. || We eten gaan.
e *naar rechts* means… => to the right || to the left || straight ahead
t jij ___ (gaan) => gaat` },
    { id: 'time', title: 'De tijd', en: 'Days, time and daily routine',
      w: `vandaag|today|adv
morgen|tomorrow|adv
gisteren|yesterday|adv
nu|now|adv
ochtend|morning|c
week|week|c
uur|hour; o'clock|n
maandag|Monday|c
vrijdag|Friday|c
zaterdag|Saturday|c
zondag|Sunday|c
vroeg|early|adv
opstaan|to get up|v`,
      t: [{ h: 'The days', p: 'Days are not capitalized. Use *op*: *op maandag*.', ex: `maandag, dinsdag, woensdag = Monday, Tuesday, Wednesday
donderdag, vrijdag = Thursday, Friday
zaterdag, zondag = Saturday, Sunday
Op maandag werk ik. = On Monday I work.` },
      { h: 'What time is it?', p: 'Careful: *half negen* is half **before** nine, so 8:30.', ex: `Hoe laat is het? = What time is it?
Het is drie uur. = It's three o'clock.
Het is half negen. = It's half past eight.
De les begint om negen uur. = The class starts at nine.` },
      { h: 'Verbs that split', p: '*opstaan* splits in two: the small part goes to the end.', ex: `Ik sta vroeg op. = I get up early.
Hoe laat sta je op? = What time do you get up?
Ik bel je morgen op. = I'll call you tomorrow.` }],
      q: `e *half negen* is… => 8:30 || 9:30 || 9:00
? “I get up early.” => Ik sta vroeg op. || Ik opsta vroeg. || Ik sta op vroeg.
? ___ maandag werk ik. => Op || Om || In
? “The class starts at nine.” => De les begint om negen uur. || De les begint op negen uur. || De les om negen uur begint.` },
    { id: 'past', title: 'Gisteren heb ik…', en: 'Talking about the past',
      w: `komen|to come|v
zien|to see|v
kopen|to buy|v
film|movie|c
bioscoop|movie theatre|c
gisteravond|last night|adv
vorige week|last week|adv
heel|very; whole|adv
slecht|bad|adj
eerst|first|adv
daarna|after that|adv
al|already|adv`,
      t: [{ h: 'The perfect', p: 'Dutch talks about the past with **hebben** + a participle at the **end**. Regular ones: **ge-** + stem + **t** or **d**.', ex: `Ik heb gewerkt. = I worked.
Wat heb je gedaan? = What did you do?
We hebben een film gezien. = We saw a movie.`, tip: 'Which ending? If the stem ends in a sound from *’t kofschip* (t, k, f, s, ch, p), write **-t**. Otherwise **-d**: *geleerd*.' },
      { h: 'Movement takes zijn', ex: `Ik ben naar Parijs gegaan. = I went to Paris.
Ze is gisteren gekomen. = She came yesterday.
Zijn jullie thuis gebleven? = Did you stay home?` },
      { h: 'Irregular ones, and was', p: 'For “was” and “had” use the short past: *was / waren*, *had / hadden*.', tb: `*verb|*participle|meaning
doen|gedaan|done
zien|gezien|seen
eten|gegeten|eaten
kopen|gekocht|bought
spreken|gesproken|spoken`, ex: `De film was heel goed. = The movie was very good.
Daarna hebben we gegeten. = After that we ate.` }],
      q: `? “What did you do?” => Wat heb je gedaan? || Wat heb gedaan je? || Wat ben je gedaan?
? Ik ___ naar Parijs gegaan. => ben || heb || was ## Movement: zijn.
? “We saw a movie.” => We hebben een film gezien. || We hebben gezien een film. || We zijn een film gezien.
t Past participle of «werken»: => gewerkt` },
  ],
  scenes: [
    { id: 'markt', title: 'Op de markt', en: 'At the market', place: 'Utrecht', decor: '🧀 🚲 🌷', after: 'food', cast: { A: ['Verkoper', 'm'], B: ['Noor', 'f'] },
      lines: `A Goedemorgen! Zegt u het maar. = Good morning! What can I get you?
B Goedemorgen. Ik wil graag een stuk kaas. = Good morning. I'd like a piece of cheese.
A Jonge kaas of oude kaas? = Young cheese or old cheese?
B Oude kaas, alstublieft. Mag ik een beetje proeven? = Old cheese, please. May I taste a little?
A Natuurlijk, alstublieft. = Of course, here you go.
B Mmm, heel lekker! Hoeveel kost het? = Mmm, very tasty! How much is it?
A Zes euro vijftig. = Six euros fifty.
B Dank u wel. Tot ziens! = Thank you. Goodbye!`,
      quiz: [['Which cheese does Noor choose?', 'Old', 'Young', 'Both'], ['How much does it cost?', '€6.50', '€5.60', '€16']] },
    { id: 'fietsen', title: 'Nieuwe buren', en: 'New neighbours', place: 'Amsterdam', decor: '🚲 🏠 🌧️', after: 'questions', cast: { A: ['Daan', 'm'], B: ['Chloe', 'f'] },
      lines: `A Hoi! Ben jij de nieuwe buurvrouw? = Hi! Are you the new neighbour?
B Ja! Ik ben Chloe. Aangenaam. = Yes! I'm Chloe. Nice to meet you.
A Ik heet Daan. Waar kom je vandaan? = My name is Daan. Where are you from?
B Ik kom uit Canada. Ik leer nu Nederlands. = I'm from Canada. I'm learning Dutch now.
A Wat goed! Heb je al een fiets? = Great! Do you have a bike already?
B Nee, ik heb nog geen fiets. = No, I don't have a bike yet.
A Je hebt in Amsterdam echt een fiets nodig! = You really need a bike in Amsterdam!
B Dat weet ik, maar het regent altijd! = I know, but it's always raining!`,
      quiz: [["What doesn't Chloe have yet?", 'A bike', 'A house', 'A job'], ['What does she say about the weather?', 'It always rains', "It's sunny", "It's snowing"]] },
  ],
  expressions: ['Langzaam maar zeker. = Slowly but surely.', 'Oefening baart kunst. = Practice gives birth to skill. = Practice makes perfect.', 'Beter laat dan nooit. = Better late than never.', 'Nu komt de aap uit de mouw. = Now the monkey comes out of the sleeve. = The truth comes out.'],
  channels: ['Easy Dutch|A2–B2|Street interviews with subtitles in two languages.', 'Learn Dutch with Bart de Pau|A1–B1|A huge library of short grammar lessons.', 'Dutchies to be|A1–B1|Friendly lessons on everyday Dutch.'],
};
