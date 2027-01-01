// Danish. Format: see build.js.
export default {
  praise: ['Rigtig godt!', 'Perfekt!', 'Præcis!', 'Rigtigt!'], greet: ['Goddag!', 'Godaften!'],
  unlock: { gender: 'nouns', conj: 'verbs', past: 'past' },
  genderRules: [['e', 'c', 'en kvinde'], ['ing', 'c', 'en regning'], ['hed', 'c', 'en lejlighed'], ['er', 'c', 'en lærer'], ['ion', 'c', 'en station'], ['eri', 'n', 'et bageri'], ['um', 'n', 'et museum']],
  extra: { en: 'a (common gender); one', et: 'a (neuter)', og: 'and', i: 'in', på: 'on, at', til: 'to, until', fra: 'from', med: 'with', for: 'for; too', af: 'of, by', at: 'to; that', det: 'it, that', den: 'it, the', som: 'who, which, as', 'så': 'so, then', mig: 'me', dig: 'you', min: 'my', din: 'your', mit: 'my (neuter)' },
  conj: { persons: ['jeg'], names: ['nutid', 'datid'], verbs: {
    tale: ['to speak', 'taler', 'talte'], arbejde: ['to work', 'arbejder', 'arbejdede'], bo: ['to live (reside)', 'bor', 'boede'], lære: ['to learn', 'lærer', 'lærte'], spise: ['to eat', 'spiser', 'spiste'], drikke: ['to drink', 'drikker', 'drak'],
    være: ['to be', 'er', 'var'], have: ['to have', 'har', 'havde'], gå: ['to go, to walk', 'går', 'gik'], komme: ['to come', 'kommer', 'kom'], se: ['to see', 'ser', 'så'], tage: ['to take', 'tager', 'tog'], gøre: ['to do', 'gør', 'gjorde'], forstå: ['to understand', 'forstår', 'forstod'], købe: ['to buy', 'køber', 'købte'], rejse: ['to travel', 'rejser', 'rejste'] } },
  lessons: [
    { id: 'hello', title: 'Hej!', en: 'Greetings and politeness',
      w: `hej|hi, hello
godmorgen|good morning
goddag|good day, hello
godaften|good evening
godnat|good night
farvel|goodbye
vi ses|see you
tak|thank you; please
mange tak|many thanks
undskyld|excuse me, sorry
ja|yes|adv
nej|no|adv
velbekomme|you're welcome; enjoy`,
      t: [{ h: 'Hello and goodbye', p: '*hej* works with everyone, and *hej hej* means bye. Danes use one everyday “you”, *du*.', ex: `hej = hi, hello
godmorgen = good morning
godaften = good evening
farvel = goodbye
vi ses = see you` },
      { h: 'Tak for everything', p: 'Danish has no separate word for “please”. Use *tak*, or *Må jeg bede om…* (may I ask for).', ex: `mange tak = many thanks
En kaffe, tak. = A coffee, please.
Værsgo! = Here you go!
Undskyld! = Excuse me!` },
      { h: 'Introducing yourself', ex: `Hvad hedder du? = What's your name?
Jeg hedder Anna. = My name is Anna.
Hvordan går det? = How's it going?
Det går godt, tak. = It's going well, thanks.
Hyggeligt at møde dig! = Nice to meet you!` }],
      q: `? Order a coffee politely: => En kaffe, tak. || En kaffe, undskyld. || En kaffe, farvel.
? Get a stranger's attention: => Undskyld! || Mange tak! || Godnat!
? “What's your name?” => Hvad hedder du? || Hvordan går det? || Hvor er du?` },
    { id: 'sounds', title: 'Lydene', en: 'How to say what you read',
      w: `øl|beer|c
båd|boat|c
vejr|weather|n
hus|house|n
mad|food|c
rød/rødt|red|adj
gade|street|c
pige|girl|c
dreng|boy|c
hygge|cosiness, good company|c
år|year|n
bog|book|c`,
      t: [{ h: 'Three extra letters', tb: `*example|letter|sound
læse|æ|e, as in “bet”
øl|ø|“uh” with rounded lips, as in French “deux”
båd|å|aw, as in “law”` },
      { h: 'The soft d', p: 'After a vowel, **d** is soft: put the tip of your tongue **behind your lower teeth** and say “th” as in “this”. It sounds almost like an l.', ex: `mad = food
rød = red
gade = street` },
      { h: 'Danes swallow letters', p: 'Spoken Danish drops many sounds, so trust your ears more than the spelling.', tb: `*example|what happens
hvad|say “va”: silent h and d
pige|the g becomes y: “pee-uh”
bog|the g fades: “bow”
vejr|say “vair”
jeg|say “yai”`, tip: 'Some words have a *stød*, a tiny catch in the throat like the break in “uh-oh”: *hus*, *ven*.' }],
      q: `e The d in *mad* is… => soft, almost like an l || a hard English d || a t
e *hvad* is pronounced… => va || h-vad || what
e The å in *båd* sounds like… => aw in “law” || a in “cat” || ay` },
    { id: 'be', title: 'Jeg er…', en: 'To be, and word order',
      w: `være|to be|v
jeg|I|pron
du|you|pron
han|he|pron
hun|she|pron
vi|we|pron
I|you (several people)|pron
de|they|pron
træt|tired|adj
glad|happy|adj
her|here|adv
studerende|student|c
dansk|Danish|adj`,
      t: [{ h: 'One form for everyone', p: 'Danish verbs do **not** change with the person. *er* is am, are and is.', tb: `*|English
jeg er|I am
du er|you are
han er, hun er|he is, she is
vi er|we are
I er|you (all) are
de er|they are`, tip: '*I* with a capital means “you all”. *De* with a capital is a very formal “you”, rarely used now.' },
      { h: 'In sentences', ex: `Jeg er træt. = I'm tired.
Hun er dansk. = She's Danish.
Jeg er studerende. = I'm a student.
Vi er her. = We're here.
Jeg kommer fra Canada. = I'm from Canada.` },
      { h: 'The verb comes second', p: 'If something else starts the sentence, the verb stays in second place. In a question it goes first.', ex: `I dag er jeg træt. = Today I'm tired.
Er du dansk? = Are you Danish?
Er de her? = Are they here?` }],
      q: `? “She is Danish.” => Hun er dansk. || Hun være dansk. || Han er dansk.
? I dag ___ træt. (I am) => er jeg || jeg er || være jeg ## The verb stays second.
? “Are you here?” => Er du her? || Du her er? || Er her du er?
t vi ___ (være) => er` },
    { id: 'nouns', title: 'En eller et', en: 'Articles that come after the noun',
      w: `mand|man, husband|c
kvinde|woman|c
barn|child|n
bord|table|n
bil|car|c
ven|friend|c
by|city, town|c
lejlighed|apartment|c
stor/stort|big|adj
lille|small|adj
ny/nyt|new|adj
smuk/smukt|beautiful|adj`,
      t: [{ h: 'A car, the car', p: 'About three quarters of nouns take **en**, the rest **et**. “The” is added to the **end**.', tb: `|*a|*the
common|en bil|bilen
common, ending in -e|en kvinde|kvinden
neuter|et hus|huset`, tip: 'In this app *en*-words are blue and *et*-words green.' },
      { h: 'Plurals', p: 'Most add **-er** or **-e**; some do not change.', tb: `*one|*several|*the …s
en bil|biler|bilerne
et hus|huse|husene
en ven|venner|vennerne
et barn|børn|børnene` },
      { h: 'Adjectives agree', p: 'Add **-t** for neuter, **-e** for plural. With an adjective, “the” moves to the front: *den, det, de*.', ex: `en stor bil = a big car
et stort hus = a big house
store biler = big cars
den røde bil = the red car
Huset er stort. = The house is big.`, tip: 'Unlike Norwegian and Swedish, Danish says “the” only once: *den røde bil*, not *den røde bilen*.' }],
      q: `? “the car” => bilen || en bil || biler
? “the house” => huset || husen || et hus
? “a big house” => et stort hus || et stor hus || en stort hus
? “the red car” => den røde bil || den røde bilen || rød bilen` },
    { id: 'numbers', title: 'Tallene', en: 'Numbers, age and prices',
      w: `en|one; a|num
to|two|num
tre|three|num
fire|four|num
fem|five|num
seks|six|num
syv|seven|num
otte|eight|num
ni|nine|num
ti|ten|num
tyve|twenty|num
halvtreds|fifty|num
hundrede|one hundred|num
hvor meget|how much|adv`,
      t: [{ h: '0 to 19', tb: `|*|||*
0|nul||10|ti
1|en||11|elleve
2|to||12|tolv
3|tre||13|tretten
4|fire||14|fjorten
5|fem||15|femten
6|seks||16|seksten
7|syv||17|sytten
8|otte||18|atten
9|ni||19|nitten` },
      { h: 'The famous tens', p: 'From 50 up, Danish counts in **twenties**. 60 is *tres* (three twenties), and 50 is *halvtreds*, “half third”: two and a half twenties. Just learn them as words.', tb: `|*|||*
20|tyve||60|tres
30|tredive||70|halvfjerds
40|fyrre||80|firs
50|halvtreds||90|halvfems
100|hundrede||21|enogtyve`, tip: 'Units come before tens: 35 is *femogtredive*, five-and-thirty.' },
      { h: 'Age and prices', ex: `Hvor gammel er du? = How old are you?
Jeg er tredive år gammel. = I'm thirty years old.
Hvor meget koster det? = How much does it cost?
Det koster halvtreds kroner. = It costs fifty kroner.` }],
      q: `e *halvtreds* = => 50 || 30 || 60
? 35 => femogtredive || tredivefem || treoghalvtreds
e *tres* = => 60 || 3 || 30
t 8 in Danish: => otte` },
    { id: 'have', title: 'Familien', en: 'To have, family and my / your',
      w: `have|to have|v
familie|family|c
mor|mother|c
far|father|c
bror|brother|c
søster|sister|c
søn|son|c
datter|daughter|c
hund|dog|c
kat|cat|c
sulten|hungry|adj
tørstig|thirsty|adj
der er|there is, there are`,
      t: [{ h: 'Har: have and has', ex: `Jeg har to brødre. = I have two brothers.
Har du børn? = Do you have children?
Hun har en hund. = She has a dog.` },
      { h: 'My, your, his', p: '*min* and *din* agree with the noun. *hans* (his), *hendes* (her) and *deres* (their) never change.', tb: `|*my|*your
common|min bil|din bil
neuter|mit hus|dit hus
plural|mine bøger|dine bøger`, ex: `Min mor bor i Aarhus. = My mother lives in Aarhus.
Er det din hund? = Is that your dog?
Det er hendes søster. = That's her sister.` },
      { h: 'Hungry, and there is', ex: `Jeg er sulten. = I'm hungry.
Er du tørstig? = Are you thirsty?
Der er en kat i haven. = There's a cat in the garden.
Der er to hoteller her. = There are two hotels here.` }],
      q: `? “my house” => mit hus || min hus || mine hus
? “She has a dog.” => Hun har en hund. || Hun er en hund. || Hun har et hund.
? “There's a cat here.” => Der er en kat her. || Der har en kat her. || En kat der her.
? “I'm hungry.” => Jeg er sulten. || Jeg har sulten. || Jeg er tørstig.` },
    { id: 'verbs', title: 'Jeg lærer dansk', en: 'The present tense',
      w: `tale|to speak|v
arbejde|to work|v
bo|to live (reside)|v
lære|to learn|v
forstå|to understand|v
gøre|to do|v
engelsk|English|adj
job|job|n
altid|always|adv
lidt|a little|adv
hver dag|every day|adv
ikke|not|adv
kunne lide|to like|v`,
      t: [{ h: 'Add -r and you are done', p: 'Take the infinitive and add **-r**. The same form works for every person.', tb: `*infinitive|*present|meaning
tale|taler|speak, speaks
arbejde|arbejder|work, works
bo|bor|live, lives
lære|lærer|learn, learns
gøre|gør|do, does (irregular)`, tip: 'The present also covers “-ing”: *Jeg arbejder* = I work, I am working.' },
      { h: 'In sentences', ex: `Jeg taler lidt dansk. = I speak a little Danish.
Hvor bor du? = Where do you live?
Vi arbejder hver dag. = We work every day.
Hun lærer engelsk. = She's learning English.` },
      { h: 'Not, and liking', p: '*ikke* comes right **after** the verb. “To like” is *kunne lide*: *jeg kan lide*.', ex: `Jeg forstår ikke. = I don't understand.
Han arbejder ikke i dag. = He's not working today.
Jeg kan lide kaffe. = I like coffee.
Jeg kan ikke lide regn. = I don't like rain.` }],
      q: `? Hun ___ i København. (bo) => bor || bo || boer
? “I don't understand.” => Jeg forstår ikke. || Jeg ikke forstår. || Ikke jeg forstår.
? “I like coffee.” => Jeg kan lide kaffe. || Jeg lider kaffe. || Jeg er kaffe lide.
t jeg ___ (tale) => taler` },
    { id: 'questions', title: 'Spørgsmål', en: 'Asking questions',
      w: `hvad|what|pron
hvem|who|pron
hvor|where|adv
hvornår|when|adv
hvorfor|why|adv
fordi|because|conj
hvordan|how|adv
ingenting|nothing|pron
aldrig|never|adv
vide|to know (a fact)|v
også|also, too|adv
men|but|conj`,
      t: [{ h: 'Question words', p: 'They start with **hv-**, and the h is silent. The verb follows at once.', ex: `Hvad er det? = What is that?
Hvem er hun? = Who is she?
Hvornår arbejder du? = When do you work?
Hvorfor lærer du dansk? = Why are you learning Danish?
Fordi jeg bor i Danmark. = Because I live in Denmark.` },
      { h: 'Ja, nej and jo', p: 'To say “yes” to a negative question, use *jo*.', ex: `Taler du engelsk? = Do you speak English?
Ja, det gør jeg. = Yes, I do.
Kan du ikke lide kaffe? = Don't you like coffee?
Jo! = Yes, I do!` },
      { h: 'Survival phrases', ex: `Det ved jeg ikke. = I don't know.
Kan du sige det igen? = Can you say that again?
Lidt langsommere, tak. = A bit slower, please.
Hvad betyder det? = What does that mean?` }],
      q: `? ___ bor du? (where) => Hvor || Hvem || Hvornår
? «Kan du ikke lide kaffe?» You do like it: => Jo! || Ja! || Nej!
? “I don't know.” => Det ved jeg ikke. || Jeg ikke ved det er. || Det jeg ved nej.
e *Hvem er det?* means… => Who is that? || Where is that? || How is that?` },
    { id: 'food', title: 'På café', en: 'Food and ordering',
      w: `spise|to eat|v
drikke|to drink|v
kaffe|coffee|c
vand|water|n
brød|bread|n
ost|cheese|c
fisk|fish|c
kylling|chicken|c
kød|meat|n
æble|apple|n
kage|cake|c
regning|bill, check|c
uden|without|prep
god/godt|good|adj`,
      t: [{ h: 'Ordering', p: '*Jeg vil gerne have…* (I would gladly have) is the polite phrase for everything.', ex: `Jeg vil gerne have en kaffe. = I'd like a coffee.
Jeg tager fisken. = I'll have the fish.
Et bord til to, tak. = A table for two, please.
Må jeg bede om regningen? = May I have the bill?` },
      { h: 'Likes', ex: `Jeg kan godt lide ost. = I really like cheese.
Jeg spiser ikke kød. = I don't eat meat.
Kan du lide fisk? = Do you like fish?
Jeg elsker kage! = I love cake!`, tip: '*smørrebrød*, open rye-bread sandwiches piled high, is the classic Danish lunch.' },
      { h: 'At the table', ex: `Hvad anbefaler du? = What do you recommend?
Jeg er vegetar. = I'm vegetarian.
Uden sukker, tak. = Without sugar, please.
Det smager godt! = It tastes good!
Tak for mad! = Thanks for the food! (after every meal)` }],
      q: `? Order politely: => Jeg vil gerne have en kaffe. || Jeg er en kaffe. || Giv kaffe nu.
? After a meal, you say: => Tak for mad! || Godnat! || Undskyld!
? “I don't eat meat.” => Jeg spiser ikke kød. || Jeg ikke spiser kød. || Jeg spiser kød nej.
? “without sugar” => uden sukker || med sukker || ikke med` },
    { id: 'go', title: 'I byen', en: 'Going places and asking the way',
      w: `gå|to go, to walk|v
rejse|to travel|v
cykel|bicycle|c
butik|store, shop|c
station|station|c
lufthavn|airport|c
tog|train|n
billet|ticket|c
venstre|left|adv
højre|right|adv
ligeud|straight ahead|adv
tæt på|near, close to|adv
langt|far|adv`,
      t: [{ h: 'Going somewhere', p: '*gå* means to go **on foot**. With a vehicle, use *tage* (take), *cykle*, *køre* (drive) or *rejse* (travel).', ex: `Jeg går til butikken. = I'm walking to the store.
Vi tager toget til Odense. = We're taking the train to Odense.
Hun cykler på arbejde. = She bikes to work.` },
      { h: 'The future: skal', p: '*skal* + infinitive is a plan.', ex: `Jeg skal spise. = I'm going to eat.
I morgen skal vi arbejde. = Tomorrow we're going to work.
Hvad skal du lave? = What are you going to do?` },
      { h: 'Finding your way', ex: `Hvor er stationen? = Where is the station?
Gå til venstre. = Go left.
Gå ligeud. = Go straight ahead.
Er det langt? = Is it far?
En billet til Aarhus, tak. = A ticket to Aarhus, please.` }],
      q: `? “We're taking the train.” => Vi tager toget. || Vi går toget. || Vi skal tog.
? “I'm going to eat.” => Jeg skal spise. || Jeg skal at spise. || Jeg går spiser.
e *til højre* means… => to the right || to the left || straight ahead
? “the train” => toget || togen || et tog` },
    { id: 'time', title: 'Tiden', en: 'Days, time and daily routine',
      w: `i dag|today|adv
i morgen|tomorrow|adv
i går|yesterday|adv
nu|now|adv
morgen|morning|c
uge|week|c
klokken|the time, o'clock|adv
mandag|Monday|c
fredag|Friday|c
lørdag|Saturday|c
søndag|Sunday|c
tidligt|early|adv
stå op|to get up|v`,
      t: [{ h: 'The days', p: 'Not capitalized. Use *på*: *på mandag*.', ex: `mandag, tirsdag, onsdag = Monday, Tuesday, Wednesday
torsdag, fredag = Thursday, Friday
lørdag, søndag = Saturday, Sunday
På mandag arbejder jeg. = On Monday I work.` },
      { h: 'What time is it?', p: 'Careful: *halv ni* is half **before** nine, so 8:30.', ex: `Hvad er klokken? = What time is it?
Klokken er tre. = It's three o'clock.
Klokken er halv ni. = It's half past eight.
Timen begynder klokken ni. = The class starts at nine.` },
      { h: 'Daily routine', ex: `Jeg står tidligt op. = I get up early.
Hvornår står du op? = When do you get up?
Om morgenen drikker jeg kaffe. = In the morning I drink coffee.
Jeg går i seng klokken elleve. = I go to bed at eleven.` }],
      q: `e *halv ni* is… => 8:30 || 9:30 || 9:00
? “It's three o'clock.” => Klokken er tre. || Det klokken tre er. || Klokken har tre.
? “I get up early.” => Jeg står tidligt op. || Jeg op står tidligt. || Jeg stå tidligt op.
e *i går* means… => yesterday || tomorrow || today` },
    { id: 'past', title: 'I går…', en: 'Talking about the past',
      w: `komme|to come|v
se|to see|v
købe|to buy|v
tage|to take|v
film|movie|c
biograf|movie theatre|c
i aftes|last night|adv
sidste uge|last week|adv
meget|very, a lot|adv
dårlig|bad|adj
først|first|adv
bagefter|afterwards|adv`,
      t: [{ h: 'The simple past', p: 'Regular verbs add **-ede** or **-te**. Again, one form for everyone.', tb: `*infinitive|*past|meaning
arbejde|arbejdede|worked
bo|boede|lived
tale|talte|spoke
spise|spiste|ate
købe|købte|bought` },
      { h: 'Irregular ones to memorize', tb: `*infinitive|*past|meaning
være|var|was, were
have|havde|had
gå|gik|went, walked
se|så|saw
gøre|gjorde|did
komme|kom|came
tage|tog|took` },
      { h: 'Telling someone about your day', ex: `Hvad lavede du i går? = What did you do yesterday?
Jeg gik i biografen med min søster. = I went to the movies with my sister.
Vi så en meget god film. = We saw a very good movie.
Bagefter spiste vi pizza. = Afterwards we ate pizza.`, tip: 'For “have done”, use *har* + participle: *Jeg har spist* (I have eaten).' }],
      q: `? Past of «være»: => var || er || værede
? “What did you do yesterday?” => Hvad lavede du i går? || Hvad laver du i går? || Hvad du lavede i går?
? “We ate pizza.” => Vi spiste pizza. || Vi spiser pizza. || Vi spist pizza.
t Past of «gå»: => gik` },
  ],
  scenes: [
    { id: 'bageri', title: 'Hos bageren', en: 'At the bakery', place: 'København', decor: '🥐 ☕ 🚲', after: 'food', cast: { A: ['Bageren', 'm'], B: ['Freja', 'f'] },
      lines: `A Godmorgen! Hvad skulle det være? = Good morning! What would you like?
B Godmorgen! Jeg vil gerne have to kanelsnegle. = Good morning! I'd like two cinnamon swirls.
A Skal du også have kaffe? = Would you like coffee too?
B Ja tak, en kaffe med mælk. = Yes please, a coffee with milk.
A Det bliver halvfjerds kroner. = That's seventy kroner.
B Kan jeg betale med kort? = Can I pay by card?
A Selvfølgelig. Værsgo! = Of course. Here you go!
B Mange tak. Hav en god dag! = Many thanks. Have a nice day!`,
      quiz: [['How much does Freja pay?', '70 kroner', '50 kroner', '17 kroner'], ['How many cinnamon swirls does she buy?', 'Two', 'One', 'Ten']] },
    { id: 'hygge', title: 'En hyggelig aften', en: 'A cosy evening', place: 'Aarhus', decor: '🕯️ 🛋️ 🌧️', after: 'questions', cast: { A: ['Mikkel', 'm'], B: ['Zoe', 'f'] },
      lines: `A Hej Zoe! Velkommen. Kom ind! = Hi Zoe! Welcome. Come in!
B Tak! Hvor er her hyggeligt! = Thanks! How cosy it is here!
A Er du sulten? = Are you hungry?
B Nej tak, men jeg vil gerne have en kop te. = No thanks, but I'd like a cup of tea.
A Hvorfor lærer du dansk, Zoe? = Why are you learning Danish, Zoe?
B Fordi jeg bor her nu, og jeg kan lide sproget. = Because I live here now, and I like the language.
A Er det svært? = Is it hard?
B At læse er let, men jeg forstår ikke altid, hvad I siger! = Reading is easy, but I don't always understand what you all say!`,
      quiz: [['What does Zoe want?', 'A cup of tea', 'Dinner', 'A coffee'], ['What does she find easy?', 'Reading', 'Listening', 'Speaking']] },
  ],
  expressions: ['Øvelse gør mester. = Practice makes a master. = Practice makes perfect.', 'Bedre sent end aldrig. = Better late than never.', 'Ude godt, men hjemme bedst. = Out is good, but home is best.', 'Der er ingen ko på isen. = There is no cow on the ice. = There’s no problem.'],
  channels: ['Easy Danish|A2–B2|Street interviews with subtitles in two languages.', 'Danish Mastery|A1–B1|Short lessons on everyday Danish.', 'DR|B2+|Denmark’s public broadcaster: natural, fast Danish.'],
};
