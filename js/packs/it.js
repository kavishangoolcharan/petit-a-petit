// Italian. Format: see build.js.
export default {
  praise: ['Bravissimo!', 'Perfetto!', 'Esatto!', 'Molto bene!'], greet: ['Buongiorno!', 'Buonasera!'],
  unlock: { gender: 'nouns', conj: 'verbs', past: 'past' },
  genderRules: [['o', 'm', 'libro'], ['a', 'f', 'casa'], ['zione', 'f', 'stazione'], ['tà', 'f', 'città'], ['ore', 'm', 'colore'], ['ma', 'm', 'problema']],
  extra: { il: 'the (masculine)', lo: 'the (masculine, before z or s + consonant)', la: 'the (feminine)', i: 'the (plural, masc.)', gli: 'the (plural, masc., before a vowel, z, s + consonant)', le: 'the (plural, fem.)', un: 'a (masculine)', una: 'a (feminine)', del: 'of the; some', della: 'of the; some', al: 'to the, at the', alla: 'to the, at the', nel: 'in the', di: 'of, from', a: 'to, at, in (a city)', in: 'in, to', e: 'and', 'è': 'is', che: 'that, what', con: 'with', per: 'for', da: 'from, by', mi: 'me, myself', ti: 'you, yourself', si: 'oneself', ci: 'there; us' },
  conj: { persons: ['io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'], names: ['presente', 'passato prossimo'], agree: true, aux: { h: 'ho hai ha abbiamo avete hanno', e: 'sono sei è siamo siete sono' }, verbs: {
    parlare: ['to speak', 'parlo parli parla parliamo parlate parlano', 'h parlato'], lavorare: ['to work', 'lavoro lavori lavora lavoriamo lavorate lavorano', 'h lavorato'], abitare: ['to live (reside)', 'abito abiti abita abitiamo abitate abitano', 'h abitato'],
    prendere: ['to take', 'prendo prendi prende prendiamo prendete prendono', 'h preso'], vivere: ['to live', 'vivo vivi vive viviamo vivete vivono', 'h vissuto'], dormire: ['to sleep', 'dormo dormi dorme dormiamo dormite dormono', 'h dormito'], capire: ['to understand', 'capisco capisci capisce capiamo capite capiscono', 'h capito'],
    essere: ['to be', 'sono sei è siamo siete sono', 'e stato'], avere: ['to have', 'ho hai ha abbiamo avete hanno', 'h avuto'], andare: ['to go', 'vado vai va andiamo andate vanno', 'e andato'], fare: ['to do, to make', 'faccio fai fa facciamo fate fanno', 'h fatto'], volere: ['to want', 'voglio vuoi vuole vogliamo volete vogliono', 'h voluto'] } },
  lessons: [
    { id: 'hello', title: 'Ciao!', en: 'Greetings and politeness',
      w: `ciao|hi; bye
buongiorno|good morning, hello
buonasera|good evening
buonanotte|good night
arrivederci|goodbye
a presto|see you soon
grazie|thank you
prego|you're welcome; go ahead
per favore|please
scusa|sorry, excuse me (informal)
sì|yes|adv
no|no|adv
piacere|nice to meet you`,
      t: [{ h: 'Hello and goodbye', p: '*ciao* is for friends and family only. With anyone else, say *buongiorno* in the day and *buonasera* from late afternoon.', ex: `ciao = hi, bye
buongiorno = good morning, hello
buonasera = good evening
arrivederci = goodbye
a presto = see you soon` },
      { h: 'How are you?', p: ['*tu* is “you” for friends. *Lei* is the polite “you” for strangers and older people; it uses the “she” form of the verb.'], ex: `Come stai? = How are you? (to a friend)
Come sta? = How are you? (polite)
Bene, grazie. E tu? = Fine, thanks. And you?` },
      { h: 'Introducing yourself', ex: `Come ti chiami? = What's your name?
Mi chiamo Anna. = My name is Anna.
Piacere! = Nice to meet you!
Scusa, parlo poco italiano. = Sorry, I speak little Italian.`, tip: '*Prego* is a word of many uses: “you\'re welcome”, “go ahead”, “after you”, “can I help you?”' }],
      q: `? You walk into a shop in the morning: => Buongiorno! || Ciao! || Buonanotte!
? Ask a stranger how they are: => Come sta? || Come stai? || Come ti chiami?
? Someone says «grazie». You answer: => Prego. || Scusa. || Per favore.` },
    { id: 'sounds', title: 'I suoni', en: 'How to say what you read',
      w: `casa|house, home|f
città|city|f
cena|dinner|f
chiesa|church|f
gelato|ice cream|m
spaghetti|spaghetti
famiglia|family|f
bagno|bathroom|m
pesce|fish|m
notte|night|f
anno|year|m
nonno|grandfather|m`,
      t: [{ h: 'You say every letter', p: 'Each vowel keeps one clear sound: **a** (father), **e** (bet), **i** (see), **o** (more), **u** (food). Nothing is silent except *h*.', ex: `casa = house
vino = wine
luna = moon` },
      { h: 'C and G change their sound', tb: `*example|letters|sound
casa|ca, co, cu|k
cena|ce, ci|ch, as in “cheese”
chiesa|che, chi|k
gelato|ge, gi|j, as in “jelly”
spaghetti|ghe, ghi|hard g, as in “get”
famiglia|gli|lli, as in “million”
bagno|gn|ny, as in “canyon”
pesce|sce, sci|sh`, tip: 'The **h** keeps c and g hard. That is why it is *bruschetta* with a k sound.' },
      { h: 'Double letters are longer', p: 'Hold a double consonant a little longer. It can change the meaning:', ex: `nonno = grandfather
nono = ninth
notte = night
note = notes`, tip: 'Stress usually falls on the second-to-last syllable. An accent at the end moves it: *città*, *caffè*.' }],
      q: `e The ch in *chiesa* sounds like… => k || ch in “cheese” || sh
e The gn in *bagno* sounds like… => ny in “canyon” || g + n || n
e Which one means grandfather? => nonno || nono || nona` },
    { id: 'be', title: 'Essere', en: 'To be, and where you’re from',
      w: `essere|to be|v
io|I|pron
tu|you (informal)|pron
lui|he|pron
lei|she; you (polite)|pron
noi|we|pron
voi|you (several people)|pron
loro|they|pron
stanco/stanca|tired|adj
felice|happy|adj
studente|student (male)|m
qui|here|adv`,
      t: [{ h: 'Essere: to be', p: 'The pronoun is usually dropped, because the verb already shows who it is.', tb: `|*essere
io|sono
tu|sei
lui, lei|è
noi|siamo
voi|siete
loro|sono` },
      { h: 'Who you are', ex: `Sono canadese. = I'm Canadian.
Sei italiano? = Are you Italian?
Lei è di Roma. = She's from Rome.
Siamo studenti. = We're students.`, tip: 'Say where you come from with *essere di* + city: *Sono di Toronto.*' },
      { h: 'How and where', p: 'Adjectives change with the person: **-o** for a man, **-a** for a woman. Those in *-e* stay the same.', ex: `Sono stanco. = I'm tired. (said by a man)
Sono stanca. = I'm tired. (said by a woman)
Dov'è il bagno? = Where is the bathroom?
Siamo qui. = We're here.` }],
      q: `? “She's from Rome.” => Lei è di Roma. || Lei sono di Roma. || Lei sei di Roma.
? Noi ___ studenti. => siamo || siete || sono
? A woman says she's tired: => Sono stanca. || Sono stanco. || Sei stanca.
t tu ___ (essere) => sei` },
    { id: 'nouns', title: 'Il, la, un, una', en: 'Gender, articles and plurals',
      w: `libro|book|m
ragazzo|boy|m
ragazza|girl|f
amico|friend (male)|m
amica|friend (female)|f
macchina|car|f
zaino|backpack|m
stazione|station|f
grande|big|adj
piccolo/piccola|small|adj
nuovo/nuova|new|adj
bello/bella|beautiful|adj
rosso/rossa|red|adj`,
      t: [{ h: 'Every noun has a gender', p: 'Nouns in **-o** are usually masculine, in **-a** feminine. Nouns in *-e* can be either.', tb: `|*the|*a
masculine|il libro|un libro
before z, or s + consonant|lo zaino|uno zaino
before a vowel|l'amico|un amico
feminine|la casa|una casa
feminine before a vowel|l'amica|un'amica` },
      { h: 'Plurals change the last vowel', p: 'No -s in Italian: **-o → -i**, **-a → -e**, **-e → -i**.', tb: `*one|*several
il libro|i libri
la casa|le case
la stazione|le stazioni
l'amico|gli amici` },
      { h: 'Adjectives agree', p: 'They usually follow the noun and take its ending.', ex: `una macchina rossa = a red car
due libri nuovi = two new books
La casa è piccola. = The house is small.`, tip: 'A few common ones, like *bello*, *grande* and *nuovo*, often come first: *una bella casa*.' }],
      q: `? ___ zaino => lo || il || la ## Before z, use lo.
? Plural of «la casa»: => le case || la case || i casi
? “a red car” => una macchina rossa || una macchina rosso || un macchina rossa
? ___ amica (a friend, female) => un' || un || uno` },
    { id: 'numbers', title: 'I numeri', en: 'Numbers, age and prices',
      w: `uno|one|num
due|two|num
tre|three|num
quattro|four|num
cinque|five|num
sei|six|num
sette|seven|num
otto|eight|num
nove|nine|num
dieci|ten|num
venti|twenty|num
cento|one hundred|num
quanto|how much|adv`,
      t: [{ h: '0 to 19', tb: `|*|||*
0|zero||10|dieci
1|uno||11|undici
2|due||12|dodici
3|tre||13|tredici
4|quattro||14|quattordici
5|cinque||15|quindici
6|sei||16|sedici
7|sette||17|diciassette
8|otto||18|diciotto
9|nove||19|diciannove` },
      { h: 'Up to 100', p: 'Write them as one word and drop the last vowel before *uno* and *otto*: *ventuno*, *ventotto*.', tb: `|*|||*
20|venti||60|sessanta
21|ventuno||70|settanta
30|trenta||80|ottanta
40|quaranta||90|novanta
50|cinquanta||100|cento` },
      { h: 'Age and prices', p: 'In Italian you **have** years: use *avere*.', ex: `Quanti anni hai? = How old are you?
Ho trent'anni. = I'm thirty.
Quanto costa? = How much does it cost?
Costa dieci euro. = It costs ten euros.` }],
      q: `? 21 => ventuno || ventiuno || uno venti
? “I'm twenty.” => Ho vent'anni. || Sono vent'anni. || Ho venti. ## Age uses avere: you have years.
? 17 => diciassette || diciotto || sette dieci
t 8 in Italian: => otto` },
    { id: 'have', title: 'La famiglia', en: 'To have, family and my / your',
      w: `avere|to have|v
madre|mother|f
padre|father|m
fratello|brother|m
sorella|sister|f
figlio|son|m
figlia|daughter|f
fame|hunger|f
sete|thirst|f
c'è|there is
ci sono|there are
cane|dog|m`,
      t: [{ h: 'Avere: to have', p: 'The *h* is silent. It only keeps *ho*, *hai*, *ha* apart from other words.', tb: `|*avere
io|ho
tu|hai
lui, lei|ha
noi|abbiamo
voi|avete
loro|hanno`, ex: `Ho due fratelli. = I have two brothers.
Hai figli? = Do you have children?` },
      { h: 'My, your, his', p: 'Italian keeps the article: *il mio libro*. Exception: close family in the singular, *mia madre*.', tb: `|*masculine|*feminine
my|il mio|la mia
your|il tuo|la tua
his, her|il suo|la sua`, ex: `Mia madre è medico. = My mother is a doctor.
La mia macchina è nuova. = My car is new.` },
      { h: 'Feelings you “have”, and c\'è', ex: `Ho fame. = I'm hungry.
Hai sete? = Are you thirsty?
C'è un cane in casa. = There's a dog in the house.
Ci sono due bagni. = There are two bathrooms.` }],
      q: `? “I'm hungry.” => Ho fame. || Sono fame. || Sto fame.
? “my car” => la mia macchina || mia la macchina || il mio macchina
? “There are two dogs.” => Ci sono due cani. || C'è due cani. || Sono ci due cani.
t noi ___ (avere) => abbiamo` },
    { id: 'verbs', title: 'Parlo, prendo, dormo', en: 'The present tense',
      w: `parlare|to speak|v
lavorare|to work|v
abitare|to live (reside)|v
prendere|to take, to have (a drink)|v
dormire|to sleep|v
capire|to understand|v
italiano|Italian (language)|m
inglese|English (language)|m
lavoro|work, job|m
sempre|always|adv
un po'|a little|adv
ogni giorno|every day|adv`,
      t: [{ h: 'Three patterns', p: 'Drop -are, -ere or -ire and add the ending.', tb: `|*parlare|*prendere|*dormire
io|parlo|prendo|dormo
tu|parli|prendi|dormi
lui, lei|parla|prende|dorme
noi|parliamo|prendiamo|dormiamo
voi|parlate|prendete|dormite
loro|parlano|prendono|dormono`, tip: '*io* always ends in **-o**, *tu* in **-i**, *noi* in **-iamo**.' },
      { h: 'In sentences', ex: `Parlo un po' di italiano. = I speak a little Italian.
Dove abiti? = Where do you live?
Lavoriamo ogni giorno. = We work every day.
Prendo il treno. = I'm taking the train.` },
      { h: 'Capire adds -isc-', p: 'Some -ire verbs, like *capire*, slip in **-isc-** except with *noi* and *voi*.', ex: `Non capisco. = I don't understand.
Capisci? = Do you understand?
Capiamo tutto. = We understand everything.` }],
      q: `? Io ___ a Toronto. (abitare) => abito || abita || abitare
? Loro ___ inglese. (parlare) => parlano || parlono || parliamo
? “I don't understand.” => Non capisco. || Non capo. || Non capire.
t noi ___ (dormire) => dormiamo` },
    { id: 'questions', title: 'Non e le domande', en: 'Saying no and asking questions',
      w: `che cosa|what|pron
chi|who|pron
dove|where|adv
quando|when|adv
perché|why; because|adv
come|how|adv
niente|nothing|pron
mai|never, ever|adv
sapere|to know (a fact)|v
anche|also, too|adv
ma|but|conj
questo/questa|this|pron`,
      t: [{ h: 'Non goes before the verb', ex: `Non parlo francese. = I don't speak French.
Non lo so. = I don't know.
Non mangio niente. = I'm not eating anything.
Non lavoro mai la domenica. = I never work on Sundays.` },
      { h: 'Question words', p: '*perché* means both “why” and “because”. For yes/no questions, just raise your voice.', ex: `Che cos'è questo? = What is this?
Chi è lei? = Who is she?
Quando lavori? = When do you work?
Perché studi l'italiano? = Why are you studying Italian?
Perché mi piace. = Because I like it.` },
      { h: 'Survival phrases', ex: `Può ripetere, per favore? = Can you repeat that, please?
Più piano, per favore. = Slower, please.
Come si dice «water»? = How do you say “water”?` }],
      q: `? “I don't know.” => Non lo so. || So non lo. || No so.
? ___ abiti? (where) => Dove || Quando || Chi
e *perché* means… => why and because || when || how
? “I'm not eating anything.” => Non mangio niente. || Mangio non niente. || Niente non mangio cosa.` },
    { id: 'food', title: 'Al ristorante', en: 'Food, ordering and mi piace',
      w: `volere|to want|v
mangiare|to eat|v
bere|to drink|v
caffè|coffee|m
acqua|water|f
vino|wine|m
pane|bread|m
carne|meat|f
pollo|chicken|m
formaggio|cheese|m
conto|bill, check|m
senza|without|prep
mi piace|I like (it)
buono/buona|good, tasty|adj`,
      t: [{ h: 'Ordering', p: '*vorrei* (I would like) is the polite way to ask for anything.', ex: `Vorrei un caffè, per favore. = I'd like a coffee, please.
Prendo il pollo. = I'll have the chicken.
Un tavolo per due, per favore. = A table for two, please.
Il conto, per favore. = The bill, please.`, tip: '*un caffè* in Italy is an espresso. Cappuccino is for the morning only, by tradition.' },
      { h: 'I like: mi piace', p: 'Literally “it pleases me”: *piace* for one thing or an action, *piacciono* for several.', ex: `Mi piace il caffè. = I like coffee.
Mi piacciono gli spaghetti. = I like spaghetti.
Non mi piace la carne. = I don't like meat.
Ti piace cucinare? = Do you like cooking?` },
      { h: 'At the table', ex: `Che cosa mi consiglia? = What do you recommend?
Sono vegetariano. = I'm vegetarian.
Senza zucchero, per favore. = Without sugar, please.
È molto buono! = It's very good!` }],
      q: `? The polite way to order: => Vorrei un caffè. || Voglio caffè subito. || Dammi un caffè.
? Mi ___ gli spaghetti. => piacciono || piace || piaccio
? “The bill, please.” => Il conto, per favore. || Il menù, per favore. || Il tavolo, per favore.
? “without sugar” => senza zucchero || con zucchero || non zucchero` },
    { id: 'go', title: 'In città', en: 'Going places and asking the way',
      w: `andare|to go|v
negozio|store, shop|m
aeroporto|airport|m
treno|train|m
autobus|bus|m
biglietto|ticket|m
strada|street, road|f
sinistra|left|f
destra|right|f
dritto|straight ahead|adv
vicino|near|adv
lontano|far|adv`,
      t: [{ h: 'Andare: to go', p: 'Use **a** with cities and *al, alla* with most places; **in** with countries and a few places like *in centro*, *in banca*.', tb: `|*andare
io|vado
tu|vai
lui, lei|va
noi|andiamo
voi|andate
loro|vanno`, ex: `Vado a Roma. = I'm going to Rome.
Andiamo in Italia. = We're going to Italy.
Vai alla stazione? = Are you going to the station?` },
      { h: 'Small words merge', p: 'a, di, da, in, su join the article:', tb: `|*il|*la|*l'
a|al|alla|all'
di|del|della|dell'
in|nel|nella|nell'` },
      { h: 'Finding your way', ex: `Dov'è la stazione? = Where is the station?
Giri a sinistra. = Turn left.
Vada sempre dritto. = Keep going straight.
È vicino. = It's near.
Un biglietto per Firenze, per favore. = A ticket to Florence, please.` }],
      q: `? Vado ___ Roma. => a || in || al
? a + la = => alla || al || ala
e *a destra* means… => to the right || to the left || straight ahead
t loro ___ (andare) => vanno` },
    { id: 'time', title: 'Il tempo', en: 'Days, time and daily routine',
      w: `oggi|today|adv
domani|tomorrow|adv
ieri|yesterday|adv
adesso|now|adv
mattina|morning|f
giorno|day|m
settimana|week|f
ora|hour; now|f
lunedì|Monday|m
venerdì|Friday|m
sabato|Saturday|m
domenica|Sunday|f
presto|early; soon|adv`,
      t: [{ h: 'The days', p: 'Days are not capitalized. *lunedì* = this Monday, *il lunedì* = every Monday.', ex: `lunedì, martedì, mercoledì = Monday, Tuesday, Wednesday
giovedì, venerdì = Thursday, Friday
sabato, domenica = Saturday, Sunday
Il lunedì lavoro. = I work on Mondays.` },
      { h: 'What time is it?', ex: `Che ore sono? = What time is it?
È l'una. = It's one o'clock.
Sono le tre. = It's three o'clock.
Sono le otto e mezza. = It's half past eight.
Il treno parte alle nove. = The train leaves at nine.` },
      { h: 'Daily routine', p: 'Reflexive verbs carry *mi, ti, si, ci, vi, si*.', ex: `Mi alzo presto. = I get up early.
A che ora ti svegli? = What time do you wake up?
Oggi non lavoro. = I'm not working today.` }],
      q: `? “It's three o'clock.” => Sono le tre. || È le tre. || Sono tre.
e *Il lunedì lavoro* means… => I work on Mondays. || I worked on Monday. || I don't work on Monday.
? 8:30 => Sono le otto e mezza. || È otto mezza. || Sono le mezza otto.
? “I get up early.” => Mi alzo presto. || Alzo mi presto. || Si alzo presto.` },
    { id: 'past', title: 'Ieri ho mangiato…', en: 'Talking about the past',
      w: `fare|to do, to make|v
vedere|to see|v
comprare|to buy|v
arrivare|to arrive|v
film|movie|m
ieri sera|last night|adv
settimana scorsa|last week|f
molto|very, a lot|adv
bene|well|adv
male|badly|adv
prima|first, before|adv
poi|then|adv
già|already|adv`,
      t: [{ h: 'Passato prossimo', p: 'Everyday past: **avere** + past participle. -are → **-ato**, -ere → **-uto**, -ire → **-ito**.', ex: `Ho parlato con Marco. = I spoke with Marco.
Abbiamo dormito bene. = We slept well.
Hai mangiato? = Have you eaten?` },
      { h: 'Going and arriving take essere', p: 'Verbs of movement use **essere**, and the participle agrees like an adjective.', ex: `Sono andato a Roma. = I went to Rome. (said by a man)
Sono andata a Roma. = I went to Rome. (said by a woman)
Siamo arrivati ieri. = We arrived yesterday.` },
      { h: 'Irregular ones to memorize', tb: `*verb|*participle|meaning
fare|fatto|done
vedere|visto|seen
prendere|preso|taken
essere|stato|been
dire|detto|said`, ex: `Che cosa hai fatto ieri? = What did you do yesterday?
Ho visto un film molto bello. = I saw a very good movie.
Poi siamo andati al ristorante. = Then we went to the restaurant.` }],
      q: `? “I spoke with Marco.” => Ho parlato con Marco. || Sono parlato con Marco. || Parlo con Marco.
? A woman says: “I went to Rome.” => Sono andata a Roma. || Ho andato a Roma. || Sono andato a Roma.
? Past participle of «fare»: => fatto || faciuto || fato
t Past participle of «mangiare»: => mangiato` },
  ],
  scenes: [
    { id: 'bar', title: 'Al bar', en: 'At the café', place: 'Roma', decor: '☕ 🥐 🏛️', after: 'food', cast: { A: ['Barista', 'm'], B: ['Giulia', 'f'] },
      lines: `A Buongiorno! Che cosa prende? = Good morning! What will you have?
B Buongiorno. Vorrei un cappuccino e un cornetto. = Good morning. I'd like a cappuccino and a croissant.
A Il cornetto con la crema o con la marmellata? = The croissant with cream or with jam?
B Con la marmellata, grazie. Quant'è? = With jam, thanks. How much is it?
A Tre euro e cinquanta. = Three euros fifty.
B Ecco a Lei. = Here you are.
A Grazie e buona giornata! = Thank you, and have a good day!`,
      quiz: [['What does Giulia want in her croissant?', 'Jam', 'Cream', 'Chocolate'], ['How much does she pay?', '€3.50', '€13.50', '€5']] },
    { id: 'treno', title: 'In treno', en: 'On the train', place: 'Milano → Firenze', decor: '🚄 🌄 📖', after: 'questions', cast: { A: ['Matteo', 'm'], B: ['Sara', 'f'] },
      lines: `A Scusa, è libero questo posto? = Excuse me, is this seat free?
B Sì, prego! = Yes, go ahead!
A Grazie. Mi chiamo Matteo. = Thanks. My name is Matteo.
B Piacere, Sara. Non sono italiana, sono canadese. = Nice to meet you, I'm Sara. I'm not Italian, I'm Canadian.
A Ma parli benissimo! Abiti a Firenze? = But you speak really well! Do you live in Florence?
B No, abito a Milano. Studio l'italiano da un anno. = No, I live in Milan. I've been studying Italian for a year.
A E perché l'italiano? = And why Italian?
B Perché mi piace la musica, e mio nonno è di Napoli! = Because I like the music, and my grandfather is from Naples!`,
      quiz: [['Where does Sara live?', 'Milan', 'Florence', 'Naples'], ['How long has she been studying?', 'One year', 'One month', 'Ten years']] },
  ],
  expressions: ['Chi va piano va sano e va lontano. = Who goes slowly goes safely and goes far. = Slow and steady wins.', 'Meglio tardi che mai. = Better late than never.', 'Volere è potere. = To want is to be able. = Where there’s a will, there’s a way.', 'In bocca al lupo! = Into the wolf’s mouth! = Good luck! (answer: crepi!)'],
  channels: ['Easy Italian|A2–B2|Street interviews with subtitles in two languages.', 'Learn Italian with Lucrezia|A1–B2|Grammar and daily vlogs in clear Italian.', 'Podcast Italiano|B1–C1|Calm, natural Italian on culture and language.'],
};
