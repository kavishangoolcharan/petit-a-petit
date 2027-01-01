// Russian. Stress is marked with an accent for reading; it isn't part of normal spelling. Format: see build.js.
export default {
  praise: ['Отли́чно!', 'Молоде́ц!', 'Пра́вильно!', 'Хорошо́!'], greet: ['До́брый день!', 'До́брый ве́чер!'],
  unlock: { gender: 'nouns', conj: 'verbs' },
  genderRules: [['а', 'f', 'кни́га'], ['я', 'f', 'семья́'], ['о', 'n', 'окно́'], ['е', 'n', 'мо́ре'], ['ие', 'n', 'зда́ние'], ['т', 'm', 'биле́т'], ['к', 'm', 'уро́к'], ['н', 'm', 'магази́н'], ['р', 'm', 'теа́тр'], ['д', 'm', 'го́род'], ['м', 'm', 'дом'], ['л', 'm', 'стол'], ['й', 'm', 'музе́й']],
  extra: { и: 'and', в: 'in, to', на: 'on, at, to', с: 'with', у: 'at, by (у меня есть: I have)', не: 'not', что: 'what; that', это: 'this is, it is', из: 'from', до: 'until', меня: 'me', мне: 'to me', тебя: 'you', вас: 'you (formal)', вам: 'to you (formal)', а: 'and, but', но: 'but', к: 'towards', по: 'along, in (a language)', за: 'for, behind' },
  conj: { persons: ['я', 'ты', 'он/она́', 'мы', 'вы', 'они́'], names: ['present'], verbs: {
    говори́ть: ['to speak', 'говорю́ говори́шь говори́т говори́м говори́те говоря́т'], рабо́тать: ['to work', 'рабо́таю рабо́таешь рабо́тает рабо́таем рабо́таете рабо́тают'], жить: ['to live', 'живу́ живёшь живёт живём живёте живу́т'],
    знать: ['to know', 'зна́ю зна́ешь зна́ет зна́ем зна́ете зна́ют'], понима́ть: ['to understand', 'понима́ю понима́ешь понима́ет понима́ем понима́ете понима́ют'], де́лать: ['to do', 'де́лаю де́лаешь де́лает де́лаем де́лаете де́лают'],
    хоте́ть: ['to want', 'хочу́ хо́чешь хо́чет хоти́м хоти́те хотя́т'], люби́ть: ['to love, to like', 'люблю́ лю́бишь лю́бит лю́бим лю́бите лю́бят'], идти́: ['to go (on foot)', 'иду́ идёшь идёт идём идёте иду́т'], е́хать: ['to go (by vehicle)', 'е́ду е́дешь е́дет е́дем е́дете е́дут'] } },
  lessons: [
    { id: 'hello', title: 'Приве́т!', en: 'Greetings and politeness',
      w: `приве́т|hi
здра́вствуйте|hello (polite)
до́брое у́тро|good morning
до́брый день|good afternoon
до́брый ве́чер|good evening
пока́|bye
до свида́ния|goodbye
спаси́бо|thank you
пожа́луйста|please; you're welcome
извини́те|excuse me, sorry
да|yes|adv
нет|no|adv
о́чень прия́тно|nice to meet you`,
      t: [{ h: 'Listen first', p: 'You don\'t need the alphabet yet: read the grey line under each word. The accent shows which syllable is **strong**. It is never written in real Russian, only in lessons.', ex: `приве́т = hi (friends)
здра́вствуйте = hello (polite)
пока́ = bye (friends)
до свида́ния = goodbye`, tip: 'In *здра́вствуйте* the first в is silent: say “zdrást-vuy-tye”.' },
      { h: 'Please, thank you, sorry', ex: `спаси́бо = thank you
пожа́луйста = please, you're welcome
извини́те = excuse me, sorry
да = yes
нет = no`, tip: '*пожа́луйста* is said faster than it looks: “pa-zhál-sta”.' },
      { h: 'Meeting someone', p: '*ты* is “you” for friends and family. *вы* is polite, or for several people.', ex: `Как дела́? = How are you?
Хорошо́, спаси́бо. = Good, thank you.
Как вас зову́т? = What's your name? (polite)
Меня́ зову́т А́нна. = My name is Anna.
О́чень прия́тно! = Nice to meet you!` }],
      q: `? Greet your new boss: => Здра́вствуйте! || Приве́т! || Пока́!
? Someone says «спаси́бо». You answer: => Пожа́луйста. || Извини́те. || До свида́ния.
? “What's your name?” (polite) => Как вас зову́т? || Как дела́? || Меня́ зову́т?` },
    { id: 'script1', title: 'А, К, М, Р, С', en: 'The alphabet, part 1: letters you half know',
      w: `ма́ма|mom|f
па́па|dad|m
дом|house, home|m
кот|cat|m
вода́|water|f
рестора́н|restaurant|m
метро́|subway|n
парк|park|m
суп|soup|m
окно́|window|n
нос|nose|m
сок|juice|m`,
      t: [{ h: 'True friends', p: 'Five letters look and sound the way you expect: **А К М О Т**. You can already read:', ex: `ма́ма = mom
кот = cat
а́том = atom` },
      { h: 'False friends', p: 'These look like Latin letters but sound different. Learn them first and half the work is done.', tb: `*letter|sound|*example
В в|v|вода́
Н н|n|нос
Р р|rolled r|парк
С с|s|сок
У у|oo|суп
Е е|ye|нет
Х х|kh, as in “loch”|хорошо́` },
      { h: 'Three easy new ones', tb: `*letter|sound|*example
Д д|d|дом
П п|p|па́па
Л л|l|стол`, tip: 'An **o** without stress sounds like “a”: *вода́* is “va-DÁ”, *окно́* is “ak-NÓ”.' }],
      q: `e The letter **Р** sounds like… => r || p || b
e The letter **Н** sounds like… => n || h || m
e How do you read *сок*? => sok || kok || cok
e What is a *рестора́н*? => a restaurant || a pestle || a factory` },
    { id: 'script2', title: 'Ж, Ш, Ы, Я', en: 'The alphabet, part 2: the new letters',
      w: `чай|tea|m
журна́л|magazine|m
шко́ла|school|f
язы́к|language; tongue|m
сыр|cheese|m
э́то|this is, it is|pron
Росси́я|Russia|f
ию́ль|July|m
борщ|borscht, beet soup|m
центр|centre|m
го́род|city|m
я́блоко|apple|n`,
      t: [{ h: 'New shapes, known sounds', tb: `*letter|sound|*example
Б б|b|борщ
Г г|g|го́род
З з|z|магази́н
И и|ee|и́мя
Й й|y, as in “boy”|чай
Ф ф|f|ко́фе
Э э|e, as in “bet”|э́то` },
      { h: 'Hissing letters', tb: `*letter|sound|*example
Ж ж|s in “pleasure”|журна́л
Ц ц|ts|центр
Ч ч|ch|чай
Ш ш|sh|шко́ла
Щ щ|a long, soft sh|борщ` },
      { h: 'Ya, yo, yu and the signs', tb: `*letter|sound|*example
Я я|ya|я́блоко
Ё ё|yo, always stressed|ёлка
Ю ю|yu|ию́ль
Ы ы|“i” said far back, as in “bit”|сыр
Ь ь|no sound: softens the letter before|день`, tip: 'Read every sign you see: *метро́*, *кафе́*, *банк*, *такси́*. You know more words than you think.' }],
      q: `e The letter **Ш** sounds like… => sh || ch || zh
e How do you read *чай*? => chay || shay || kay
e The sign **ь**… => softens the letter before it || is a vowel || sounds like b
e What is a *журна́л*? => a magazine || a journey || a giraffe` },
    { id: 'be', title: 'Я студе́нт', en: 'I am: sentences without “to be”',
      w: `я|I|pron
ты|you (informal)|pron
он|he|pron
она́|she|pron
мы|we|pron
вы|you (polite, plural)|pron
они́|they|pron
студе́нт|student (male)|m
врач|doctor|m
кто|who|pron
здесь|here|adv
не|not|adv`,
      t: [{ h: 'No “am”, “is” or “are”', p: 'In the present, Russian simply leaves out “to be”. It has no “a” or “the” either.', ex: `Я студе́нт. = I'm a student. (said by a man)
Я студе́нтка. = I'm a student. (said by a woman)
Она́ врач. = She's a doctor.
Мы здесь. = We're here.` },
      { h: 'This is…', p: '*э́то* means “this is”, “that is” and “it is”.', ex: `Э́то мой дом. = This is my house.
Кто э́то? = Who is this?
Что э́то? = What is this?
Э́то чай. = This is tea.`, tip: '*что* is pronounced “shto”.' },
      { h: 'Not, and questions', p: 'Put *не* before what you deny. For a yes/no question, keep the same words and raise your voice on the key word.', ex: `Я не врач. = I'm not a doctor.
Вы студе́нт? = Are you a student?
Да, я студе́нт. = Yes, I'm a student.
Я из Кана́ды. = I'm from Canada.` }],
      q: `? “She is a doctor.” => Она́ врач. || Он врач. || Они́ врач.
? “This is tea.” => Э́то чай. || Кто чай? || Чай не э́то.
? “I'm not a student.” => Я не студе́нт. || Я нет студе́нт. || Не я студе́нт да.
e *Кто э́то?* means… => Who is this? || What is this? || Where is this?` },
    { id: 'nouns', title: 'Он, она́, оно́', en: 'Three genders, plurals and “my”',
      w: `кни́га|book|f
стол|table|m
маши́на|car|f
друг|friend|m
письмо́|letter|n
ко́мната|room|f
мой/моя́|my|pron
твой/твоя́|your|pron
большо́й/больша́я|big|adj
ма́ленький/ма́ленькая|small|adj
но́вый/но́вая|new|adj
краси́вый/краси́вая|beautiful|adj`,
      t: [{ h: 'Look at the last letter', p: 'The ending almost always tells you the gender.', tb: `gender|ends in|*example
masculine|a consonant, й|стол, друг
feminine|а, я|кни́га, Росси́я
neuter|о, е|окно́, письмо́`, tip: 'Words in **ь** can be masculine or feminine: learn them one by one. *па́па* ends in а but is masculine, of course.' },
      { h: 'My and new agree', tb: `|*my|*new
masculine|мой|но́вый
feminine|моя́|но́вая
neuter|моё|но́вое
plural|мои́|но́вые`, ex: `Э́то моя́ кни́га. = This is my book.
Э́то но́вый стол. = This is a new table.
Моя́ ко́мната ма́ленькая. = My room is small.` },
      { h: 'Plurals', p: 'Masculine and feminine: **-ы** (or **-и** after г, к, х, ж, ч, ш, щ). Neuter: **-а**.', tb: `*one|*several
стол|столы́
маши́на|маши́ны
кни́га|кни́ги
окно́|о́кна` }],
      q: `? ___ кни́га (my) => моя́ || мой || моё
e *письмо́* is… => neuter || masculine || feminine
? “a new car” => но́вая маши́на || но́вый маши́на || но́вое маши́на
? Plural of «кни́га»: => кни́ги || кни́гы || кни́га` },
    { id: 'numbers', title: 'Чи́сла', en: 'Numbers, age and prices',
      w: `оди́н|one|num
два|two|num
три|three|num
четы́ре|four|num
пять|five|num
шесть|six|num
семь|seven|num
во́семь|eight|num
де́вять|nine|num
де́сять|ten|num
два́дцать|twenty|num
сто|one hundred|num
ско́лько|how much, how many|adv`,
      t: [{ h: '0 to 19', tb: `|*|||*
0|ноль||10|де́сять
1|оди́н||11|оди́ннадцать
2|два||12|двена́дцать
3|три||13|трина́дцать
4|четы́ре||14|четы́рнадцать
5|пять||15|пятна́дцать
6|шесть||16|шестна́дцать
7|семь||17|семна́дцать
8|во́семь||18|восемна́дцать
9|де́вять||19|девятна́дцать` },
      { h: 'Up to 100', p: 'Just put the numbers side by side: *два́дцать оди́н* = 21.', tb: `|*|||*
20|два́дцать||60|шестьдеся́т
30|три́дцать||70|се́мьдесят
40|со́рок||80|во́семьдесят
50|пятьдеся́т||90|девяно́сто` },
      { h: 'Age and prices', p: 'The word after a number changes: 1 *год*, 2 to 4 *го́да*, 5 and up *лет* (years).', ex: `Ско́лько вам лет? = How old are you?
Мне три́дцать лет. = I'm thirty.
Ско́лько э́то сто́ит? = How much does this cost?
Сто рубле́й. = A hundred rubles.`, tip: 'Literally, *Мне три́дцать лет* is “to me thirty years”.' }],
      q: `? 21 => два́дцать оди́н || оди́ннадцать || двена́дцать
? “How much does this cost?” => Ско́лько э́то сто́ит? || Ско́лько вам лет? || Что э́то?
e *со́рок* = => 40 || 4 || 14
t 5 in Russian: => пять` },
    { id: 'have', title: 'У меня́ есть…', en: 'To have, and family',
      w: `семья́|family|f
мать|mother|f
оте́ц|father|m
брат|brother|m
сестра́|sister|f
сын|son|m
дочь|daughter|f
муж|husband|m
жена́|wife|f
де́ти|children|noun
соба́ка|dog|f
есть|there is, there are|adv`,
      t: [{ h: 'Having is “at me there is”', p: 'Russian says **у меня́ есть**: “by me there is”. Learn the phrases whole.', tb: `*phrase|meaning
у меня́ есть|I have
у тебя́ есть|you have
у него́ есть|he has
у неё есть|she has
у нас есть|we have
у вас есть|you have (polite)`, ex: `У меня́ есть брат. = I have a brother.
У вас есть де́ти? = Do you have children?` },
      { h: 'Not having: нет', p: 'For “don\'t have”, swap *есть* for **нет**. The thing you lack changes its ending (the genitive).', ex: `У меня́ нет соба́ки. = I don't have a dog.
У меня́ нет вре́мени. = I don't have time.
Здесь нет метро́. = There's no subway here.` },
      { h: 'Your family', ex: `Э́то моя́ сестра́. = This is my sister.
Мой оте́ц врач. = My father is a doctor.
Её зову́т Ма́ша. = Her name is Masha.
Его́ зову́т Ива́н. = His name is Ivan.` }],
      q: `? “I have a brother.” => У меня́ есть брат. || Я есть брат. || Мне брат есть у.
? “Do you have children?” => У вас есть де́ти? || Вы де́ти? || У меня́ есть де́ти?
? “I don't have a dog.” => У меня́ нет соба́ки. || У меня́ не соба́ка. || Я нет соба́ка.
? ___ сестра́ врач. (my) => Моя́ || Мой || Моё` },
    { id: 'verbs', title: 'Я говорю́ по-ру́сски', en: 'The present tense',
      w: `говори́ть|to speak|v
рабо́тать|to work|v
жить|to live|v
знать|to know|v
понима́ть|to understand|v
де́лать|to do|v
по-ру́сски|in Russian|adv
по-англи́йски|in English|adv
рабо́та|work, job|f
всегда́|always|adv
немно́го|a little|adv
ка́ждый день|every day|adv`,
      t: [{ h: 'Two patterns', p: 'Most verbs follow *рабо́тать*; many in *-ить* follow *говори́ть*.', tb: `|*рабо́тать|*говори́ть
я|рабо́таю|говорю́
ты|рабо́таешь|говори́шь
он, она́|рабо́тает|говори́т
мы|рабо́таем|говори́м
вы|рабо́таете|говори́те
они́|рабо́тают|говоря́т` },
      { h: 'In sentences', ex: `Я немно́го говорю́ по-ру́сски. = I speak a little Russian.
Вы говори́те по-англи́йски? = Do you speak English?
Я не понима́ю. = I don't understand.
Она́ рабо́тает ка́ждый день. = She works every day.`, tip: 'One present tense covers “I work” and “I am working”.' },
      { h: 'Living somewhere', p: 'After *в* (in), the place changes its ending, usually to **-е**.', ex: `Где вы живёте? = Where do you live?
Я живу́ в Торо́нто. = I live in Toronto.
Они́ живу́т в Москве́. = They live in Moscow.` }],
      q: `? Я ___ по-ру́сски. => говорю́ || говори́т || говори́ть
? “I don't understand.” => Я не понима́ю. || Я нет понима́ю. || Я понима́ю не́ту.
? “They live in Moscow.” => Они́ живу́т в Москве́. || Они́ живёт в Москва́. || Он живу́т в Москве́.
t мы ___ (рабо́тать) => рабо́таем` },
    { id: 'questions', title: 'Вопро́сы', en: 'Asking questions',
      w: `что|what; that|pron
где|where|adv
когда́|when|adv
почему́|why|adv
потому́ что|because|conj
как|how|adv
ничего́|nothing; never mind|pron
никогда́|never|adv
то́же|also, too|adv
и|and|conj
но|but|conj
и́ли|or|conj`,
      t: [{ h: 'Question words', ex: `Что вы де́лаете? = What are you doing?
Где туале́т? = Where is the washroom?
Когда́ вы рабо́таете? = When do you work?
Почему́ вы у́чите ру́сский? = Why are you learning Russian?
Потому́ что э́то интере́сно. = Because it's interesting.` },
      { h: 'Double negatives are normal', p: 'With *ничего́* and *никогда́* you still need **не**.', ex: `Я ничего́ не зна́ю. = I don't know anything.
Он никогда́ не рабо́тает. = He never works.` },
      { h: 'Survival phrases', ex: `Я не зна́ю. = I don't know.
Повтори́те, пожа́луйста. = Repeat that, please.
Ме́дленнее, пожа́луйста. = Slower, please.
Как э́то по-ру́сски? = How do you say this in Russian?` }],
      q: `? ___ туале́т? (where) => Где || Когда́ || Кто
? “I don't know anything.” => Я ничего́ не зна́ю. || Я ничего́ зна́ю. || Я не ничего́.
e *Почему́?* means… => Why? || When? || How?
? “Slower, please.” => Ме́дленнее, пожа́луйста. || Повтори́те, пожа́луйста. || Ничего́, спаси́бо.` },
    { id: 'food', title: 'В кафе́', en: 'Food and ordering',
      w: `хоте́ть|to want|v
люби́ть|to love, to like|v
ко́фе|coffee|m
хлеб|bread|m
мя́со|meat|n
ры́ба|fish|f
ку́рица|chicken|f
пи́во|beer|n
молоко́|milk|n
са́хар|sugar|m
счёт|bill, check|m
без|without|prep
вку́сно|tasty, delicious|adv`,
      t: [{ h: 'Ordering', p: 'The easiest polite order is **мо́жно** (may I have) or **да́йте, пожа́луйста** (give me, please).', ex: `Мо́жно ко́фе, пожа́луйста? = May I have a coffee, please?
Да́йте, пожа́луйста, суп. = Give me the soup, please.
Я хочу́ чай. = I want tea.
Счёт, пожа́луйста. = The bill, please.` },
      { h: 'Likes', p: '*люби́ть* covers both love and like. Feminine objects change **-а to -у**: *ры́ба* → *ры́бу*.', ex: `Я люблю́ ко́фе. = I love coffee.
Вы лю́бите ры́бу? = Do you like fish?
Я не ем мя́со. = I don't eat meat.
Мне нра́вится суп. = I like the soup.` },
      { h: 'At the table', ex: `Без са́хара, пожа́луйста. = Without sugar, please.
Я вегетариа́нец. = I'm vegetarian. (said by a man)
О́чень вку́сно! = Very tasty!
Прия́тного аппети́та! = Enjoy your meal!` }],
      q: `? Order politely: => Мо́жно ко́фе, пожа́луйста? || Я ко́фе. || Где ко́фе нет?
? “The bill, please.” => Счёт, пожа́луйста. || Суп, пожа́луйста. || Сыр, пожа́луйста.
? Я люблю́ ___ . (ры́ба) => ры́бу || ры́ба || ры́бе ## A feminine object: -а becomes -у.
t я ___ (хоте́ть) => хочу́` },
    { id: 'go', title: 'В го́роде', en: 'Going places and asking the way',
      w: `идти́|to go (on foot)|v
е́хать|to go (by vehicle)|v
магази́н|store, shop|m
вокза́л|train station|m
аэропо́рт|airport|m
по́езд|train|m
авто́бус|bus|m
биле́т|ticket|m
нале́во|to the left|adv
напра́во|to the right|adv
пря́мо|straight ahead|adv
далеко́|far|adv
бли́зко|near|adv`,
      t: [{ h: 'On foot or by vehicle?', p: 'Russian always distinguishes: *идти́* is on foot, *е́хать* is by vehicle.', tb: `|*идти́|*е́хать
я|иду́|е́ду
ты|идёшь|е́дешь
он, она́|идёт|е́дет
мы|идём|е́дем
вы|идёте|е́дете
они́|иду́т|е́дут` },
      { h: 'Where to?', p: 'For movement, use *в* or *на* and the object form: feminine **-а becomes -у**.', ex: `Куда́ вы идёте? = Where are you going?
Я иду́ в магази́н. = I'm going to the store.
Мы е́дем в Москву́. = We're going to Moscow.
Она́ е́дет на авто́бусе. = She's going by bus.` },
      { h: 'Finding your way', ex: `Извини́те, где метро́? = Excuse me, where is the subway?
Иди́те пря́мо. = Go straight ahead.
Пото́м нале́во. = Then to the left.
Э́то далеко́? = Is it far?
Оди́н биле́т, пожа́луйста. = One ticket, please.` }],
      q: `? By train to Moscow: => Мы е́дем в Москву́. || Мы идём в Москву́. || Мы е́дем Москва́.
? “Go straight ahead.” => Иди́те пря́мо. || Иди́те нале́во. || Иди́те далеко́.
e *напра́во* means… => to the right || to the left || straight ahead
t я ___ (идти́) => иду́` },
    { id: 'time', title: 'Вчера́ и за́втра', en: 'Time, days and the past',
      w: `сего́дня|today|adv
за́втра|tomorrow|adv
вчера́|yesterday|adv
сейча́с|now|adv
у́тро|morning|n
день|day|m
неде́ля|week|f
час|hour; one o'clock|m
понеде́льник|Monday|m
пя́тница|Friday|f
суббо́та|Saturday|f
воскресе́нье|Sunday|n
был/была́|was|v`,
      t: [{ h: 'Days and time', p: 'On a day: **в** + the day, and feminine *-а* becomes *-у*: *в суббо́ту*.', ex: `понеде́льник, вто́рник, среда́ = Monday, Tuesday, Wednesday
четве́рг, пя́тница = Thursday, Friday
суббо́та, воскресе́нье = Saturday, Sunday
Кото́рый час? = What time is it?
Сейча́с три часа́. = It's three o'clock now.` },
      { h: 'The past is easy', p: 'Drop *-ть* and add **-л** for a man, **-ла** for a woman, **-ли** for several people. No other endings!', tb: `infinitive|*he|*she|*they
to work|рабо́тал|рабо́тала|рабо́тали
to be|был|была́|бы́ли
to speak|говори́л|говори́ла|говори́ли` },
      { h: 'Telling someone about your day', ex: `Что вы де́лали вчера́? = What did you do yesterday?
Я рабо́тал. = I worked. (said by a man)
Я была́ до́ма. = I was at home. (said by a woman)
Мы смотре́ли фильм. = We watched a movie.
За́втра я бу́ду рабо́тать. = Tomorrow I'll be working.`, tip: 'The easiest future is *я бу́ду* + infinitive.' }],
      q: `? A woman says “I worked”: => Я рабо́тала. || Я рабо́тал. || Я рабо́тали.
e *вчера́* means… => yesterday || tomorrow || today
? “Tomorrow I'll be working.” => За́втра я бу́ду рабо́тать. || Вчера́ я бу́ду рабо́тать. || За́втра я рабо́тал.
? “It's three o'clock.” => Сейча́с три часа́. || Сейча́с три дня́ час. || Час три сего́дня.` },
  ],
  scenes: [
    { id: 'kafe', title: 'В кафе́', en: 'At the café', place: 'Москва́', decor: '☕ 🍰 ❄️', after: 'food', cast: { A: ['Официа́нт', 'm'], B: ['О́льга', 'f'] },
      lines: `A До́брый день! Что вы хоти́те? = Good afternoon! What would you like?
B Здра́вствуйте! Мо́жно чай, пожа́луйста? = Hello! May I have a tea, please?
A С са́харом? = With sugar?
B Нет, спаси́бо, без са́хара. = No, thank you, without sugar.
A Что вы хоти́те есть? = What would you like to eat?
B Да́йте, пожа́луйста, борщ и хлеб. = Give me borscht and bread, please.
A Пожа́луйста! Прия́тного аппети́та! = Here you are! Enjoy your meal!
B Спаси́бо, о́чень вку́сно! = Thank you, it's very tasty!`,
      quiz: [['How does Olga take her tea?', 'Without sugar', 'With sugar', 'With milk'], ['What does she eat?', 'Borscht and bread', 'Fish', 'Cake']] },
    { id: 'poezd', title: 'В по́езде', en: 'On the train', place: 'Москва́ → Каза́нь', decor: '🚂 🌲 🍵', after: 'questions', cast: { A: ['Ива́н', 'm'], B: ['Э́мма', 'f'] },
      lines: `A Здра́вствуйте! Меня́ зову́т Ива́н. = Hello! My name is Ivan.
B О́чень прия́тно. Я Э́мма. = Nice to meet you. I'm Emma.
A Вы о́чень хорошо́ говори́те по-ру́сски! Вы студе́нтка? = You speak Russian very well! Are you a student?
B Нет, я врач. Я из Кана́ды. = No, I'm a doctor. I'm from Canada.
A Где вы живёте? = Where do you live?
B Я живу́ в Москве́. А вы? = I live in Moscow. And you?
A Я живу́ в Каза́ни. У меня́ там семья́. = I live in Kazan. My family is there.
B Извини́те, ме́дленнее, пожа́луйста! = Sorry, slower, please!`,
      quiz: [["What is Emma's job?", 'Doctor', 'Student', 'Teacher'], ['Where does Ivan live?', 'Kazan', 'Moscow', 'Canada']] },
  ],
  expressions: ['Ти́ше е́дешь, да́льше бу́дешь. = Ride quieter, you’ll get further. = Slow and steady wins.', 'Лу́чше по́здно, чем никогда́. = Better late than never.', 'Повторе́ние мать уче́ния. = Repetition is the mother of learning.'],
  channels: ['Easy Russian|A2–B2|Street interviews with subtitles in two languages.', 'Russian With Max|A2–B2|Natural Russian at a calm pace.', 'Real Russian Club|A1–B2|Lessons and everyday vlogs.'],
};
