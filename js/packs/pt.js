// Brazilian Portuguese. Format: see build.js.
export default {
  praise: ['Muito bem!', 'Perfeito!', 'Isso mesmo!', 'Exato!'], greet: ['Olá!', 'Boa noite!'],
  unlock: { gender: 'nouns', conj: 'verbs', past: 'past' },
  genderRules: [['o', 'm', 'livro'], ['a', 'f', 'casa'], ['ção', 'f', 'estação'], ['dade', 'f', 'cidade'], ['agem', 'f', 'viagem'], ['or', 'm', 'calor'], ['ema', 'm', 'problema']],
  extra: { o: 'the (masculine)', a: 'the (feminine); to', os: 'the (plural, masc.)', as: 'the (plural, fem.)', um: 'a (masculine)', uma: 'a (feminine)', do: 'of the (de + o)', da: 'of the (de + a)', no: 'in the (em + o)', na: 'in the (em + a)', ao: 'to the (a + o)', de: 'of, from', em: 'in, on, at', e: 'and', que: 'that, what', com: 'with', por: 'for, by', para: 'for, to', meu: 'my (masculine)', minha: 'my (feminine)', se: 'oneself; if' },
  conj: { persons: ['eu', 'você', 'nós', 'eles'], names: ['presente', 'pretérito perfeito'], verbs: {
    falar: ['to speak', 'falo fala falamos falam', 'falei falou falamos falaram'], trabalhar: ['to work', 'trabalho trabalha trabalhamos trabalham', 'trabalhei trabalhou trabalhamos trabalharam'],
    morar: ['to live (reside)', 'moro mora moramos moram', 'morei morou moramos moraram'], comer: ['to eat', 'como come comemos comem', 'comi comeu comemos comeram'],
    beber: ['to drink', 'bebo bebe bebemos bebem', 'bebi bebeu bebemos beberam'], abrir: ['to open', 'abro abre abrimos abrem', 'abri abriu abrimos abriram'],
    ser: ['to be (identity)', 'sou é somos são', 'fui foi fomos foram'], estar: ['to be (state, place)', 'estou está estamos estão', 'estive esteve estivemos estiveram'],
    ter: ['to have', 'tenho tem temos têm', 'tive teve tivemos tiveram'], ir: ['to go', 'vou vai vamos vão', 'fui foi fomos foram'],
    querer: ['to want', 'quero quer queremos querem', 'quis quis quisemos quiseram'], fazer: ['to do, to make', 'faço faz fazemos fazem', 'fiz fez fizemos fizeram'] } },
  lessons: [
    { id: 'hello', title: 'Olá!', en: 'Greetings and politeness',
      w: `olá|hello
oi|hi
bom dia|good morning
boa tarde|good afternoon
boa noite|good evening, good night
tchau|bye
até logo|see you later
obrigado/obrigada|thank you
de nada|you're welcome
por favor|please
desculpe|sorry
sim|yes|adv
não|no, not|adv
prazer|nice to meet you`,
      t: [{ h: 'Hello and goodbye', p: 'With friends, *oi* is the everyday hello. The other greetings follow the time of day.', ex: `oi = hi
bom dia = good morning
boa tarde = good afternoon
boa noite = good evening, good night
tchau = bye` },
      { h: 'Thank you depends on you', p: 'Men say *obrigado*, women say *obrigada*, whoever they are thanking.', ex: `Obrigado! = Thank you! (said by a man)
Obrigada! = Thank you! (said by a woman)
De nada. = You're welcome.` },
      { h: 'Meeting someone', p: 'Brazilians use *você* for “you” with almost everyone. With older people, *o senhor* or *a senhora* is more respectful.', ex: `Tudo bem? = How are you? (everything well?)
Tudo bem, e você? = I'm well, and you?
Qual é o seu nome? = What's your name?
Meu nome é Ana. = My name is Ana.
Prazer! = Nice to meet you!` }],
      q: `? A woman says thank you: => Obrigada! || Obrigado! || De nada!
? It's 9 a.m. You say: => Bom dia! || Boa tarde! || Boa noite!
? Someone asks «Tudo bem?» You answer: => Tudo bem, e você? || Qual é o seu nome? || Por favor.` },
    { id: 'sounds', title: 'Os sons', en: 'How to say what you read',
      w: `pão|bread|m
mãe|mother|f
coração|heart|m
filho|son|m
banho|shower, bath|m
dia|day|m
noite|night|f
cidade|city|f
rua|street|f
carro|car|m
Brasil|Brazil|m
muito|very, a lot|adv`,
      t: [{ h: 'Nasal sounds', p: 'The wave **~** means the sound goes through your nose. So does a vowel before *m* or *n*.', ex: `pão = bread (like “pow” through the nose)
mãe = mother
coração = heart
bom = good
sim = yes` },
      { h: 'Letters that surprise you', tb: `*example|letters|sound
filho|lh|lli, as in “million”
banho|nh|ny, as in “canyon”
dia|di, de|“jee” in most of Brazil
noite|ti, te|“chee” in most of Brazil
rua|r at the start, rr|h, as in “house”
Brasil|l at the end|w, “Braziw”
coração|ç|s`, tip: 'A final *-o* sounds like “oo” and a final *-e* like “ee”: *livro* is “LEE-vroo”.' },
      { h: 'Ão is everywhere', p: 'Many words that end in -tion in English end in **-ção** in Portuguese:', ex: `informação = information
estação = station, season
educação = education` }],
      q: `e In most of Brazil, *dia* starts like… => “jee” || “dee” || “zee”
e The nh in *banho* sounds like… => ny in “canyon” || n in “ban” || ng in “sing”
e How does the r in *rua* sound? => like an h || like an English r || silent` },
    { id: 'be', title: 'Ser e estar', en: 'Two verbs for “to be”',
      w: `ser|to be (identity)|v
estar|to be (state, place)|v
eu|I|pron
você|you|pron
ele|he|pron
ela|she|pron
nós|we|pron
eles|they|pron
cansado/cansada|tired|adj
feliz|happy|adj
aqui|here|adv
estudante|student`,
      t: [{ h: 'Ser: identity', p: 'Use **ser** for who or what something is: name, origin, job, description.', tb: `|*ser|*estar
eu|sou|estou
você, ele, ela|é|está
nós, a gente|somos|estamos
vocês, eles|são|estão`, tip: 'Brazilians often say *a gente* for “we”, with the verb in the “he” form: *A gente é do Brasil.*' },
      { h: 'Ser in sentences', ex: `Eu sou estudante. = I'm a student.
Ela é do Brasil. = She's from Brazil.
Você é professor? = Are you a teacher?
Nós somos amigos. = We're friends.` },
      { h: 'Estar: state or place', p: 'Use **estar** for how you feel now and for where things are.', ex: `Estou cansada. = I'm tired. (said by a woman)
Ele está feliz. = He's happy.
Onde está o meu celular? = Where is my phone?
Estamos aqui. = We're here.`, tip: 'In speech, *estou* shrinks to *tô* and *está* to *tá*: *Tá bom!* (OK!)' }],
      q: `? “She's from Brazil.” => Ela é do Brasil. || Ela está do Brasil. || Ela são do Brasil.
? Eu ___ cansado. => estou || sou || está
? Nós ___ amigos. => somos || estamos || são
t ele ___ (estar) => está` },
    { id: 'nouns', title: 'O, a, um, uma', en: 'Gender, articles and plurals',
      w: `livro|book|m
mesa|table|f
casa|house|f
amigo|friend (male)|m
amiga|friend (female)|f
problema|problem|m
viagem|trip|f
grande|big|adj
pequeno/pequena|small|adj
novo/nova|new|adj
bonito/bonita|pretty, handsome|adj
vermelho/vermelha|red|adj`,
      t: [{ h: 'Every noun has a gender', p: 'Nouns in **-o** are usually masculine, nouns in **-a** usually feminine.', tb: `|*masculine|*feminine
the|o livro|a mesa
the (plural)|os livros|as mesas
a|um amigo|uma amiga`, tip: 'Exceptions to learn early: *o problema*, *o dia*, *o mapa*.' },
      { h: 'Plurals', p: 'Add **-s** after a vowel. Words in *-m* change to *-ns*, and *-ão* usually becomes *-ões*.', ex: `duas casas = two houses
um homem, dois homens = one man, two men
uma estação, duas estações = one station, two stations` },
      { h: 'Adjectives follow and agree', ex: `um carro vermelho = a red car
uma casa pequena = a small house
Meus amigos novos são legais. = My new friends are cool.`, tip: 'Small words merge: *em + o = no*, *em + a = na*, *de + o = do*, *de + a = da*. *Estou na rua.*' }],
      q: `? ___ mesa => a || o || os
? ___ problema => o || a || as ## Nouns in -ema are masculine.
? “a small house” => uma casa pequena || uma pequena casa || um casa pequeno
? em + a = => na || no || ema` },
    { id: 'numbers', title: 'Os números', en: 'Numbers, age and prices',
      w: `um/uma|one|num
dois/duas|two|num
três|three|num
quatro|four|num
cinco|five|num
seis|six|num
sete|seven|num
oito|eight|num
nove|nine|num
dez|ten|num
vinte|twenty|num
cem|one hundred|num
quanto|how much|adv`,
      t: [{ h: '0 to 19', tb: `|*|||*
0|zero||10|dez
1|um, uma||11|onze
2|dois, duas||12|doze
3|três||13|treze
4|quatro||14|quatorze
5|cinco||15|quinze
6|seis||16|dezesseis
7|sete||17|dezessete
8|oito||18|dezoito
9|nove||19|dezenove`, tip: 'On the phone, Brazilians say *meia* for 6, short for “half a dozen”.' },
      { h: 'Up to 100', p: 'Join tens and units with *e*: *vinte e um*.', tb: `|*|||*
20|vinte||60|sessenta
30|trinta||70|setenta
40|quarenta||80|oitenta
50|cinquenta||90, 100|noventa, cem` },
      { h: 'Age and prices', p: 'In Portuguese you **have** years.', ex: `Quantos anos você tem? = How old are you?
Tenho vinte e oito anos. = I'm twenty-eight.
Quanto custa? = How much does it cost?
Custa dez reais. = It costs ten reais.` }],
      q: `? 35 => trinta e cinco || três e cinco || trinta cinco
? “I'm twenty.” => Tenho vinte anos. || Sou vinte anos. || Estou vinte.
? “two houses” => duas casas || dois casas || duas casa ## dois becomes duas before a feminine noun.
t 8 in Portuguese: => oito` },
    { id: 'have', title: 'A família', en: 'To have, family and my / your',
      w: `ter|to have|v
família|family|f
pai|father|m
irmão|brother|m
irmã|sister|f
filha|daughter|f
criança|child|f
fome|hunger|f
sede|thirst|f
cachorro|dog|m
gato|cat|m
tem|there is, there are; has`,
      t: [{ h: 'Ter: to have', tb: `|*ter
eu|tenho
você, ele, ela|tem
nós|temos
vocês, eles|têm`, ex: `Tenho um irmão. = I have a brother.
Você tem filhos? = Do you have children?
Eles têm dois cachorros. = They have two dogs.` },
      { h: 'My, your, his', p: '*meu, minha* and *seu, sua* agree with the thing owned. For “his” and “her”, Brazilians say *dele* and *dela* after the noun.', ex: `Minha mãe é médica. = My mother is a doctor.
Meus pais moram em Recife. = My parents live in Recife.
o carro dele = his car
a casa dela = her house` },
      { h: 'Feelings, and “there is”', p: 'Hunger, thirst, cold and fear use *com*: you are “with” them. In speech, *tem* also means “there is”.', ex: `Estou com fome. = I'm hungry.
Você está com sede? = Are you thirsty?
Tem um gato na mesa. = There's a cat on the table.` }],
      q: `? “I'm hungry.” => Estou com fome. || Sou fome. || Estou fome.
? ___ mãe é médica. (my) => Minha || Meu || Meus
? “her house” => a casa dela || a casa dele || a dela casa
t nós ___ (ter) => temos` },
    { id: 'verbs', title: 'Falo, como, abro', en: 'The present tense',
      w: `falar|to speak|v
trabalhar|to work|v
morar|to live (reside)|v
comer|to eat|v
beber|to drink|v
abrir|to open|v
português|Portuguese (language)|m
inglês|English (language)|m
trabalho|work, job|m
sempre|always|adv
um pouco|a little|adv
todo dia|every day|adv`,
      t: [{ h: 'Three patterns', p: 'Drop -ar, -er or -ir and add the ending.', tb: `|*falar|*comer|*abrir
eu|falo|como|abro
você, ele, ela|fala|come|abre
nós|falamos|comemos|abrimos
vocês, eles|falam|comem|abrem`, tip: 'Only four forms to learn: *você* takes the same form as *ele* and *ela*.' },
      { h: 'In sentences', ex: `Eu falo um pouco de português. = I speak a little Portuguese.
Onde você mora? = Where do you live?
Nós trabalhamos todo dia. = We work every day.
Ela come muito pão. = She eats a lot of bread.` },
      { h: 'Right now: estar + -ndo', p: 'For something happening now, use *estar* + the *-ndo* form, just like English -ing.', ex: `Estou trabalhando. = I'm working.
O que você está fazendo? = What are you doing?
Eles estão comendo. = They're eating.` }],
      q: `? Eu ___ em São Paulo. (morar) => moro || mora || morar
? Eles ___ inglês. (falar) => falam || fala || falamos
? “I'm working.” (right now) => Estou trabalhando. || Sou trabalhando. || Trabalhando eu.
t nós ___ (comer) => comemos` },
    { id: 'questions', title: 'Não e as perguntas', en: 'Saying no and asking questions',
      w: `o que|what|pron
quem|who|pron
onde|where|adv
quando|when|adv
por que|why|adv
porque|because|conj
como|how|adv
nada|nothing|pron
nunca|never|adv
entender|to understand|v
saber|to know (a fact)|v
também|also, too|adv`,
      t: [{ h: 'Não goes before the verb', ex: `Não falo inglês. = I don't speak English.
Não entendo. = I don't understand.
Não sei. = I don't know.
Não quero nada. = I don't want anything.`, tip: 'Brazilians often repeat it at the end: *Não sei, não.*' },
      { h: 'Question words', p: 'Keep normal word order and raise your voice. *é que* is often added in speech.', ex: `O que é isso? = What is this?
Quem é ela? = Who is she?
Quando você trabalha? = When do you work?
Por que você estuda português? = Why are you studying Portuguese?
Porque eu gosto. = Because I like it.` },
      { h: 'Survival phrases', ex: `Pode repetir, por favor? = Can you repeat that, please?
Mais devagar, por favor. = Slower, please.
Como se diz «water»? = How do you say “water”?` }],
      q: `? “I don't understand.” => Não entendo. || Entendo não é. || Não entender.
? ___ é ela? (who) => Quem || O que || Onde
? “Slower, please.” => Mais devagar, por favor. || Mais rápido, por favor. || Muito obrigado.
? “I don't want anything.” => Não quero nada. || Quero não nada. || Nada não quero algo.` },
    { id: 'food', title: 'No restaurante', en: 'Food, ordering and gostar',
      w: `querer|to want|v
gostar de|to like|v
café|coffee|m
água|water|f
cerveja|beer|f
carne|meat|f
frango|chicken|m
peixe|fish|m
arroz|rice|m
feijão|beans|m
fruta|fruit|f
conta|bill, check|f
sem|without|prep`,
      t: [{ h: 'Ordering', p: '*Eu queria* (I wanted) is the polite way to say “I\'d like”.', ex: `Eu queria um café, por favor. = I'd like a coffee, please.
Quero o frango com arroz. = I want the chicken with rice.
Uma mesa para dois, por favor. = A table for two, please.
A conta, por favor. = The bill, please.` },
      { h: 'Gostar de: to like', p: '*gostar* always needs **de**, which merges with the article.', ex: `Eu gosto de café. = I like coffee.
Gosto do Brasil. = I like Brazil. (de + o)
Você gosta de cozinhar? = Do you like cooking?
Não gosto de carne. = I don't like meat.` },
      { h: 'At the table', ex: `O que você recomenda? = What do you recommend?
Sou vegetariano. = I'm vegetarian.
Sem açúcar, por favor. = Without sugar, please.
Está uma delícia! = It's delicious!` }],
      q: `? The polite way to order: => Eu queria um café. || Me dá café. || Café agora.
? Eu gosto ___ café. => de || a || em
? “The bill, please.” => A conta, por favor. || O menu, por favor. || A mesa, por favor.
? “I like Brazil.” => Gosto do Brasil. || Gosto o Brasil. || Gosto no Brasil.` },
    { id: 'go', title: 'Na cidade', en: 'Going places and the near future',
      w: `ir|to go|v
loja|store, shop|f
estação|station, season|f
aeroporto|airport|m
trem|train|m
ônibus|bus|m
praia|beach|f
esquerda|left|f
direita|right|f
em frente|straight ahead|adv
perto|near|adv
longe|far|adv`,
      t: [{ h: 'Ir: to go', p: 'Use *ir para* or *ir a*: **a + o = ao**.', tb: `|*ir
eu|vou
você, ele, ela|vai
nós|vamos
vocês, eles|vão`, ex: `Vou para o aeroporto. = I'm going to the airport.
Vamos à praia! = Let's go to the beach!` },
      { h: 'Going to do something', p: '*ir* + infinitive is the everyday future, with no extra word between them.', ex: `Vou comer. = I'm going to eat.
Amanhã vamos trabalhar. = Tomorrow we're going to work.
O que você vai fazer? = What are you going to do?` },
      { h: 'Finding your way', ex: `Onde fica a estação? = Where is the station?
Vire à esquerda. = Turn left.
Siga em frente. = Go straight ahead.
Fica perto daqui. = It's near here.`, tip: 'For where a building is, Brazilians use *ficar*: *Onde fica o banheiro?*' }],
      q: `? “We're going to eat.” => Vamos comer. || Vamos a comer. || Vamos comemos.
e *à direita* means… => on the right || on the left || straight ahead
? “Where is the station?” => Onde fica a estação? || Quando fica a estação? || Quem fica a estação?
t eu ___ (ir) => vou` },
    { id: 'time', title: 'O tempo', en: 'Days, time and daily routine',
      w: `hoje|today|adv
amanhã|tomorrow|adv
ontem|yesterday|adv
agora|now|adv
manhã|morning|f
semana|week|f
hora|hour, time|f
segunda-feira|Monday|f
sexta-feira|Friday|f
sábado|Saturday|m
domingo|Sunday|m
cedo|early|adv`,
      t: [{ h: 'The days are numbered', p: 'Sunday counts as day one, so Monday is the “second” day. In speech, *-feira* is dropped.', ex: `segunda, terça, quarta = Monday, Tuesday, Wednesday
quinta, sexta = Thursday, Friday
sábado, domingo = Saturday, Sunday
Trabalho na segunda. = I work on Monday.` },
      { h: 'What time is it?', ex: `Que horas são? = What time is it?
É uma hora. = It's one o'clock.
São três horas. = It's three o'clock.
São oito e meia. = It's half past eight.
A aula é às nove. = The class is at nine.` },
      { h: 'Daily routine', ex: `Eu acordo cedo. = I wake up early.
A que horas você dorme? = What time do you go to sleep?
Hoje eu não trabalho. = I'm not working today.
De manhã eu bebo café. = In the morning I drink coffee.` }],
      q: `e *segunda-feira* is… => Monday || Tuesday || Sunday
? “It's three o'clock.” => São três horas. || É três horas. || Está três horas.
? 8:30 => São oito e meia. || São oito e trinta meia. || É meia oito.
? “I wake up early.” => Eu acordo cedo. || Eu cedo acorda. || Eu acordo tarde.` },
    { id: 'past', title: 'Ontem eu fui…', en: 'Talking about the past',
      w: `fazer|to do, to make|v
ver|to see|v
comprar|to buy|v
chegar|to arrive|v
filme|movie|m
cinema|movie theatre|m
ontem à noite|last night|adv
semana passada|last week|f
bem|well|adv
mal|badly|adv
primeiro|first|adv
depois|afterwards, later|adv`,
      t: [{ h: 'The simple past', p: 'For finished actions, change the ending.', tb: `|*falar|*comer|*abrir
eu|falei|comi|abri
você, ele, ela|falou|comeu|abriu
nós|falamos|comemos|abrimos
vocês, eles|falaram|comeram|abriram`, tip: '*nós* looks the same in the present and the past: words like *ontem* make it clear.' },
      { h: 'Three you need now', p: '*ser* and *ir* share the same past.', tb: `|*ir / ser|*fazer|*ter
eu|fui|fiz|tive
você, ele, ela|foi|fez|teve
nós|fomos|fizemos|tivemos
vocês, eles|foram|fizeram|tiveram` },
      { h: 'Telling someone about your day', ex: `O que você fez ontem? = What did you do yesterday?
Eu fui ao cinema com minha irmã. = I went to the movies with my sister.
Vimos um filme muito bom. = We saw a very good movie.
Depois comemos pizza. = Afterwards we ate pizza.` }],
      q: `? Ontem eu ___ peixe. (comer) => comi || como || comeu
? “I went to the movies.” => Eu fui ao cinema. || Eu vou ao cinema. || Eu foi ao cinema.
e *ela falou* means… => she spoke || she speaks || she will speak
t você ___ (fazer, past) => fez` },
  ],
  scenes: [
    { id: 'padaria', title: 'Na padaria', en: 'At the bakery', place: 'São Paulo', decor: '☕ 🥖 🌇', after: 'food', cast: { A: ['Seu João', 'm'], B: ['Marina', 'f'] },
      lines: `A Bom dia! O que vai querer? = Good morning! What will you have?
B Bom dia! Eu queria um café e um pão de queijo. = Good morning! I'd like a coffee and a cheese bread.
A Com açúcar ou sem açúcar? = With sugar or without sugar?
B Sem açúcar, por favor. Quanto custa? = Without sugar, please. How much is it?
A São doze reais. = It's twelve reais.
B Aqui está. Obrigada! = Here you are. Thank you!
A De nada. Bom dia para você! = You're welcome. Have a good day!`,
      quiz: [['How does Marina take her coffee?', 'Without sugar', 'With sugar', 'With milk'], ['What does she eat?', 'Cheese bread', 'Chicken', 'Fruit']] },
    { id: 'praia', title: 'Na praia', en: 'At the beach', place: 'Rio de Janeiro', decor: '🏖️ 🌊 ⚽', after: 'questions', cast: { A: ['Rafael', 'm'], B: ['Kate', 'f'] },
      lines: `A Oi! Tudo bem? Meu nome é Rafael. = Hi! How are you? My name is Rafael.
B Tudo bem! Eu sou a Kate. Prazer. = I'm well! I'm Kate. Nice to meet you.
A Você não é daqui, né? De onde você é? = You're not from here, right? Where are you from?
B Sou do Canadá, mas moro no Rio agora. = I'm from Canada, but I live in Rio now.
A Que legal! Você fala português muito bem. = How cool! You speak Portuguese very well.
B Obrigada! Eu estudo todo dia. = Thank you! I study every day.
A Você gosta de futebol? = Do you like soccer?
B Gosto, mas não jogo bem! = I do, but I don't play well!`,
      quiz: [['Where does Kate live now?', 'Rio', 'Canada', 'São Paulo'], ['How often does she study?', 'Every day', 'Once a week', 'Never']] },
  ],
  expressions: ['Devagar se vai ao longe. = Slowly one goes far. = Slow and steady wins.', 'Água mole em pedra dura, tanto bate até que fura. = Soft water on hard stone hits until it makes a hole. = Persistence pays off.', 'Antes tarde do que nunca. = Better late than never.', 'Querer é poder. = To want is to be able. = Where there’s a will, there’s a way.'],
  channels: ['Speaking Brazilian Language School|A1–B2|Clear lessons on how Brazilians really speak.', 'Easy Portuguese|A2–B2|Street interviews with subtitles in two languages.', 'Plain Portuguese|A2–B1|Short everyday dialogues explained in English.'],
};
