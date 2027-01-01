// Spanish (Latin American standard: tú, usted, ustedes). Format: see build.js.
export default {
  praise: ['¡Muy bien!', '¡Perfecto!', '¡Exacto!', '¡Eso es!'], greet: ['¡Hola!', '¡Buenas noches!'],
  unlock: { gender: 'nouns', conj: 'verbs', past: 'past' },
  genderRules: [['o', 'm', 'libro'], ['a', 'f', 'casa'], ['ción', 'f', 'estación'], ['dad', 'f', 'ciudad'], ['ma', 'm', 'problema'], ['or', 'm', 'color'], ['aje', 'm', 'viaje']],
  extra: { el: 'the (masculine)', la: 'the (feminine)', los: 'the (plural, masc.)', las: 'the (plural, fem.)', un: 'a (masculine)', una: 'a (feminine)', al: 'to the (a + el)', del: 'of the (de + el)', de: 'of, from', a: 'to, at', en: 'in, on, at', y: 'and', que: 'that, than', me: 'me, myself', te: 'you, yourself', se: 'oneself', con: 'with', por: 'for, by', para: 'for, in order to', mi: 'my', tu: 'your', su: 'his, her, your (formal)' },
  conj: { persons: ['yo', 'tú', 'él/ella', 'nosotros', 'ellos'], names: ['presente', 'pretérito'], verbs: {
    hablar: ['to speak', 'hablo hablas habla hablamos hablan', 'hablé hablaste habló hablamos hablaron'], trabajar: ['to work', 'trabajo trabajas trabaja trabajamos trabajan', 'trabajé trabajaste trabajó trabajamos trabajaron'],
    comer: ['to eat', 'como comes come comemos comen', 'comí comiste comió comimos comieron'], beber: ['to drink', 'bebo bebes bebe bebemos beben', 'bebí bebiste bebió bebimos bebieron'],
    vivir: ['to live', 'vivo vives vive vivimos viven', 'viví viviste vivió vivimos vivieron'], ser: ['to be (identity)', 'soy eres es somos son', 'fui fuiste fue fuimos fueron'],
    estar: ['to be (state, place)', 'estoy estás está estamos están', 'estuve estuviste estuvo estuvimos estuvieron'], tener: ['to have', 'tengo tienes tiene tenemos tienen', 'tuve tuviste tuvo tuvimos tuvieron'],
    ir: ['to go', 'voy vas va vamos van', 'fui fuiste fue fuimos fueron'], querer: ['to want', 'quiero quieres quiere queremos quieren', 'quise quisiste quiso quisimos quisieron'],
    poder: ['can, to be able to', 'puedo puedes puede podemos pueden', 'pude pudiste pudo pudimos pudieron'], hacer: ['to do, to make', 'hago haces hace hacemos hacen', 'hice hiciste hizo hicimos hicieron'] } },
  lessons: [
    { id: 'hello', title: '¡Hola!', en: 'Greetings and politeness',
      w: `hola|hello, hi
buenos días|good morning
buenas tardes|good afternoon
buenas noches|good evening, good night
adiós|goodbye
hasta luego|see you later
gracias|thank you
de nada|you're welcome
por favor|please
perdón|sorry, excuse me
sí|yes|adv
no|no, not|adv
mucho gusto|nice to meet you`,
      t: [{ h: 'Hello and goodbye', p: 'Spanish greetings change with the time of day. *Hola* works any time, with anyone.', ex: `hola = hello
buenos días = good morning (until about noon)
buenas tardes = good afternoon (until dark)
buenas noches = good evening, good night
hasta luego = see you later`, tip: 'Spanish opens questions and exclamations with an upside-down mark: *¿Qué tal?* *¡Hola!*' },
      { h: 'How are you?', p: ['*tú* is “you” for friends, family and people your age. *usted* is the polite “you” for strangers, older people and work.'], ex: `¿Cómo estás? = How are you? (to a friend)
¿Cómo está usted? = How are you? (polite)
Muy bien, gracias. = Very well, thank you.
¿Y tú? = And you?` },
      { h: 'Introducing yourself', ex: `¿Cómo te llamas? = What's your name?
Me llamo Ana. = My name is Ana.
Mucho gusto, Ana. = Nice to meet you, Ana.
Perdón, no hablo mucho español. = Sorry, I don't speak much Spanish.` }],
      q: `? It's 3 p.m. You greet the shopkeeper: => Buenas tardes. || Buenas noches. || Buenos días.
? Ask an older neighbour how they are: => ¿Cómo está usted? || ¿Cómo estás? || ¿Cómo te llamas? ## Use usted to be polite.
? Someone says «gracias». You answer: => De nada. || Por favor. || Perdón.` },
    { id: 'sounds', title: 'Los sonidos', en: 'How to say what you read',
      w: `casa|house|f
calle|street|f
niño/niña|child, boy / girl
año|year|m
mujer|woman|f
hombre|man|m
queso|cheese|m
agua|water|f
guitarra|guitar|f
perro|dog|m
pero|but|conj
ciudad|city|f`,
      t: [{ h: 'Five pure vowels', p: 'Each vowel has one short sound and never changes: **a** (father), **e** (bet), **i** (see), **o** (more), **u** (food).', ex: `casa = house
mesa = table
vino = wine
mucho = a lot` },
      { h: 'Letters that surprise you', tb: `*example|letters|sound
mujer|j|strong h, as in “loch”
hombre|h|always silent
calle|ll|y, as in “yes”
niño|ñ|ny, as in “canyon”
queso|que, qui|k (the u is silent)
guitarra|gue, gui|hard g (the u is silent)
ciudad|ce, ci, z|s (th in Spain)`, tip: '*b* and *v* sound the same in Spanish: a soft b.' },
      { h: 'One r or two', p: ['A single *r* inside a word is a quick tap, like the tt in American “butter”. Double *rr*, or an *r* that starts a word, is rolled. It changes meaning:'], ex: `pero = but
perro = dog`, tip: 'Words ending in a vowel, n or s are stressed on the second-to-last syllable. An accent mark shows an exception: *adiós*, *café*.' }],
      q: `e Which letter is silent in *hombre*? => h || m || b
e The ll in *calle* sounds like… => y in “yes” || l in “like” || sh in “she”
e *pero* means “but”. What does *perro* mean? => dog || pear || for` },
    { id: 'be', title: 'Ser y estar', en: 'Two verbs for “to be”',
      w: `ser|to be (identity)|v
estar|to be (state, place)|v
yo|I|pron
tú|you (informal)|pron
usted|you (polite)|pron
él|he|pron
ella|she|pron
nosotros|we|pron
ellos|they|pron
cansado/cansada|tired|adj
contento/contenta|happy|adj
estudiante|student
aquí|here|adv`,
      t: [{ h: 'Ser: who or what something is', p: 'Use **ser** for identity, origin, job and description: things that define you.', tb: `|*ser|*estar
yo|soy|estoy
tú|eres|estás
él, ella, usted|es|está
nosotros|somos|estamos
ellos, ustedes|son|están`, tip: 'The verb ending already says who, so *yo*, *tú* and the rest are usually dropped: *Soy Ana.*' },
      { h: 'Ser in sentences', ex: `Soy estudiante. = I'm a student.
Soy de Canadá. = I'm from Canada.
Ella es muy simpática. = She's very nice.
¿Eres de México? = Are you from Mexico?` },
      { h: 'Estar: how or where', p: 'Use **estar** for feelings, temporary states and location.', ex: `Estoy cansado. = I'm tired. (said by a man)
Estoy cansada. = I'm tired. (said by a woman)
¿Dónde está el baño? = Where is the bathroom?
Estamos aquí. = We're here.`, tip: 'Memory trick: “How you feel and where you are, always use the verb **estar**.”' }],
      q: `? “I'm from Canada.” => Soy de Canadá. || Estoy de Canadá. || Es de Canadá. ## Origin is identity: ser.
? ¿Dónde ___ el baño? => está || es || son ## Location: estar.
? Nosotros ___ estudiantes. => somos || estamos || son
t tú ___ (estar) => estás` },
    { id: 'nouns', title: 'El, la, un, una', en: 'Gender, articles and plurals',
      w: `libro|book|m
mesa|table|f
amigo|friend (male)|m
amiga|friend (female)|f
coche|car|m
problema|problem|m
mano|hand|f
grande|big|adj
pequeño/pequeña|small|adj
nuevo/nueva|new|adj
bonito/bonita|pretty, nice|adj
rojo/roja|red|adj`,
      t: [{ h: 'Every noun has a gender', p: 'Most nouns ending in **-o** are masculine and most ending in **-a** are feminine. Masculine words are blue in this app, feminine words pink.', tb: `|*masculine|*feminine
the|el libro|la mesa
the (plural)|los libros|las mesas
a|un amigo|una amiga
some|unos amigos|unas amigas`, tip: 'Famous exceptions: *el problema*, *el día*, *la mano*.' },
      { h: 'Plurals', p: 'Add **-s** after a vowel and **-es** after a consonant.', ex: `dos libros = two books
dos ciudades = two cities
las casas bonitas = the pretty houses` },
      { h: 'Adjectives follow and agree', p: 'Adjectives usually come **after** the noun and match its gender and number. Adjectives in -e, like *grande*, only add -s.', ex: `Tengo un coche rojo. = I have a red car.
La casa es pequeña. = The house is small.
Son mis amigos nuevos. = They are my new friends.` }],
      q: `? ___ mesa => la || el || los
? ___ problema => el || la || las ## Nouns in -ma from Greek are masculine.
? “a red house” => una casa roja || una roja casa || un casa rojo
? Plural of «ciudad»: => ciudades || ciudads || ciudad` },
    { id: 'numbers', title: 'Los números', en: 'Numbers, age and prices',
      w: `uno|one|num
dos|two|num
tres|three|num
cuatro|four|num
cinco|five|num
seis|six|num
siete|seven|num
ocho|eight|num
nueve|nine|num
diez|ten|num
veinte|twenty|num
cien|one hundred|num
cuánto|how much|adv`,
      t: [{ h: '0 to 15', tb: `|*|||*
0|cero||8|ocho
1|uno||9|nueve
2|dos||10|diez
3|tres||11|once
4|cuatro||12|doce
5|cinco||13|trece
6|seis||14|catorce
7|siete||15|quince` },
      { h: 'Up to 100', p: '16 to 29 are one word; from 31 on, join with *y*: *treinta y uno*.', tb: `|*|||*
16|dieciséis||50|cincuenta
20|veinte||60|sesenta
21|veintiuno||70|setenta
30|treinta||80|ochenta
40|cuarenta||90, 100|noventa, cien` },
      { h: 'Age and prices', p: 'In Spanish you **have** years: use *tener*.', ex: `¿Cuántos años tienes? = How old are you?
Tengo treinta años. = I'm thirty years old.
¿Cuánto cuesta? = How much does it cost?
Cuesta veinte pesos. = It costs twenty pesos.` }],
      q: `? 15 => quince || cinco || cincuenta
? “I'm thirty.” => Tengo treinta años. || Soy treinta años. || Estoy treinta. ## Age uses tener: you have years.
? 42 => cuarenta y dos || catorce y dos || cuarenta dos
t 7 in Spanish: => siete` },
    { id: 'have', title: 'La familia', en: 'To have, family and my / your',
      w: `tener|to have|v
familia|family|f
madre|mother|f
padre|father|m
hermano|brother|m
hermana|sister|f
hijo|son|m
hija|daughter|f
hambre|hunger|f
sed|thirst|f
hay|there is, there are
gato|cat|m`,
      t: [{ h: 'Tener: to have', tb: `|*tener
yo|tengo
tú|tienes
él, ella, usted|tiene
nosotros|tenemos
ellos, ustedes|tienen`, ex: `Tengo dos hermanos. = I have two brothers. (or siblings)
¿Tienes hijos? = Do you have children?` },
      { h: 'My, your, his', p: '*mi*, *tu*, *su* add **-s** before a plural: *mis padres*. *su* means his, her, their or your (polite).', ex: `Mi madre se llama Rosa. = My mother's name is Rosa.
Tus padres son muy simpáticos. = Your parents are very nice.
Su hermana vive en Lima. = His sister lives in Lima.` },
      { h: 'Feelings you “have”, and hay', p: 'Hunger, thirst, cold and sleepiness use *tener*. *hay* means both “there is” and “there are”.', ex: `Tengo hambre. = I'm hungry.
¿Tienes sed? = Are you thirsty?
Hay un gato en la casa. = There's a cat in the house.
No hay agua. = There's no water.` }],
      q: `? “I'm hungry.” => Tengo hambre. || Estoy hambre. || Soy hambre.
? ___ padres viven en Madrid. (my) => Mis || Mi || Me
? “There are two cats.” => Hay dos gatos. || Son dos gatos. || Tiene dos gatos.
t él ___ (tener) => tiene` },
    { id: 'verbs', title: 'Hablo, como, vivo', en: 'The present tense',
      w: `hablar|to speak|v
trabajar|to work|v
comer|to eat|v
beber|to drink|v
vivir|to live|v
español|Spanish (language)|m
inglés|English (language)|m
trabajo|work, job|m
siempre|always|adv
un poco|a little|adv
todos los días|every day|adv`,
      t: [{ h: 'Three patterns', p: 'Drop -ar, -er or -ir and add the ending for the person.', tb: `|*hablar|*comer|*vivir
yo|hablo|como|vivo
tú|hablas|comes|vives
él, ella, usted|habla|come|vive
nosotros|hablamos|comemos|vivimos
ellos, ustedes|hablan|comen|viven`, tip: 'Notice that *yo* always ends in **-o**, *tú* in **-s**, *nosotros* in **-mos** and *ellos* in **-n**.' },
      { h: 'In sentences', ex: `Hablo un poco de español. = I speak a little Spanish.
¿Dónde vives? = Where do you live?
Trabajamos todos los días. = We work every day.
Mi hermano come mucho. = My brother eats a lot.` },
      { h: 'One present, three in English', p: '*Trabajo* means “I work”, “I’m working” and “I do work”. Spanish needs no “do” in questions.', ex: `¿Hablas inglés? = Do you speak English?
Ellos viven en Chile. = They live in Chile.` }],
      q: `? Yo ___ en Toronto. (vivir) => vivo || vive || vivir
? Ellos ___ español. (hablar) => hablan || habla || hablamos
? “Do you speak English?” => ¿Hablas inglés? || ¿Haces hablar inglés? || ¿Hablo inglés?
t nosotros ___ (comer) => comemos` },
    { id: 'questions', title: 'No y las preguntas', en: 'Saying no and asking questions',
      w: `qué|what|pron
quién|who|pron
dónde|where|adv
cuándo|when|adv
por qué|why|adv
porque|because|conj
cómo|how|adv
nada|nothing|pron
nunca|never|adv
entender|to understand|v
saber|to know (a fact)|v
también|also, too|adv`,
      t: [{ h: 'No goes before the verb', ex: `No hablo francés. = I don't speak French.
No entiendo. = I don't understand.
No sé. = I don't know.
No como nada. = I'm not eating anything.`, tip: 'Double negatives are correct: *No tengo nada* is literally “I don\'t have nothing”.' },
      { h: 'Question words', p: 'Question words always carry an accent. The verb comes right after them.', ex: `¿Qué es esto? = What is this?
¿Quién es ella? = Who is she?
¿Cuándo trabajas? = When do you work?
¿Por qué estudias español? = Why are you studying Spanish?
Porque me gusta. = Because I like it.` },
      { h: 'Survival phrases', ex: `¿Puede repetir, por favor? = Can you repeat that, please?
Más despacio, por favor. = Slower, please.
¿Cómo se dice «water»? = How do you say “water”?` }],
      q: `? “I don't understand.” => No entiendo. || Entiendo no. || No entender.
? ¿___ vives? (where) => Dónde || Cuándo || Quién
e *¿Por qué?* and *porque* mean… => why? and because || because and why? || what? and who?
? “I don't have anything.” => No tengo nada. || Tengo no nada. || No nada tengo algo.` },
    { id: 'food', title: 'En el restaurante', en: 'Food, ordering and gustar',
      w: `querer|to want|v
café|coffee|m
cerveza|beer|f
pan|bread|m
carne|meat|f
pollo|chicken|m
pescado|fish (food)|m
arroz|rice|m
fruta|fruit|f
cuenta|bill, check|f
sin|without|prep
me gusta|I like (it)
rico/rica|delicious; rich|adj`,
      t: [{ h: 'Ordering', p: '*quiero* is fine with friends; *quisiera* (I would like) is more polite.', ex: `Quisiera un café, por favor. = I'd like a coffee, please.
Quiero el pollo con arroz. = I want the chicken with rice.
Una mesa para dos, por favor. = A table for two, please.
La cuenta, por favor. = The bill, please.` },
      { h: 'I like: me gusta', p: 'Literally “it pleases me”. Use *gusta* for one thing or an action, *gustan* for several.', ex: `Me gusta el café. = I like coffee.
Me gustan las frutas. = I like fruit.
No me gusta la carne. = I don't like meat.
¿Te gusta cocinar? = Do you like cooking?` },
      { h: 'At the table', ex: `¿Qué recomienda? = What do you recommend?
Soy vegetariano. = I'm vegetarian.
Sin azúcar, por favor. = Without sugar, please.
¡Está muy rico! = It's delicious!` }],
      q: `? The polite way to order: => Quisiera un café. || Quiero café ahora. || Dame café.
? Me ___ las frutas. => gustan || gusta || gusto ## Several things: gustan.
? “The bill, please.” => La cuenta, por favor. || El menú, por favor. || La mesa, por favor.
? “I don't like meat.” => No me gusta la carne. || Me no gusta la carne. || No gusto la carne.` },
    { id: 'go', title: 'En la ciudad', en: 'Going places and the near future',
      w: `ir|to go|v
tienda|store, shop|f
estación|station|f
aeropuerto|airport|m
tren|train|m
autobús|bus|m
izquierda|left|f
derecha|right|f
todo recto|straight ahead|adv
cerca|near|adv
lejos|far|adv
billete|ticket|m`,
      t: [{ h: 'Ir: to go', p: 'Use *ir a*. **a + el** becomes **al**.', tb: `|*ir
yo|voy
tú|vas
él, ella, usted|va
nosotros|vamos
ellos, ustedes|van`, ex: `Voy al aeropuerto. = I'm going to the airport.
Vamos a la playa. = We're going to the beach.` },
      { h: 'Going to do something', p: '*ir a* + infinitive is the easy future.', ex: `Voy a comer. = I'm going to eat.
Mañana vamos a trabajar. = Tomorrow we're going to work.
¿Qué vas a hacer? = What are you going to do?` },
      { h: 'Finding your way', ex: `¿Dónde está la estación? = Where is the station?
A la izquierda. = To the left.
Siga todo recto. = Keep going straight.
Está cerca de aquí. = It's near here.`, tip: 'In Latin America, a ticket is often *un boleto*, and a bus can be *un camión* (Mexico) or *un colectivo* (Argentina).' }],
      q: `? Voy ___ aeropuerto. => al || a el || a la
? “We're going to eat.” => Vamos a comer. || Vamos comer. || Vamos a comemos.
e *a la derecha* means… => to the right || to the left || straight ahead
t tú ___ (ir) => vas` },
    { id: 'time', title: 'El tiempo', en: 'Days, time and daily routine',
      w: `hoy|today|adv
mañana|tomorrow; morning|adv
ayer|yesterday|adv
ahora|now|adv
día|day|m
semana|week|f
noche|night|f
hora|hour, time|f
lunes|Monday|m
viernes|Friday|m
sábado|Saturday|m
domingo|Sunday|m
temprano|early|adv`,
      t: [{ h: 'The days', p: 'Days are not capitalized. **el lunes** = on Monday, **los lunes** = on Mondays.', ex: `lunes, martes, miércoles = Monday, Tuesday, Wednesday
jueves, viernes = Thursday, Friday
sábado, domingo = Saturday, Sunday
Trabajo los lunes. = I work on Mondays.` },
      { h: 'What time is it?', p: 'Hours are feminine plural, except one o\'clock.', ex: `¿Qué hora es? = What time is it?
Es la una. = It's one o'clock.
Son las tres. = It's three o'clock.
Son las ocho y media. = It's half past eight.
La clase es a las nueve. = The class is at nine.` },
      { h: 'Daily routine', p: 'Some verbs carry a small pronoun: *me*, *te*, *se*.', ex: `Me levanto temprano. = I get up early.
¿A qué hora te acuestas? = What time do you go to bed?
Hoy no trabajo. = I'm not working today.` }],
      q: `? “It's three o'clock.” => Son las tres. || Es las tres. || Es la tres.
? “on Mondays” => los lunes || en lunes || el lunes todos
e *mañana* can mean… => tomorrow or morning || yesterday or evening || now or later
? “I get up early.” => Me levanto temprano. || Levanto me temprano. || Yo levanto temprano me.` },
    { id: 'past', title: 'Ayer comí…', en: 'Talking about the past',
      w: `hacer|to do, to make|v
ver|to see|v
comprar|to buy|v
llegar|to arrive|v
película|movie|f
anoche|last night|adv
semana pasada|last week|f
mucho/mucha|a lot, much|adj
bien|well|adv
mal|badly|adv
primero|first|adv
después|afterwards|adv`,
      t: [{ h: 'The preterite', p: 'For finished actions, change the ending. *-er* and *-ir* verbs share one set.', tb: `|*hablar|*comer, vivir
yo|hablé|comí
tú|hablaste|comiste
él, ella, usted|habló|comió
nosotros|hablamos|comimos
ellos, ustedes|hablaron|comieron`, tip: 'The accent matters: *hablo* = I speak, *habló* = he or she spoke.' },
      { h: 'Four you need now', p: '*ser* and *ir* share the same past: *fui* means “I was” or “I went”.', tb: `|*ir / ser|*hacer|*tener
yo|fui|hice|tuve
tú|fuiste|hiciste|tuviste
él, ella, usted|fue|hizo|tuvo
nosotros|fuimos|hicimos|tuvimos
ellos, ustedes|fueron|hicieron|tuvieron` },
      { h: 'Telling someone about your day', ex: `¿Qué hiciste ayer? = What did you do yesterday?
Fui al cine con mi hermana. = I went to the movies with my sister.
Vimos una película muy buena. = We saw a very good movie.
Después comimos tacos. = Afterwards we ate tacos.` }],
      q: `? Ayer yo ___ pollo. (comer) => comí || como || comió
? “I went to the movies.” => Fui al cine. || Voy al cine. || Fue al cine.
e *habló* means… => he or she spoke || I speak || we spoke
t tú ___ (hablar, pretérito) => hablaste` },
  ],
  scenes: [
    { id: 'cafe', title: 'En el café', en: 'At the café', place: 'Ciudad de México', decor: '☕ 🥐 🌵', after: 'food', cast: { A: ['Camarero', 'm'], B: ['Lucía', 'f'] },
      lines: `A Buenos días. ¿Qué quiere tomar? = Good morning. What would you like to drink?
B Buenos días. Quisiera un café con leche, por favor. = Good morning. I'd like a coffee with milk, please.
A ¿Algo para comer? = Anything to eat?
B Sí, un pan dulce. ¿Cuánto cuesta? = Yes, a sweet bread. How much is it?
A Son cincuenta pesos en total. = It's fifty pesos in total.
B Aquí tiene. = Here you are.
A Muchas gracias. ¡Buen provecho! = Thank you very much. Enjoy your meal!
B Gracias, hasta luego. = Thanks, see you later.`,
      quiz: [['What does Lucía drink?', 'Coffee with milk', 'Tea', 'Hot chocolate'], ['How much does she pay?', '50 pesos', '15 pesos', '5 pesos']] },
    { id: 'fiesta', title: 'En una fiesta', en: 'Meeting at a party', place: 'Bogotá', decor: '🎉 🎶 🏠', after: 'questions', cast: { A: ['Diego', 'm'], B: ['Emma', 'f'] },
      lines: `A ¡Hola! Me llamo Diego. ¿Y tú? = Hi! My name is Diego. And you?
B Soy Emma. Mucho gusto. = I'm Emma. Nice to meet you.
A ¿De dónde eres? = Where are you from?
B Soy de Canadá, pero ahora vivo aquí. = I'm from Canada, but I live here now.
A ¡Hablas muy bien español! = You speak Spanish very well!
B Gracias, pero solo un poco. ¿Qué haces tú? = Thanks, but only a little. What do you do?
A Soy profesor de música. ¿Te gusta bailar? = I'm a music teacher. Do you like dancing?
B Me gusta mucho, ¡pero bailo muy mal! = I like it a lot, but I dance very badly!`,
      quiz: [['Where is Emma from?', 'Canada', 'Colombia', 'Spain'], ['What does Diego teach?', 'Music', 'Spanish', 'Dance'], ['What does Emma say about her dancing?', "She's bad at it", "She's very good", 'She never dances']] },
  ],
  expressions: ['Poco a poco se llega lejos. = Little by little, one gets far. = Slow and steady wins.', 'No hay mal que por bien no venga. = There is no bad from which good does not come. = Every cloud has a silver lining.', 'El que busca, encuentra. = Who seeks, finds.', 'Más vale tarde que nunca. = Better late than never.', 'Querer es poder. = To want is to be able. = Where there’s a will, there’s a way.'],
  channels: ['Dreaming Spanish|A1–C1|Stories and chats sorted by level, with no English. Start with “superbeginner”.', 'Easy Spanish|A2–B2|Street interviews with Spanish and English subtitles.', 'Butterfly Spanish|A1–B1|Grammar and pronunciation explained in English.'],
};
