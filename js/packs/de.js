// German. Format: see build.js.
export default {
  praise: ['Sehr gut!', 'Perfekt!', 'Genau!', 'Richtig!'], greet: ['Guten Tag!', 'Guten Abend!'],
  unlock: { gender: 'nouns', conj: 'verbs', past: 'past' },
  genderRules: [['e', 'f', 'die Lampe'], ['ung', 'f', 'die Wohnung'], ['heit', 'f', 'die Freiheit'], ['keit', 'f', 'die Möglichkeit'], ['chen', 'n', 'das Mädchen'], ['er', 'm', 'der Lehrer'], ['ment', 'n', 'das Dokument']],
  extra: { der: 'the (masculine)', die: 'the (feminine; plural)', das: 'the (neuter); that', den: 'the (masculine, as object)', dem: 'the (to/at the, masc. or neuter)', ein: 'a', eine: 'a (feminine)', einen: 'a (masculine, as object)', und: 'and', in: 'in', im: 'in the (in + dem)', am: 'on the, at the (an + dem)', zum: 'to the (zu + dem)', zur: 'to the (zu + der)', zu: 'to; too', mit: 'with', von: 'from, of', aus: 'from, out of', auf: 'on', es: 'it', mich: 'me', mir: 'to me', dir: 'to you', nach: 'to (a city or country); after', um: 'at (a time)', uhr: 'o’clock' },
  conj: { persons: ['ich', 'du', 'er/sie', 'wir', 'ihr', 'sie/Sie'], names: ['Präsens', 'Perfekt'], aux: { h: 'habe hast hat haben habt haben', e: 'bin bist ist sind seid sind' }, verbs: {
    machen: ['to do, to make', 'mache machst macht machen macht machen', 'h gemacht'], wohnen: ['to live (reside)', 'wohne wohnst wohnt wohnen wohnt wohnen', 'h gewohnt'], lernen: ['to learn', 'lerne lernst lernt lernen lernt lernen', 'h gelernt'], arbeiten: ['to work', 'arbeite arbeitest arbeitet arbeiten arbeitet arbeiten', 'h gearbeitet'],
    sprechen: ['to speak', 'spreche sprichst spricht sprechen sprecht sprechen', 'h gesprochen'], essen: ['to eat', 'esse isst isst essen esst essen', 'h gegessen'], trinken: ['to drink', 'trinke trinkst trinkt trinken trinkt trinken', 'h getrunken'], fahren: ['to go (by vehicle), to drive', 'fahre fährst fährt fahren fahrt fahren', 'e gefahren'],
    sein: ['to be', 'bin bist ist sind seid sind', 'e gewesen'], haben: ['to have', 'habe hast hat haben habt haben', 'h gehabt'], gehen: ['to go, to walk', 'gehe gehst geht gehen geht gehen', 'e gegangen'], können: ['can, to be able to', 'kann kannst kann können könnt können', 'h gekonnt'] } },
  lessons: [
    { id: 'hello', title: 'Hallo!', en: 'Greetings and politeness',
      w: `hallo|hello
guten Morgen|good morning
guten Tag|good day, hello
guten Abend|good evening
gute Nacht|good night
tschüss|bye
auf Wiedersehen|goodbye (formal)
danke|thank you
bitte|please; you're welcome
Entschuldigung|excuse me, sorry
ja|yes|adv
nein|no|adv
freut mich|nice to meet you`,
      t: [{ h: 'Hello and goodbye', ex: `hallo = hello
guten Morgen = good morning
guten Tag = good day
guten Abend = good evening
tschüss = bye
auf Wiedersehen = goodbye (formal)`, tip: 'In southern Germany and Austria you will often hear *Servus* or *Grüß Gott*.' },
      { h: 'du or Sie', p: '*du* is “you” for friends, family and children. *Sie*, always with a capital, is for strangers and at work.', ex: `Wie geht es dir? = How are you? (to a friend)
Wie geht es Ihnen? = How are you? (formal)
Gut, danke. Und dir? = Good, thanks. And you?` },
      { h: 'Introducing yourself', ex: `Wie heißt du? = What's your name?
Ich heiße Anna. = My name is Anna.
Freut mich! = Nice to meet you!
Entschuldigung, ich spreche nur wenig Deutsch. = Excuse me, I only speak a little German.`, tip: '*bitte* means “please”, “you\'re welcome” and “here you go”.' }],
      q: `? Ask a colleague you don't know well: => Wie geht es Ihnen? || Wie geht es dir? || Wie heißt du?
? Someone says «danke». You answer: => Bitte. || Nein. || Hallo.
? The formal way to say goodbye: => Auf Wiedersehen. || Tschüss. || Guten Tag.` },
    { id: 'sounds', title: 'Die Laute', en: 'How to say what you read',
      w: `schön|beautiful, nice|adj
Straße|street|f
Buch|book|n
Milch|milk|f
Wasser|water|n
Vater|father|m
Zeit|time|f
Haus|house|n
neu|new|adj
vier|four|num
drei|three|num
über|over, about|prep`,
      t: [{ h: 'Vowels with dots', p: 'Say “ee” and round your lips: that is **ü**. Say “ay” and round your lips: **ö**. **ä** is like the e in “bet”.', ex: `über = over
schön = beautiful
spät = late`, tip: 'No ö on your keyboard? Write *oe*, *ae*, *ue* and *ss* for ß.' },
      { h: 'Letters that surprise you', tb: `*example|letters|sound
Wasser|w|v
Vater|v|f
Zeit|z|ts
Straße|ß|sharp s
Straße|st, sp at the start|sht, shp
Buch|ch after a, o, u|back of the throat, as in “loch”
Milch|ch after e, i|a soft hiss, like the h in “huge”` },
      { h: 'Vowel pairs', p: 'Two letters, one sound. Remember: for *ei* and *ie*, say the English name of the **second** letter.', tb: `*example|letters|sound
drei|ei|eye
vier|ie|ee
neu|eu, äu|oy
Haus|au|ow, as in “house”` }],
      q: `e The w in *Wasser* sounds like… => v || w || f
e The ei in *drei* sounds like… => eye || ee || ay
e The z in *Zeit* sounds like… => ts || z || s` },
    { id: 'be', title: 'Ich bin…', en: 'To be, and word order',
      w: `sein|to be|v
ich|I|pron
du|you (informal)|pron
er|he|pron
sie|she; they|pron
wir|we|pron
ihr|you (several friends)|pron
Sie|you (formal)|pron
müde|tired|adj
glücklich|happy|adj
hier|here|adv
Student|student (male)|m
aus|from, out of|prep`,
      t: [{ h: 'Sein: to be', tb: `|*sein
ich|bin
du|bist
er, sie, es|ist
wir|sind
ihr|seid
sie, Sie|sind` },
      { h: 'In sentences', ex: `Ich bin müde. = I'm tired.
Ich bin Student. = I'm a student.
Bist du aus Berlin? = Are you from Berlin?
Wir sind hier. = We're here.
Das ist Maria. = This is Maria.`, tip: 'For jobs, German has no “a”: *Ich bin Lehrer.*' },
      { h: 'The verb comes second', p: 'In a statement, the verb is always the **second** element, even when something else comes first.', ex: `Ich bin heute müde. = I'm tired today.
Heute bin ich müde. = Today I'm tired.`, tip: 'For a yes/no question, put the verb first: *Bist du müde?*' }],
      q: `? “We are here.” => Wir sind hier. || Wir seid hier. || Wir ist hier.
? Heute ___ ich müde. => bin || ich bin || bist ## The verb stays second, right after heute.
? “I'm a student.” => Ich bin Student. || Ich bin ein Student der. || Ich ist Student.
t du ___ (sein) => bist` },
    { id: 'nouns', title: 'Der, die, das', en: 'Three genders and plurals',
      w: `Mann|man, husband|m
Frau|woman, wife|f
Kind|child|n
Tisch|table|m
Lampe|lamp|f
Auto|car|n
Freund|friend (male), boyfriend|m
Wohnung|apartment|f
Mädchen|girl|n
groß|big, tall|adj
klein|small|adj
rot|red|adj`,
      t: [{ h: 'Three genders', p: 'German nouns are masculine (blue), feminine (pink) or neuter (green). Every noun starts with a **capital letter**.', tb: `|*the|*a
masculine|der Tisch|ein Tisch
feminine|die Lampe|eine Lampe
neuter|das Auto|ein Auto
plural|die Autos|Autos`, tip: 'Always learn a noun with its article: not *Tisch*, but *der Tisch*.' },
      { h: 'Clues from the ending', tb: `ending|gender|*example
-ung, -heit, -keit|feminine|die Wohnung
-e (most)|feminine|die Lampe
-chen|neuter|das Mädchen
-er (people, jobs)|masculine|der Lehrer` },
      { h: 'Plurals come in several shapes', p: 'There is no single rule, but the article is always *die*.', tb: `*one|*several
der Tisch|die Tische
das Kind|die Kinder
die Frau|die Frauen
das Auto|die Autos`, ex: `Die Wohnung ist klein. = The apartment is small.
Das Auto ist rot. = The car is red.` }],
      q: `? ___ Wohnung => die || der || das ## Nouns in -ung are feminine.
? ___ Mädchen => das || die || der ## Nouns in -chen are neuter.
? “a lamp” => eine Lampe || ein Lampe || einen Lampe
? Plural of «das Kind»: => die Kinder || das Kinder || die Kinds` },
    { id: 'numbers', title: 'Die Zahlen', en: 'Numbers, age and prices',
      w: `eins|one|num
zwei|two|num
fünf|five|num
sechs|six|num
sieben|seven|num
acht|eight|num
neun|nine|num
zehn|ten|num
zwanzig|twenty|num
hundert|one hundred|num
wie viel|how much|adv
Jahr|year|n
kosten|to cost|v`,
      t: [{ h: '0 to 19', tb: `|*|||*
0|null||10|zehn
1|eins||11|elf
2|zwei||12|zwölf
3|drei||13|dreizehn
4|vier||14|vierzehn
5|fünf||15|fünfzehn
6|sechs||16|sechzehn
7|sieben||17|siebzehn
8|acht||18|achtzehn
9|neun||19|neunzehn` },
      { h: 'Units before tens', p: 'German says “one and twenty”: **einundzwanzig** = 21.', tb: `|*|||*
20|zwanzig||50|fünfzig
21|einundzwanzig||60|sechzig
30|dreißig||70|siebzig
35|fünfunddreißig||80|achtzig
40|vierzig||90, 100|neunzig, hundert` },
      { h: 'Age and prices', ex: `Wie alt bist du? = How old are you?
Ich bin dreißig Jahre alt. = I'm thirty years old.
Wie viel kostet das? = How much does that cost?
Das kostet zehn Euro. = That costs ten euros.` }],
      q: `? 35 => fünfunddreißig || dreiundfünfzig || dreißigfünf ## Units first: five-and-thirty.
e *dreiundfünfzig* = => 53 || 35 || 503
? “I'm thirty.” => Ich bin dreißig. || Ich habe dreißig. || Ich bin dreizehn.
t 12 in German: => zwölf` },
    { id: 'have', title: 'Die Familie', en: 'To have, family and the accusative',
      w: `haben|to have|v
Familie|family|f
Mutter|mother|f
Bruder|brother|m
Schwester|sister|f
Sohn|son|m
Tochter|daughter|f
Hund|dog|m
Katze|cat|f
Hunger|hunger|m
Durst|thirst|m
es gibt|there is, there are`,
      t: [{ h: 'Haben: to have', tb: `|*haben
ich|habe
du|hast
er, sie, es|hat
wir|haben
ihr|habt
sie, Sie|haben`, ex: `Ich habe Hunger. = I'm hungry.
Hast du Durst? = Are you thirsty?
Sie hat zwei Kinder. = She has two children.` },
      { h: 'The object: der becomes den', p: 'When a masculine noun receives the action, its article changes. Feminine and neuter stay the same.', tb: `|*subject|*object
masculine|der Hund, ein Hund|den Hund, einen Hund
feminine|die Katze, eine Katze|die Katze, eine Katze
neuter|das Auto, ein Auto|das Auto, ein Auto`, ex: `Ich habe einen Bruder. = I have a brother.
Ich habe eine Schwester. = I have a sister.` },
      { h: 'My and your, and es gibt', p: '*mein*, *dein*, *sein* (his), *ihr* (her) take the same endings as *ein*.', ex: `Meine Mutter wohnt in Wien. = My mother lives in Vienna.
Ist das dein Hund? = Is that your dog?
Es gibt einen Park hier. = There's a park here.` }],
      q: `? Ich habe ___ Bruder. => einen || ein || eine ## Masculine object: einen.
? “I'm hungry.” => Ich habe Hunger. || Ich bin Hunger. || Ich habe hungrig.
? ___ Mutter ist hier. (my) => Meine || Mein || Meinen
t er ___ (haben) => hat` },
    { id: 'verbs', title: 'Ich lerne Deutsch', en: 'The present tense',
      w: `machen|to do, to make|v
wohnen|to live (reside)|v
lernen|to learn|v
arbeiten|to work|v
sprechen|to speak|v
Deutsch|German (language)|n
Englisch|English (language)|n
Arbeit|work, job|f
immer|always|adv
ein bisschen|a little|adv
jeden Tag|every day|adv
gern|gladly (ich … gern: I like to)|adv`,
      t: [{ h: 'The regular pattern', p: 'Drop -en and add the ending.', tb: `|*lernen|*arbeiten
ich|lerne|arbeite
du|lernst|arbeitest
er, sie, es|lernt|arbeitet
wir|lernen|arbeiten
ihr|lernt|arbeitet
sie, Sie|lernen|arbeiten` },
      { h: 'Some change their vowel', p: 'A few strong verbs change the vowel with *du* and *er, sie, es* only.', tb: `|*sprechen|*essen|*fahren
ich|spreche|esse|fahre
du|sprichst|isst|fährst
er, sie, es|spricht|isst|fährt`, ex: `Sprichst du Englisch? = Do you speak English?
Ich spreche ein bisschen Deutsch. = I speak a little German.` },
      { h: 'Liking to do something: gern', p: 'Add *gern* after the verb.', ex: `Ich lerne gern Deutsch. = I like learning German.
Wo wohnst du? = Where do you live?
Wir arbeiten jeden Tag. = We work every day.` }],
      q: `? Du ___ Englisch. (sprechen) => sprichst || sprechst || spricht
? Ich ___ in Toronto. (wohnen) => wohne || wohnst || wohnen
? “I like learning German.” => Ich lerne gern Deutsch. || Ich gern Deutsch lerne. || Ich mag lerne Deutsch.
t er ___ (arbeiten) => arbeitet` },
    { id: 'questions', title: 'Nicht, kein und Fragen', en: 'Saying no and asking questions',
      w: `was|what|pron
wer|who|pron
wo|where|adv
wann|when|adv
warum|why|adv
weil|because|conj
wie|how|adv
nicht|not|adv
kein/keine|no, not a|det
nichts|nothing|pron
verstehen|to understand|v
wissen|to know (a fact)|v
auch|also, too|adv`,
      t: [{ h: 'nicht or kein?', p: '**kein** negates a noun with *ein* or no article. **nicht** negates everything else.', ex: `Ich habe kein Auto. = I don't have a car.
Ich habe keinen Hunger. = I'm not hungry.
Ich verstehe nicht. = I don't understand.
Das ist nicht gut. = That's not good.` },
      { h: 'Question words', p: 'The question word comes first, the verb second.', ex: `Was ist das? = What is that?
Wer ist sie? = Who is she?
Wann arbeitest du? = When do you work?
Warum lernst du Deutsch? = Why are you learning German?`, tip: '*wer* looks like “where” but means **who**; *wo* means **where**.' },
      { h: 'Survival phrases', p: 'After *weil*, the verb goes to the **end**.', ex: `Ich weiß nicht. = I don't know.
Können Sie das wiederholen, bitte? = Can you repeat that, please?
Langsamer, bitte. = Slower, please.
Weil es Spaß macht. = Because it's fun.` }],
      q: `? Ich habe ___ Auto. (no car) => kein || nicht || keine
? “I don't understand.” => Ich verstehe nicht. || Ich nicht verstehe. || Ich verstehe kein.
e *Wer ist das?* means… => Who is that? || Where is that? || What is that?
? ___ wohnst du? (where) => Wo || Wer || Wann` },
    { id: 'food', title: 'Im Restaurant', en: 'Food and ordering',
      w: `essen|to eat|v
trinken|to drink|v
Kaffee|coffee|m
Bier|beer|n
Brot|bread|n
Fleisch|meat|n
Käse|cheese|m
Apfel|apple|m
Suppe|soup|f
Rechnung|bill, check|f
ohne|without|prep
möchte|would like|v
lecker|delicious|adj`,
      t: [{ h: 'Ordering', p: '*ich möchte* (I would like) is polite and works for everything. Remember the accusative: *einen Kaffee*.', ex: `Ich möchte einen Kaffee, bitte. = I'd like a coffee, please.
Ich nehme die Suppe. = I'll have the soup.
Einen Tisch für zwei, bitte. = A table for two, please.
Die Rechnung, bitte. = The bill, please.` },
      { h: 'Likes', ex: `Ich mag Käse. = I like cheese.
Ich trinke gern Tee. = I like drinking tea.
Ich esse kein Fleisch. = I don't eat meat.
Magst du Bier? = Do you like beer?`, tip: 'Use *mögen* for things and verb + *gern* for actions.' },
      { h: 'At the table', ex: `Was empfehlen Sie? = What do you recommend?
Ich bin Vegetarier. = I'm vegetarian.
Ohne Zucker, bitte. = Without sugar, please.
Es ist sehr lecker! = It's very delicious!
Guten Appetit! = Enjoy your meal!` }],
      q: `? Ich möchte ___ Kaffee. => einen || ein || eine
? “The bill, please.” => Die Rechnung, bitte. || Die Suppe, bitte. || Der Tisch, bitte.
? “I don't eat meat.” => Ich esse kein Fleisch. || Ich esse nicht ein Fleisch. || Ich kein esse Fleisch.
? “I like drinking tea.” => Ich trinke gern Tee. || Ich gern trinke Tee. || Ich mag trinke Tee.` },
    { id: 'go', title: 'In der Stadt', en: 'Going places and asking the way',
      w: `gehen|to go (on foot)|v
fahren|to go (by vehicle), to drive|v
Stadt|city, town|f
Bahnhof|train station|m
Flughafen|airport|m
Zug|train|m
Geschäft|store, shop|n
Fahrkarte|ticket|f
links|left|adv
rechts|right|adv
geradeaus|straight ahead|adv
weit|far|adv`,
      t: [{ h: 'On foot or by vehicle?', p: '*gehen* is on foot. With a car, train or bike, use *fahren*.', ex: `Ich gehe nach Hause. = I'm going home.
Wir fahren nach Berlin. = We're going to Berlin.
Sie fährt mit dem Zug. = She's going by train.` },
      { h: 'nach, zu, in', p: ['**nach** + cities and most countries. **zu** + people and places: *zum* (masc., neuter), *zur* (fem.). **in** + going inside.'], ex: `Ich fahre nach Kanada. = I'm going to Canada.
Wie komme ich zum Bahnhof? = How do I get to the station?
Wir gehen ins Kino. = We're going to the movies.` },
      { h: 'Finding your way', ex: `Wo ist der Bahnhof? = Where is the train station?
Gehen Sie geradeaus. = Go straight ahead.
Dann nach links. = Then to the left.
Ist es weit von hier? = Is it far from here?
Eine Fahrkarte nach Köln, bitte. = A ticket to Cologne, please.` }],
      q: `? By car to Berlin: => Wir fahren nach Berlin. || Wir gehen nach Berlin. || Wir fahren zu Berlin.
? Wie komme ich ___ Bahnhof? => zum || nach || zur
e *nach rechts* means… => to the right || to the left || straight ahead
t du ___ (fahren) => fährst` },
    { id: 'time', title: 'Die Zeit', en: 'Days, time and daily routine',
      w: `heute|today|adv
morgen|tomorrow|adv
gestern|yesterday|adv
jetzt|now|adv
Morgen|morning|m
Tag|day|m
Woche|week|f
Uhr|clock; o'clock|f
Montag|Monday|m
Freitag|Friday|m
Samstag|Saturday|m
Sonntag|Sunday|m
früh|early|adv
aufstehen|to get up|v`,
      t: [{ h: 'The days', p: 'Use *am* for “on”: *am Montag*. *montags* means every Monday.', ex: `Montag, Dienstag, Mittwoch = Monday, Tuesday, Wednesday
Donnerstag, Freitag = Thursday, Friday
Samstag, Sonntag = Saturday, Sunday
Am Montag arbeite ich. = On Monday I work.` },
      { h: 'What time is it?', p: 'Careful: *halb neun* is half **before** nine, so 8:30.', ex: `Wie spät ist es? = What time is it?
Es ist drei Uhr. = It's three o'clock.
Es ist halb neun. = It's half past eight.
Der Kurs beginnt um neun Uhr. = The class starts at nine.` },
      { h: 'Verbs that split', p: 'Many verbs have a small first part that jumps to the **end** of the sentence: *aufstehen* → *ich stehe … auf*.', ex: `Ich stehe früh auf. = I get up early.
Wann stehst du auf? = When do you get up?
Ich rufe dich morgen an. = I'll call you tomorrow.` }],
      q: `e *halb neun* is… => 8:30 || 9:30 || 9:00
? “I get up early.” => Ich stehe früh auf. || Ich aufstehe früh. || Ich stehe auf früh.
? ___ Montag arbeite ich. => Am || Um || In
? “The class starts at nine.” => Der Kurs beginnt um neun Uhr. || Der Kurs beginnt am neun Uhr. || Der Kurs um neun Uhr beginnt.` },
    { id: 'past', title: 'Gestern habe ich…', en: 'Talking about the past',
      w: `können|can, to be able to|v
sehen|to see|v
kaufen|to buy|v
kommen|to come|v
Film|movie|m
gestern Abend|last night|adv
letzte Woche|last week|adv
sehr|very|adv
gut|good, well|adj
schlecht|bad, badly|adj
zuerst|first|adv
dann|then|adv
schon|already|adv`,
      t: [{ h: 'Perfekt: the spoken past', p: '**haben** in second place, and the past participle at the very **end**. Regular participles: **ge- … -t**.', ex: `Ich habe Deutsch gelernt. = I learned German.
Was hast du gemacht? = What did you do?
Wir haben einen Film gesehen. = We saw a movie.` },
      { h: 'Movement takes sein', p: 'Verbs of movement use **sein** instead.', ex: `Ich bin nach Berlin gefahren. = I went to Berlin.
Sie ist nach Hause gegangen. = She went home.
Bist du gestern gekommen? = Did you come yesterday?` },
      { h: 'Strong participles and war', p: 'Strong verbs end in **-en**. For “was” and “had”, Germans prefer the short forms *war* and *hatte*.', tb: `*verb|*participle|meaning
sehen|gesehen|seen
essen|gegessen|eaten
trinken|getrunken|drunk
sprechen|gesprochen|spoken
gehen|gegangen|gone`, ex: `Der Film war sehr gut. = The movie was very good.
Ich hatte keine Zeit. = I had no time.` }],
      q: `? “What did you do?” => Was hast du gemacht? || Was hast gemacht du? || Was bist du gemacht?
? Ich ___ nach Berlin gefahren. => bin || habe || war ## Movement: sein.
? “I learned German.” => Ich habe Deutsch gelernt. || Ich habe gelernt Deutsch. || Ich bin Deutsch gelernt.
t Past participle of «essen»: => gegessen` },
  ],
  scenes: [
    { id: 'baeckerei', title: 'In der Bäckerei', en: 'At the bakery', place: 'Berlin', decor: '🥨 ☕ 🚲', after: 'food', cast: { A: ['Verkäuferin', 'f'], B: ['Jonas', 'm'] },
      lines: `A Guten Morgen! Was möchten Sie? = Good morning! What would you like?
B Guten Morgen. Ich möchte zwei Brötchen und einen Kaffee. = Good morning. I'd like two rolls and a coffee.
A Mit Milch und Zucker? = With milk and sugar?
B Nur mit Milch, bitte. = Just with milk, please.
A Sonst noch etwas? = Anything else?
B Nein, danke. Was kostet das? = No, thanks. How much is that?
A Das macht vier Euro zwanzig. = That's four euros twenty.
B Hier, bitte. Schönen Tag noch! = Here you are. Have a nice day!`,
      quiz: [['What does Jonas want in his coffee?', 'Just milk', 'Milk and sugar', 'Nothing'], ['How many rolls does he buy?', 'Two', 'Four', 'One']] },
    { id: 'wg', title: 'Die neue Wohnung', en: 'The new apartment', place: 'Hamburg', decor: '🏠 📦 🐈', after: 'questions', cast: { A: ['Lena', 'f'], B: ['Ben', 'm'] },
      lines: `A Hallo! Bist du Ben? Ich heiße Lena. = Hello! Are you Ben? My name is Lena.
B Ja, freut mich! Das ist die Wohnung? = Yes, nice to meet you! Is this the apartment?
A Genau. Sie ist klein, aber sehr schön. = Exactly. It's small, but very nice.
B Hast du einen Hund? = Do you have a dog?
A Nein, ich habe keinen Hund. Ich habe eine Katze. = No, I don't have a dog. I have a cat.
B Kein Problem, ich mag Katzen. Was machst du? = No problem, I like cats. What do you do?
A Ich bin Lehrerin. Und du? = I'm a teacher. And you?
B Ich lerne Deutsch und arbeite im Café. = I'm learning German and working at a café.`,
      quiz: [['Which pet does Lena have?', 'A cat', 'A dog', 'None'], ["What is Lena's job?", 'Teacher', 'Waitress', 'Doctor']] },
  ],
  expressions: ['Übung macht den Meister. = Practice makes the master. = Practice makes perfect.', 'Aller Anfang ist schwer. = Every beginning is hard.', 'Besser spät als nie. = Better late than never.', 'Ich verstehe nur Bahnhof. = I only understand “train station”. = It’s all Greek to me.'],
  channels: ['Easy German|A2–C1|Street interviews with subtitles in two languages.', 'Learn German with Anja|A1–A2|Lively beginner lessons in English.', 'Deutsch für Euch|A1–B2|Calm, thorough grammar explanations.'],
};
