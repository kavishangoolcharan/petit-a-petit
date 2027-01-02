// Norwegian (Bokmål), A1 to C1. This file has levels 1 and 2; the rest is in no-mid.js, no-adv.js and no-read.js.
// Format: see build.js.
import { MID } from './no-mid.js';
import { ADVANCED, MORE_SCENES, VERBS } from './no-adv.js';
import { READINGS, EXAM } from './no-read.js';
import { EITHER, ALSO, WORDS } from './no-words.js';

const verbs = Object.fromEntries(VERBS.split('\n').map((l) => { const [inf, ...rest] = l.split('|'); return [inf, rest]; }));

/** Other forms of a word, used to find it in an example sentence. */
function forms(w, tag) {
  const f = w.split('/')[0];
  if (tag === 'v') {
    const [first, ...rest] = f.split(' ');
    const v = verbs[first];
    return v ? v.slice(1).flatMap((x) => (rest.length ? [[x, ...rest].join(' ')] : [x])) : rest.length ? [] : [`${f}r`, `${f}t`, f.replace(/e$/, 'te')];
  }
  const ends = { m: ['en', 'n', 'er', 'r', 'ene', 'ne'], f: ['a', 'en', 'n', 'er', 'r', 'ene'], n: ['et', 't', 'er', 'r', 'ene', 'a'], adj: ['e', 't', 'ere'], noun: ['ne', 'ene'] }[tag] || [];
  const out = ends.map((e) => f + e);
  if (tag === 'f' && f.endsWith('e')) out.push(f.slice(0, -1) + 'a');
  if (tag === 'adj' && f.endsWith('et')) out.push(f.slice(0, -1) + 'de');
  return out;
}

export default {
  levels: [{ fr: 'First steps', cefr: 'A1', upto: 6 }, { fr: 'Everyday life', cefr: 'A1–A2', upto: 12 }, { fr: 'Stories and plans', cefr: 'A2', upto: 20 }, { fr: 'Linking ideas', cefr: 'A2–B1', upto: 28 },
    { fr: 'Opinions and what-ifs', cefr: 'B1', upto: 36 }, { fr: 'Nuance and society', cefr: 'B2', upto: 44 }, { fr: 'Precise and formal', cefr: 'C1', upto: 52 }],
  forms, phrasal: true, eitherGender: EITHER, readings: READINGS, exam: EXAM,
  praise: ['Veldig bra!', 'Perfekt!', 'Akkurat!', 'Riktig!'], greet: ['God dag!', 'God kveld!'],
  unlock: { gender: 'nouns', conj: 'verbs', past: 'past', perf: 'perfect' },
  genderRules: [['ing', 'm', 'en løsning'], ['het', 'm', 'en mulighet'], ['eri', 'n', 'et bakeri'], ['er', 'm', 'en lærer'], ['sjon', 'm', 'en stasjon'], ['else', 'm', 'en opplevelse'], ['dom', 'm', 'en barndom'], ['skap', 'n', 'et vennskap']],
  extra: { ...WORDS, en: 'a (masculine); one', ei: 'a (feminine)', et: 'a (neuter)', og: 'and', i: 'in', på: 'on, at', til: 'to, until', fra: 'from', med: 'with', for: 'for; too', av: 'of, by', å: 'to (before a verb)', det: 'it, that', den: 'it, the', som: 'who, which, as', 'så': 'so, then', meg: 'me', deg: 'you', min: 'my', din: 'your', mitt: 'my (neuter)', klokka: 'the clock, o’clock' },
  conj: { persons: ['jeg'], names: ['presens', 'preteritum', 'perfektum'], have: 'har', also: ALSO, verbs },
  lessons: [
    { id: 'hello', title: 'Hei!', en: 'Greetings and politeness',
      w: `hei|hi, hello
god morgen|good morning
god dag|good day, hello
god kveld|good evening
god natt|good night
ha det|bye
takk|thank you, thanks
tusen takk|thank you very much
vær så snill|please (asking a favour)
unnskyld|excuse me, sorry
ja|yes|adv
nei|no|adv
hyggelig å møte deg|nice to meet you`,
      t: [{ h: 'Hello and goodbye', p: '*hei* works with everyone, from friends to your boss. Norwegians are informal: there is only one everyday “you”, *du*.', ex: `hei = hi, hello
god morgen = good morning
god kveld = good evening
ha det = bye
vi ses = see you` },
      { h: 'Thanks for everything', p: 'Norwegian has no everyday word for “please”. Say *takk* at the end of a request instead.', ex: `tusen takk = thank you very much (a thousand thanks)
En kaffe, takk. = A coffee, please.
Vær så god. = Here you go. / You're welcome.
Unnskyld! = Excuse me!` },
      { h: 'Introducing yourself', ex: `Hva heter du? = What's your name?
Jeg heter Anna. = My name is Anna.
Hvordan går det? = How's it going?
Det går bra, takk. = It's going well, thanks.
Hyggelig å møte deg! = Nice to meet you!` }],
      q: `? Order a coffee politely: => En kaffe, takk. || En kaffe, unnskyld. || En kaffe, ha det.
? Get a stranger's attention: => Unnskyld! || Tusen takk! || God natt!
? “What's your name?” => Hva heter du? || Hvordan går det? || Hvor er du?` },
    { id: 'sounds', title: 'Lydene', en: 'How to say what you read',
      w: `øl|beer|n
båt|boat|m
vær|weather|n
hus|house|n
kjøtt|meat|n
skole|school|m
ski|ski|m
jente|girl|f
gutt|boy|m
bra|good, well|adj
år|year|n
sjø|sea, lake|m`,
      t: [{ h: 'Three extra letters', p: 'They come at the end of the alphabet.', tb: `*example|letter|sound
vær|æ|a, as in “cat”
øl|ø|“uh” with rounded lips, as in French “deux”
båt|å|aw, as in “law”` },
      { h: 'Letters that surprise you', tb: `*example|letters|sound
hus|u|“oo” with the lips pushed forward
skole|o|often “oo”
jente|j|y, as in “yes”
kjøtt|kj|a soft hiss, like the h in “huge”
ski|sk before i, y, ei|sh
sjø|sj, skj|sh` },
      { h: 'Silent letters and melody', p: 'The **d** in *god* and *land*, the **t** in *det* and the **g** in *-ig* are silent. Norwegian also sings: words go up and down in pitch.', ex: `god = good (say “goo”)
det = it, that (say “deh”)
hyggelig = nice, cosy (ends in “-lee”)
hva = what (silent h)` }],
      q: `e The å in *båt* sounds like… => aw in “law” || a in “cat” || ay
e *ski* starts with the sound… => sh || sk || k
e Which letter is silent in *hva*? => h || v || a` },
    { id: 'be', title: 'Jeg er…', en: 'To be, and word order',
      w: `være|to be|v
jeg|I|pron
du|you|pron
han|he|pron
hun|she|pron
vi|we|pron
dere|you (several people)|pron
de|they|pron
trøtt|tired, sleepy|adj
glad|happy|adj
her|here|adv
student|student|m
norsk|Norwegian|adj`,
      t: [{ h: 'One form for everyone', p: 'Norwegian verbs do **not** change with the person. *er* is am, are and is.', tb: `*|English
jeg er|I am
du er|you are
han er, hun er|he is, she is
vi er|we are
dere er|you (all) are
de er|they are` },
      { h: 'In sentences', ex: `Jeg er trøtt. = I'm tired.
Hun er norsk. = She's Norwegian.
Jeg er student. = I'm a student.
Vi er her. = We're here.
Jeg kommer fra Canada. = I'm from Canada.`, tip: '*jeg* is pronounced “yai” (rhymes with “my”), and *de* is pronounced “dee”.' },
      { h: 'The verb comes second', p: 'If something else starts the sentence, the verb stays in second place. In a question it goes first.', ex: `I dag er jeg trøtt. = Today I'm tired.
Er du norsk? = Are you Norwegian?
Er de her? = Are they here?` }],
      q: `? “She is Norwegian.” => Hun er norsk. || Hun være norsk. || Han er norsk.
? I dag ___ trøtt. (I am) => er jeg || jeg er || være jeg ## The verb stays second.
? “Are you here?” => Er du her? || Du her er? || Er her du er?
t vi ___ (være) => er` },
    { id: 'nouns', title: 'En, ei, et', en: 'Articles that come after the noun',
      w: `mann|man, husband|m
kvinne|woman|f
barn|child|n
bok|book|f
bord|table|n
bil|car|m
venn|friend|m
by|city, town|m
leilighet|apartment|m
stor/stort|big|adj
liten/lite|small|adj
rød/rødt|red|adj`,
      t: [{ h: 'A man, the man', p: 'Norwegian puts “the” at the **end** of the noun.', tb: `gender|*a|*the
masculine|en bil|bilen
feminine|ei bok|boka
neuter|et hus|huset`, tip: 'Feminine words can also be treated as masculine: *en bok, boken* is correct too.' },
      { h: 'Plurals', p: 'Most nouns add **-er**, and **-ene** for “the”. Short neuter nouns do not change.', tb: `*one|*several|*the …s
en bil|biler|bilene
ei bok|bøker|bøkene
et hus|hus|husene
en mann|menn|mennene` },
      { h: 'Adjectives agree', p: 'Add **-t** for neuter and **-e** for plural. After “the”, use *den, det, de* as well: the double “the”.', ex: `en stor bil = a big car
et stort hus = a big house
store biler = big cars
den røde bilen = the red car
Huset er stort. = The house is big.` }],
      q: `? “the car” => bilen || en bil || biler
? “the house” => huset || husen || et hus
? “a big house” => et stort hus || et stor hus || en stort hus
? “the red car” => den røde bilen || den rød bil || røde bilen den` },
    { id: 'numbers', title: 'Tallene', en: 'Numbers, age and prices',
      w: `en|one; a|num
to|two|num
tre|three|num
fire|four|num
fem|five|num
seks|six|num
sju|seven|num
åtte|eight|num
ni|nine|num
ti|ten|num
tjue|twenty|num
hundre|one hundred|num
hvor mye|how much|adv`,
      t: [{ h: '0 to 19', tb: `|*|||*
0|null||10|ti
1|en||11|elleve
2|to||12|tolv
3|tre||13|tretten
4|fire||14|fjorten
5|fem||15|femten
6|seks||16|seksten
7|sju||17|sytten
8|åtte||18|atten
9|ni||19|nitten` },
      { h: 'Up to 100', tb: `|*|||*
20|tjue||50|femti
21|tjueen||60|seksti
30|tretti||70|sytti
35|trettifem||80|åtti
40|førti||90, 100|nitti, hundre`, tip: 'Older people may say *syv* for 7, *tyve* for 20 and *femogtredve* for 35.' },
      { h: 'Age and prices', ex: `Hvor gammel er du? = How old are you?
Jeg er tretti år gammel. = I'm thirty years old.
Hvor mye koster det? = How much does it cost?
Det koster hundre kroner. = It costs a hundred kroner.` }],
      q: `? 35 => trettifem || femtitre || tretten fem
? “How much does it cost?” => Hvor mye koster det? || Hvor gammel er det? || Hva heter det?
e *femti* = => 50 || 15 || 5
t 8 in Norwegian: => åtte` },
    { id: 'have', title: 'Familien', en: 'To have, family and my / your',
      w: `ha|to have|v
familie|family|m
mor|mother|f
far|father|m
bror|brother|m
søster|sister|f
sønn|son|m
datter|daughter|f
hund|dog|m
katt|cat|m
sulten|hungry|adj
tørst|thirsty|adj
det er|there is; it is`,
      t: [{ h: 'Har: have and has', ex: `Jeg har to brødre. = I have two brothers.
Har du barn? = Do you have children?
Hun har en hund. = She has a dog.` },
      { h: 'My and your usually follow', p: 'The natural order is “the car my”: noun with “the”, then *min*, *din*. They agree with the noun.', tb: `gender|*my|*your
masculine|bilen min|bilen din
feminine|boka mi|boka di
neuter|huset mitt|huset ditt
plural|bøkene mine|bøkene dine`, ex: `Moren min bor i Bergen. = My mother lives in Bergen.
Er det hunden din? = Is that your dog?
hunden hans, hunden hennes = his dog, her dog` },
      { h: 'Hungry, and there is', ex: `Jeg er sulten. = I'm hungry.
Er du tørst? = Are you thirsty?
Det er en katt i hagen. = There's a cat in the garden.
Det er to hoteller her. = There are two hotels here.` }],
      q: `? “my house” => huset mitt || huset min || mitt huset
? “She has a dog.” => Hun har en hund. || Hun er en hund. || Hun har et hund.
? “There's a cat here.” => Det er en katt her. || Det har en katt her. || En katt det her.
? “I'm hungry.” => Jeg er sulten. || Jeg har sulten. || Jeg er tørst.` },
    { id: 'verbs', title: 'Jeg lærer norsk', en: 'The present tense',
      w: `snakke|to speak|v
jobbe|to work|v
bo|to live (reside)|v
lære|to learn|v
forstå|to understand|v
gjøre|to do|v
engelsk|English|adj
jobb|job|m
alltid|always|adv
litt|a little|adv
hver dag|every day|adv
å like|to like|v
ikke|not|adv`,
      t: [{ h: 'Add -r and you are done', p: 'Take the infinitive and add **-r**. The same form works for every person.', tb: `*infinitive|*present|meaning
å snakke|snakker|speak, speaks
å jobbe|jobber|work, works
å bo|bor|live, lives
å lære|lærer|learn, learns
å gjøre|gjør|do, does (irregular)`, tip: 'The present also covers “-ing”: *Jeg jobber* = I work, I am working.' },
      { h: 'In sentences', ex: `Jeg snakker litt norsk. = I speak a little Norwegian.
Hvor bor du? = Where do you live?
Vi jobber hver dag. = We work every day.
Hun lærer engelsk. = She's learning English.` },
      { h: 'Not: ikke', p: '*ikke* comes right **after** the verb.', ex: `Jeg forstår ikke. = I don't understand.
Han jobber ikke i dag. = He's not working today.
Jeg liker ikke snø. = I don't like snow.
Jeg liker å lese. = I like to read.` }],
      q: `? Hun ___ i Oslo. (bo) => bor || bo || boer
? “I don't understand.” => Jeg forstår ikke. || Jeg ikke forstår. || Ikke jeg forstår.
? “We work every day.” => Vi jobber hver dag. || Vi jobbe hver dag. || Vi hver dag jobber.
t jeg ___ (snakke) => snakker` },
    { id: 'questions', title: 'Spørsmål', en: 'Asking questions',
      w: `hva|what|pron
hvem|who|pron
hvor|where|adv
når|when|adv
hvorfor|why|adv
fordi|because|conj
hvordan|how|adv
ingenting|nothing|pron
aldri|never|adv
vite|to know (a fact)|v
også|also, too|adv
men|but|conj`,
      t: [{ h: 'Question words', p: 'Most start with **hv-**, and the h is silent. The verb follows at once.', ex: `Hva er det? = What is that?
Hvem er hun? = Who is she?
Når jobber du? = When do you work?
Hvorfor lærer du norsk? = Why are you learning Norwegian?
Fordi jeg liker Norge. = Because I like Norway.` },
      { h: 'Ja, nei and jo', p: 'To say “yes” to a negative question, use *jo*.', ex: `Snakker du engelsk? = Do you speak English?
Ja, det gjør jeg. = Yes, I do.
Liker du ikke kaffe? = Don't you like coffee?
Jo! = Yes, I do!` },
      { h: 'Survival phrases', ex: `Jeg vet ikke. = I don't know.
Kan du gjenta det? = Can you repeat that?
Litt saktere, takk. = A bit slower, please.
Hva betyr det? = What does that mean?` }],
      q: `? ___ bor du? (where) => Hvor || Hvem || Når
? «Liker du ikke kaffe?» You do like it: => Jo! || Ja! || Nei!
? “I don't know.” => Jeg vet ikke. || Jeg ikke vet. || Jeg vet nei.
e *Hvem er det?* means… => Who is that? || Where is that? || How is that?` },
    { id: 'food', title: 'På kafé', en: 'Food and ordering',
      w: `spise|to eat|v
drikke|to drink|v
kaffe|coffee|m
vann|water|n
brød|bread|n
ost|cheese|m
fisk|fish|m
laks|salmon|m
eple|apple|n
melk|milk|f
regning|bill, check|f
uten|without|prep
god/godt|good, tasty|adj`,
      t: [{ h: 'Ordering', p: '*Jeg vil gjerne ha…* (I would gladly have) is polite. In a café, just name it and add *takk*.', ex: `Jeg vil gjerne ha en kaffe. = I'd like a coffee.
Jeg tar laksen. = I'll have the salmon.
Et bord til to, takk. = A table for two, please.
Kan jeg få regningen? = Can I have the bill?` },
      { h: 'Likes', ex: `Jeg liker brunost. = I like brown cheese.
Jeg spiser ikke kjøtt. = I don't eat meat.
Liker du fisk? = Do you like fish?
Jeg er glad i kaffe. = I love coffee.`, tip: '*brunost*, sweet brown cheese on bread, is Norway\'s favourite lunch. Lunch itself is a packed *matpakke*.' },
      { h: 'At the table', ex: `Hva anbefaler du? = What do you recommend?
Jeg er vegetarianer. = I'm vegetarian.
Uten sukker, takk. = Without sugar, please.
Det er veldig godt! = It's very good!
Takk for maten! = Thanks for the food! (after every meal)` }],
      q: `? Order politely: => Jeg vil gjerne ha en kaffe. || Jeg er en kaffe. || Gi kaffe nå.
? After a meal, you say: => Takk for maten! || God natt! || Vær så snill!
? “I don't eat meat.” => Jeg spiser ikke kjøtt. || Jeg ikke spiser kjøtt. || Jeg spiser kjøtt nei.
? “without sugar” => uten sukker || med sukker || ikke med` },
    { id: 'go', title: 'I byen', en: 'Going places and asking the way',
      w: `gå|to go, to walk|v
reise|to travel|v
butikk|store, shop|m
stasjon|station|m
flyplass|airport|m
tog|train|n
buss|bus|m
billett|ticket|m
venstre|left|adv
høyre|right|adv
rett fram|straight ahead|adv
nær|near|adv
langt|far|adv`,
      t: [{ h: 'Going somewhere', p: '*gå* means to go **on foot**. With a vehicle, use *reise*, *kjøre* (drive) or *ta* (take).', ex: `Jeg går til butikken. = I'm walking to the store.
Vi tar toget til Bergen. = We're taking the train to Bergen.
De reiser til Norge. = They're travelling to Norway.` },
      { h: 'The future: skal', p: '*skal* + infinitive (without *å*) is a plan.', ex: `Jeg skal spise. = I'm going to eat.
I morgen skal vi jobbe. = Tomorrow we're going to work.
Hva skal du gjøre? = What are you going to do?` },
      { h: 'Finding your way', ex: `Hvor er stasjonen? = Where is the station?
Gå til venstre. = Go left.
Gå rett fram. = Go straight ahead.
Er det langt? = Is it far?
En billett til Oslo, takk. = A ticket to Oslo, please.` }],
      q: `? “We're taking the train.” => Vi tar toget. || Vi går toget. || Vi skal tog.
? “I'm going to eat.” => Jeg skal spise. || Jeg skal å spise. || Jeg går spiser.
e *til høyre* means… => to the right || to the left || straight ahead
? “the station” => stasjonen || stasjonet || en stasjon` },
    { id: 'time', title: 'Tiden', en: 'Days, time and daily routine',
      w: `i dag|today|adv
i morgen|tomorrow|adv
i går|yesterday|adv
nå|now|adv
morgen|morning|m
uke|week|f
klokke|clock|f
mandag|Monday|m
fredag|Friday|m
lørdag|Saturday|m
søndag|Sunday|m
tidlig|early|adv
stå opp|to get up|v`,
      t: [{ h: 'The days', p: 'Not capitalized. Use *på*: *på mandag*.', ex: `mandag, tirsdag, onsdag = Monday, Tuesday, Wednesday
torsdag, fredag = Thursday, Friday
lørdag, søndag = Saturday, Sunday
På mandag jobber jeg. = On Monday I work.` },
      { h: 'What time is it?', p: 'Careful: *halv ni* is half **before** nine, so 8:30.', ex: `Hva er klokka? = What time is it?
Klokka er tre. = It's three o'clock.
Klokka er halv ni. = It's half past eight.
Timen begynner klokka ni. = The class starts at nine.` },
      { h: 'Daily routine', ex: `Jeg står opp tidlig. = I get up early.
Når står du opp? = When do you get up?
Om morgenen drikker jeg kaffe. = In the morning I drink coffee.
Jeg legger meg klokka elleve. = I go to bed at eleven.` }],
      q: `e *halv ni* is… => 8:30 || 9:30 || 9:00
? “It's three o'clock.” => Klokka er tre. || Det klokka tre er. || Klokka har tre.
? “I get up early.” => Jeg står opp tidlig. || Jeg opp står tidlig. || Jeg stå opp tidlig.
e *i går* means… => yesterday || tomorrow || today` },
    { id: 'past', title: 'I går…', en: 'Talking about the past',
      w: `komme|to come|v
se|to see|v
kjøpe|to buy|v
ta|to take|v
film|movie|m
kino|movie theatre|m
i går kveld|last night|adv
forrige uke|last week|adv
veldig|very|adv
dårlig|bad|adj
først|first|adv
etterpå|afterwards|adv`,
      t: [{ h: 'The simple past', p: 'Regular verbs add **-et**, **-te** or **-dde**. Again, one form for everyone.', tb: `*infinitive|*past|meaning
å snakke|snakket|spoke
å spise|spiste|ate
å kjøpe|kjøpte|bought
å bo|bodde|lived` },
      { h: 'Irregular ones to memorize', tb: `*infinitive|*past|meaning
å være|var|was, were
å ha|hadde|had
å gå|gikk|went, walked
å se|så|saw
å gjøre|gjorde|did
å komme|kom|came
å ta|tok|took` },
      { h: 'Telling someone about your day', ex: `Hva gjorde du i går? = What did you do yesterday?
Jeg gikk på kino med søsteren min. = I went to the movies with my sister.
Vi så en veldig god film. = We saw a very good movie.
Etterpå spiste vi pizza. = Afterwards we ate pizza.`, tip: 'For “have done”, use *har* + participle: *Jeg har spist* (I have eaten).' }],
      q: `? Past of «være»: => var || er || værte
? “What did you do yesterday?” => Hva gjorde du i går? || Hva gjør du i går? || Hva du gjorde i går?
? “We ate pizza.” => Vi spiste pizza. || Vi spiser pizza. || Vi spist pizza.
t Past of «gå»: => gikk` },
    ...MID,
    ...ADVANCED,
  ],
  scenes: [
    { id: 'kafe', title: 'På kafeen', en: 'At the café', place: 'Oslo', decor: '☕ 🧇 ❄️', after: 'food', cast: { A: ['Baristaen', 'm'], B: ['Ingrid', 'f'] },
      lines: `A Hei! Hva skal det være? = Hi! What will it be?
B Hei! Jeg vil gjerne ha en kaffe og en vaffel. = Hi! I'd like a coffee and a waffle.
A Med brunost eller syltetøy? = With brown cheese or jam?
B Med brunost, takk. = With brown cheese, please.
A Det blir åttifem kroner. = That's eighty-five kroner.
B Kan jeg betale med kort? = Can I pay by card?
A Selvfølgelig. Vær så god! = Of course. Here you go!
B Tusen takk. Ha det! = Thank you very much. Bye!`,
      quiz: [['What does Ingrid have on her waffle?', 'Brown cheese', 'Jam', 'Nothing'], ['How does she pay?', 'By card', 'In cash', "She doesn't"]] },
    { id: 'tur', title: 'På tur', en: 'On a hike', place: 'Lofoten', decor: '🏔️ 🥾 🌊', after: 'questions', cast: { A: ['Lars', 'm'], B: ['Maya', 'f'] },
      lines: `A Hei! Hvor kommer du fra? = Hi! Where are you from?
B Hei! Jeg kommer fra Canada, men jeg bor i Tromsø nå. = Hi! I'm from Canada, but I live in Tromsø now.
A Så kult! Du snakker veldig bra norsk. = So cool! You speak very good Norwegian.
B Takk! Jeg lærer litt hver dag. = Thanks! I learn a little every day.
A Liker du å gå på tur? = Do you like hiking?
B Ja, men det er litt kaldt! = Yes, but it's a bit cold!
A Det finnes ikke dårlig vær, bare dårlige klær! = There's no bad weather, only bad clothes!`,
      quiz: [['Where does Maya live?', 'Tromsø', 'Lofoten', 'Canada'], ['According to Lars, what is the problem when it is cold?', 'Bad clothes', 'Bad weather', 'Bad food']] },
    ...MORE_SCENES,
  ],
  expressions: ['Det finnes ikke dårlig vær, bare dårlige klær. = There is no bad weather, only bad clothes.', 'Øvelse gjør mester. = Practice makes a master. = Practice makes perfect.', 'Bedre sent enn aldri. = Better late than never.', 'Borte bra, men hjemme best. = Away is good, but home is best.'],
  channels: ['Easy Norwegian|A2–B2|Street interviews with subtitles in two languages.', 'Norwegian Teacher Karin|A1–B1|Patient lessons on words, sounds and grammar.', 'Simple Norwegian|A1–B1|Short stories and explanations in slow Norwegian.'],
};
