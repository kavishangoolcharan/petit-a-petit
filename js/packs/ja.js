// Japanese, with romaji after ~. Words are separated by spaces here only. Format: see build.js.
export default {
  praise: ['すごい！~Sugoi!', 'よく できました！~Yoku dekimashita!', '正解！~Seikai!', 'いい です ね！~Ii desu ne!'], greet: ['こんにちは！~Konnichiwa!', 'こんばんは！~Konbanwa!'],
  unlock: {},
  extra: { は: '(marks the topic; said “wa”)', が: '(marks the subject)', を: '(marks the object; said “o”)', に: 'to, at, in', へ: 'to, towards (said “e”)', で: 'at, in, by (where or how it happens)', の: 'of; ’s', と: 'and, with', も: 'also', か: '(makes a question)', です: 'am, is, are (polite)', から: 'from; because', まで: 'until', ね: '“isn’t it?”', よ: '(adds emphasis)', さん: 'Mr., Ms.', でした: 'was, were (polite)' },
  lessons: [
    { id: 'hello', title: 'こんにちは！~Konnichiwa!', en: 'Greetings and politeness',
      w: `こんにちは~konnichiwa|hello, good afternoon
おはよう ございます~ohayō gozaimasu|good morning
こんばんは~konbanwa|good evening
さようなら~sayōnara|goodbye
またね~mata ne|see you
ありがとう ございます~arigatō gozaimasu|thank you
すみません~sumimasen|excuse me, sorry
お願い します~onegai shimasu|please (asking for something)
はい~hai|yes|adv
いいえ~iie|no|adv
はじめまして~hajimemashite|nice to meet you`,
      t: [{ h: 'Hello and goodbye', p: 'Read the grey line: it is **rōmaji**, Japanese in Latin letters. Say every syllable evenly. A line over a vowel makes it twice as long.', ex: `おはよう ございます。~Ohayō gozaimasu. = Good morning.
こんにちは。~Konnichiwa. = Hello. (late morning to evening)
こんばんは。~Konbanwa. = Good evening.
またね！~Mata ne! = See you!` },
      { h: 'The word you will use most', p: '*すみません~sumimasen* gets attention, apologizes, and even thanks someone for their trouble.', ex: `すみません！~Sumimasen! = Excuse me! / Sorry!
ありがとう ございます。~Arigatō gozaimasu. = Thank you.
水 を お願い します。~Mizu o onegai shimasu. = Water, please.`, tip: 'With friends, shorten to *おはよう~ohayō* and *ありがとう~arigatō*.' },
      { h: 'Meeting someone', ex: `はじめまして。~Hajimemashite. = Nice to meet you. (the first time)
アンナ です。~Anna desu. = I'm Anna.
よろしく お願い します。~Yoroshiku onegai shimasu. = Pleased to meet you. (said after your name)
お元気 です か。~Ogenki desu ka. = How are you?` }],
      q: `? Call a waiter: => すみません！~Sumimasen! || またね！~Mata ne! || はじめまして！~Hajimemashite!
? It's 8 a.m. at work: => おはよう ございます。~Ohayō gozaimasu. || こんばんは。~Konbanwa. || さようなら。~Sayōnara.
? Ask for water: => 水 を お願い します。~Mizu o onegai shimasu. || 水 です か。~Mizu desu ka. || ありがとう 水。~Arigatō mizu.` },
    { id: 'script1', title: 'あいうえお~a i u e o', en: 'Hiragana, part 1',
      w: `あさ~asa|morning|noun
いえ~ie|house|noun
うみ~umi|sea|noun
えき~eki|train station|noun
おかね~okane|money|noun
かさ~kasa|umbrella|noun
きのこ~kinoko|mushroom|noun
すし~sushi|sushi|noun
ねこ~neko|cat|noun
いぬ~inu|dog|noun
なつ~natsu|summer|noun
さかな~sakana|fish|noun`,
      t: [{ h: 'Three scripts, one language', p: ['**Hiragana** writes Japanese sounds, **katakana** writes foreign words, and **kanji** are characters with meanings. Start with hiragana: each sign is one syllable.', 'The five vowels are always short and clear: a (father), i (see), u (food, lips relaxed), e (bet), o (more).'], tb: `|*a|*i|*u|*e|*o
|あ~a|い~i|う~u|え~e|お~o
k|か~ka|き~ki|く~ku|け~ke|こ~ko
s|さ~sa|し~shi|す~su|せ~se|そ~so
t|た~ta|ち~chi|つ~tsu|て~te|と~to
n|な~na|に~ni|ぬ~nu|ね~ne|の~no` },
      { h: 'Pictures to remember them', tb: `*sign|remember
か~ka|a **ka**rate kick
く~ku|a beak saying “**coo**”
し~shi|a fishing hook: “**she** fishes”
つ~tsu|a big wave, a **tsu**nami
の~no|a “**no** entry” sign
ね~ne|a cat with a curled tail (**ne**ko)` },
      { h: 'Read your first words', p: 'Cover the grey line with your finger and try.', ex: `あさ~asa = morning
いえ~ie = house
すし~sushi = sushi
ねこ~neko = cat
さかな~sakana = fish` }],
      q: `? Which sign is “ka”? => か~ka || さ~sa || き~ki
? Which word says “neko” (cat)? => ねこ~neko || いぬ~inu || なつ~natsu
e *つ~tsu* looks like… => a wave || a hook || a cat
t “sushi” in hiragana or rōmaji: => すし~sushi` },
    { id: 'script2', title: 'は ま や ら わ~ha ma ya ra wa', en: 'Hiragana, part 2, and a taste of katakana',
      w: `はな~hana|flower; nose|noun
ふゆ~fuyu|winter|noun
ほん~hon|book|noun
まち~machi|town|noun
みず~mizu|water|noun
やま~yama|mountain|noun
よる~yoru|night|noun
わたし~watashi|I, me|pron
ともだち~tomodachi|friend|noun
がっこう~gakkō|school|noun
コーヒー~kōhī|coffee|noun
パン~pan|bread|noun`,
      t: [{ h: 'The rest of the chart', tb: `|*a|*i|*u|*e|*o
h|は~ha|ひ~hi|ふ~fu|へ~he|ほ~ho
m|ま~ma|み~mi|む~mu|め~me|も~mo
y|や~ya||ゆ~yu||よ~yo
r|ら~ra|り~ri|る~ru|れ~re|ろ~ro
w, n|わ~wa||を~o||ん~n`, tip: 'The Japanese **r** is a quick tap, between r, l and d.' },
      { h: 'Two dots, a circle and small signs', p: 'Two dots (*゛*) turn k → g, s → z, t → d, h → b. A circle turns h → p. A small *っ* doubles the next consonant, and small *ゃ ゅ ょ* blend in.', tb: `*signs|how it changes
か が~ka ga|k becomes g
さ ざ~sa za|s becomes z
は ば ぱ~ha ba pa|h becomes b or p
がっこう~gakkō|small っ: hold the k
きょう~kyō|small ょ: kyo, one beat` },
      { h: 'Katakana for borrowed words', p: 'Same sounds, sharper shapes. You will see them on every menu. The long dash ー makes a vowel long.', ex: `コーヒー~kōhī = coffee
パン~pan = bread
ホテル~hoteru = hotel
タクシー~takushī = taxi
カナダ~Kanada = Canada` }],
      q: `? Which sign is “ma”? => ま~ma || ほ~ho || よ~yo
e *が~ga* is か with… => two dots || a circle || a small っ
e Katakana is mostly used for… => borrowed foreign words || verbs || polite speech
? Which word says “yama” (mountain)? => やま~yama || はな~hana || よる~yoru` },
    { id: 'be', title: '私 は…~Watashi wa…', en: 'X is Y: です',
      w: `私~watashi|I, me|pron
あなた~anata|you (use the name instead)|pron
彼~kare|he|pron
彼女~kanojo|she; girlfriend|pron
学生~gakusei|student|noun
先生~sensei|teacher|noun
会社員~kaishain|office worker|noun
日本人~nihonjin|Japanese person|noun
カナダ人~Kanadajin|Canadian person|noun
これ~kore|this (thing)|pron
それ~sore|that (near you)|pron
何~nan|what|pron`,
      t: [{ h: 'Topic は, then です', p: '*は* marks what you are talking about. As a particle it is read **wa**. *です~desu* ends a polite sentence, like am, is or are. The u is almost silent.', ex: `私 は 学生 です。~Watashi wa gakusei desu. = I'm a student.
アンナ さん は 先生 です。~Anna san wa sensei desu. = Anna is a teacher.
カナダ人 です。~Kanadajin desu. = I'm Canadian.`, tip: 'If it\'s clear who you mean, leave out *私は*. Too many “I”s sound self-centred.' },
      { h: 'Not, and questions', p: '“Is not” is *じゃ ない です~ja nai desu*. For a question, add *か~ka*: no change in word order.', ex: `学生 じゃ ない です。~Gakusei ja nai desu. = I'm not a student.
日本人 です か。~Nihonjin desu ka. = Are you Japanese?
はい、そう です。~Hai, sō desu. = Yes, that's right.
いいえ、ちがいます。~Iie, chigaimasu. = No, that's wrong.` },
      { h: 'This and that', ex: `これ は 何 です か。~Kore wa nan desu ka. = What is this?
それ は 本 です。~Sore wa hon desu. = That's a book.
あれ は 私 の 家 です。~Are wa watashi no ie desu. = That over there is my house.`, tip: '*さん~san* goes after other people\'s names, never your own. Use it instead of “you”.' }],
      q: `e The particle *は* is pronounced… => wa || ha || ba
? “I'm a student.” => 私 は 学生 です。~Watashi wa gakusei desu. || 私 学生 は です。~Watashi gakusei wa desu. || です 私 は 学生。~Desu watashi wa gakusei.
? “What is this?” => これ は 何 です か。~Kore wa nan desu ka. || これ は 本 です。~Kore wa hon desu. || 何 は これ。~Nan wa kore.` },
    { id: 'numbers', title: '一 二 三~Ichi ni san', en: 'Numbers, prices and counters',
      w: `一~ichi|one|num
二~ni|two|num
三~san|three|num
四~yon|four|num
五~go|five|num
六~roku|six|num
七~nana|seven|num
八~hachi|eight|num
九~kyū|nine|num
十~jū|ten|num
百~hyaku|hundred|num
千~sen|thousand|num
いくら~ikura|how much|pron`,
      t: [{ h: '1 to 10', tb: `|*|||*
1|一~ichi||6|六~roku
2|二~ni||7|七~nana
3|三~san||8|八~hachi
4|四~yon||9|九~kyū
5|五~go||10|十~jū`, tip: '4 is also *shi* and 7 also *shichi*. *shi* sounds like “death”, so *yon* is safer.' },
      { h: 'Build the rest', tb: `|*|||*
11|十一~jūichi||100|百~hyaku
20|二十~nijū||300|三百~sanbyaku
25|二十五~nijūgo||1,000|千~sen
50|五十~gojū||10,000|一万~ichiman`, p: 'Ten-one is 11, two-ten is 20. Large numbers count in ten-thousands (*万~man*), so prices sound big.' },
      { h: 'Shopping and counting', p: 'To count things, use the native numbers with *-つ*. They work for almost anything.', tb: `|*things|||*things
1|一つ~hitotsu||4|四つ~yottsu
2|二つ~futatsu||5|五つ~itsutsu
3|三つ~mittsu||people|一人、二人~hitori, futari`, ex: `いくら です か。~Ikura desu ka. = How much is it?
千 円 です。~Sen en desu. = It's 1,000 yen.
これ を 二つ ください。~Kore o futatsu kudasai. = Two of these, please.` }],
      q: `? 25 => 二十五~nijūgo || 五十二~gojūni || 二五十~nigojū
? “How much is it?” => いくら です か。~Ikura desu ka. || 何 です か。~Nan desu ka. || 千 円 です。~Sen en desu.
e *二つ~futatsu* means… => two (things) || two people || twenty
t 8 in Japanese: => 八~hachi` },
    { id: 'verbs', title: '食べます~Tabemasu', en: 'Verbs come last',
      w: `食べます~tabemasu|to eat|v
飲みます~nomimasu|to drink|v
見ます~mimasu|to see, to watch|v
読みます~yomimasu|to read|v
話します~hanashimasu|to speak|v
勉強 します~benkyō shimasu|to study|v
働きます~hatarakimasu|to work|v
日本語~nihongo|Japanese (language)|noun
英語~eigo|English (language)|noun
本~hon|book|noun
毎日~mainichi|every day|adv
少し~sukoshi|a little|adv`,
      t: [{ h: 'Object + を + verb', p: 'The verb goes at the **end**. *を* (read **o**) marks what the action is done to.', ex: `すし を 食べます。~Sushi o tabemasu. = I eat sushi.
水 を 飲みます。~Mizu o nomimasu. = I drink water.
本 を 読みます。~Hon o yomimasu. = I read a book.
日本語 を 勉強 します。~Nihongo o benkyō shimasu. = I study Japanese.` },
      { h: 'One ending for everyone', p: 'Polite verbs end in *-ます~-masu*. They don\'t change with the person, and cover both present and future.', tb: `*form|meaning
食べます~tabemasu|eat, will eat
食べません~tabemasen|don't eat, won't eat
食べました~tabemashita|ate
食べません でした~tabemasen deshita|didn't eat` },
      { h: 'In sentences', ex: `毎日 コーヒー を 飲みます。~Mainichi kōhī o nomimasu. = I drink coffee every day.
肉 を 食べません。~Niku o tabemasen. = I don't eat meat.
英語 を 話します か。~Eigo o hanashimasu ka. = Do you speak English?
少し 話します。~Sukoshi hanashimasu. = I speak a little.` }],
      q: `? “I eat sushi.” => すし を 食べます。~Sushi o tabemasu. || 食べます すし を。~Tabemasu sushi o. || すし は 食べ です。~Sushi wa tabe desu. ## The verb comes last.
? “I don't drink.” => 飲みません。~Nomimasen. || 飲みました。~Nomimashita. || 飲みます か。~Nomimasu ka.
e *食べました~tabemashita* means… => ate || will eat || don't eat
t “I speak” (polite verb): => 話します~hanashimasu` },
    { id: 'questions', title: '何？~Nani?', en: 'Asking questions and liking things',
      w: `だれ~dare|who|pron
どこ~doko|where|pron
いつ~itsu|when|adv
どうして~dōshite|why|adv
好き~suki|liked (I like)|adj
わかります~wakarimasu|to understand|v
音楽~ongaku|music|noun
名前~namae|name|noun
もう 一度~mō ichido|once more|adv
ゆっくり~yukkuri|slowly|adv
とても~totemo|very|adv
でも~demo|but|conj`,
      t: [{ h: 'Question words stay in place', p: 'Put the question word where the answer goes, and end with *か~ka*.', ex: `お名前 は 何 です か。~Onamae wa nan desu ka. = What's your name?
だれ です か。~Dare desu ka. = Who is it?
トイレ は どこ です か。~Toire wa doko desu ka. = Where is the toilet?
いつ 行きます か。~Itsu ikimasu ka. = When are you going?` },
      { h: 'I like: が 好き です', p: '“Like” is an adjective in Japanese: “music is liked”. The thing takes *が~ga*.', ex: `音楽 が 好き です。~Ongaku ga suki desu. = I like music.
猫 が 好き です か。~Neko ga suki desu ka. = Do you like cats?
コーヒー が 好き じゃ ない です。~Kōhī ga suki ja nai desu. = I don't like coffee.` },
      { h: 'Survival phrases', ex: `わかりません。~Wakarimasen. = I don't understand.
もう 一度 お願い します。~Mō ichido onegai shimasu. = Once more, please.
ゆっくり お願い します。~Yukkuri onegai shimasu. = Slowly, please.
英語 で 何 です か。~Eigo de nan desu ka. = What is it in English?` }],
      q: `? “Where is the toilet?” => トイレ は どこ です か。~Toire wa doko desu ka. || トイレ は いつ です か。~Toire wa itsu desu ka. || どこ トイレ が 好き。~Doko toire ga suki.
? “I like music.” => 音楽 が 好き です。~Ongaku ga suki desu. || 音楽 を 食べます。~Ongaku o tabemasu. || 好き は 音楽 か。~Suki wa ongaku ka.
? “I don't understand.” => わかりません。~Wakarimasen. || わかりました。~Wakarimashita. || わかります か。~Wakarimasu ka.` },
    { id: 'food', title: 'いただきます！~Itadakimasu!', en: 'Food and ordering',
      w: `ご飯~gohan|rice; meal|noun
肉~niku|meat|noun
魚~sakana|fish|noun
野菜~yasai|vegetables|noun
ラーメン~rāmen|ramen|noun
お茶~ocha|green tea|noun
ビール~bīru|beer|noun
メニュー~menyū|menu|noun
おいしい~oishii|delicious|adj
ください~kudasai|please give me
お会計~okaikei|the bill|noun
いただきます~itadakimasu|(said before eating)`,
      t: [{ h: 'Ordering', p: 'Name the thing + *を ください~o kudasai*. Pointing at the menu and saying *これ~kore* works too.', ex: `ラーメン を ください。~Rāmen o kudasai. = Ramen, please.
これ を ください。~Kore o kudasai. = This one, please.
お茶 を 二つ ください。~Ocha o futatsu kudasai. = Two green teas, please.
お会計 を お願い します。~Okaikei o onegai shimasu. = The bill, please.` },
      { h: 'Likes and limits', ex: `魚 が 好き です。~Sakana ga suki desu. = I like fish.
肉 を 食べません。~Niku o tabemasen. = I don't eat meat.
おすすめ は 何 です か。~Osusume wa nan desu ka. = What do you recommend?
英語 の メニュー は あります か。~Eigo no menyū wa arimasu ka. = Do you have an English menu?` },
      { h: 'Table manners', ex: `いただきます。~Itadakimasu. = (said before eating: “I humbly receive”)
おいしい です！~Oishii desu! = It's delicious!
ごちそうさま でした。~Gochisōsama deshita. = Thank you for the meal. (after eating)
かんぱい！~Kanpai! = Cheers!`, tip: 'There is no tipping in Japan. Say *ごちそうさまでした* to the staff as you leave.' }],
      q: `? “This one, please.” => これ を ください。~Kore o kudasai. || これ は 何 です か。~Kore wa nan desu ka. || ください は これ。~Kudasai wa kore.
? Before you start eating: => いただきます。~Itadakimasu. || ごちそうさま でした。~Gochisōsama deshita. || お会計。~Okaikei.
? “It's delicious!” => おいしい です！~Oishii desu! || お茶 です！~Ocha desu! || 魚 です！~Sakana desu!` },
    { id: 'go', title: 'どこ です か~Doko desu ka', en: 'Going places and asking the way',
      w: `行きます~ikimasu|to go|v
来ます~kimasu|to come|v
帰ります~kaerimasu|to go home|v
駅~eki|station|noun
電車~densha|train|noun
バス~basu|bus|noun
空港~kūkō|airport|noun
店~mise|shop, restaurant|noun
右~migi|right|noun
左~hidari|left|noun
まっすぐ~massugu|straight ahead|adv
近い~chikai|near|adj
遠い~tōi|far|adj`,
      t: [{ h: 'Going to: に', p: 'Destination + *に~ni* + verb of movement. How you travel takes *で~de*.', ex: `東京 に 行きます。~Tōkyō ni ikimasu. = I'm going to Tokyo.
電車 で 行きます。~Densha de ikimasu. = I'm going by train.
家 に 帰ります。~Ie ni kaerimasu. = I'm going home.
日本 に 来ました。~Nihon ni kimashita. = I came to Japan.` },
      { h: 'There is: あります, います', p: '*あります~arimasu* for things, *います~imasu* for people and animals.', ex: `駅 が あります。~Eki ga arimasu. = There's a station.
猫 が います。~Neko ga imasu. = There's a cat.
時間 が ありません。~Jikan ga arimasen. = I have no time.` },
      { h: 'Finding your way', ex: `すみません、駅 は どこ です か。~Sumimasen, eki wa doko desu ka. = Excuse me, where is the station?
まっすぐ 行って ください。~Massugu itte kudasai. = Go straight, please.
右 に 曲がって ください。~Migi ni magatte kudasai. = Turn right, please.
近い です か。~Chikai desu ka. = Is it near?
左 に あります。~Hidari ni arimasu. = It's on the left.` }],
      q: `? “I'm going to Tokyo.” => 東京 に 行きます。~Tōkyō ni ikimasu. || 東京 を 食べます。~Tōkyō o tabemasu. || 行きます 東京 に。~Ikimasu Tōkyō ni.
? There's a cat: => 猫 が います。~Neko ga imasu. || 猫 が あります。~Neko ga arimasu. || 猫 が 行きます です。~Neko ga ikimasu desu. ## People and animals take います.
e *電車 で~densha de* means… => by train || to the train || the train's` },
    { id: 'time', title: '今 何 時？~Ima nan ji?', en: 'Time, days and making plans',
      w: `今日~kyō|today|adv
明日~ashita|tomorrow|adv
昨日~kinō|yesterday|adv
今~ima|now|adv
時~ji|o'clock|noun
半~han|half past|noun
朝~asa|morning|noun
夜~yoru|night, evening|noun
月曜日~getsuyōbi|Monday|noun
金曜日~kin'yōbi|Friday|noun
土曜日~doyōbi|Saturday|noun
日曜日~nichiyōbi|Sunday|noun
一緒 に~issho ni|together|adv`,
      t: [{ h: 'What time is it?', ex: `今、何 時 です か。~Ima, nan ji desu ka. = What time is it now?
三 時 です。~San ji desu. = It's three o'clock.
八 時 半 です。~Hachi ji han desu. = It's half past eight.
朝 七 時 に 起きます。~Asa shichi ji ni okimasu. = I get up at seven in the morning.`, tip: 'Irregular hours: 4 is *よじ~yoji*, 7 *しちじ~shichiji*, 9 *くじ~kuji*.' },
      { h: 'The days are elements', p: 'Each day is named after something in nature, then *曜日~yōbi*.', tb: `*day|English|first kanji
月曜日~getsuyōbi|Monday|moon
火曜日~kayōbi|Tuesday|fire
水曜日~suiyōbi|Wednesday|water
木曜日~mokuyōbi|Thursday|tree
金曜日~kin'yōbi|Friday|gold
土曜日~doyōbi|Saturday|earth
日曜日~nichiyōbi|Sunday|sun` },
      { h: 'Shall we? Let\'s!', p: '*-ませんか~-masen ka* invites, *-ましょう~-mashō* means let\'s.', ex: `一緒 に 食べません か。~Issho ni tabemasen ka. = Shall we eat together?
いい です ね。行きましょう！~Ii desu ne. Ikimashō! = Sounds good. Let's go!
土曜日 は どう です か。~Doyōbi wa dō desu ka. = How about Saturday?
すみません、明日 は ちょっと…~Sumimasen, ashita wa chotto… = Sorry, tomorrow is a bit… (a polite no)` }],
      q: `? “It's half past eight.” => 八 時 半 です。~Hachi ji han desu. || 半 八 時 です。~Han hachi ji desu. || 八 半 です 時。~Hachi han desu ji.
e *水曜日~suiyōbi* is… => Wednesday || Monday || Sunday
e *食べましょう~tabemashō* means… => let's eat || I ate || don't eat
? “How about Saturday?” => 土曜日 は どう です か。~Doyōbi wa dō desu ka. || 土曜日 は どこ です か。~Doyōbi wa doko desu ka. || 日曜日 です。~Nichiyōbi desu.` },
    { id: 'describe', title: '大きい~Ōkii', en: 'Describing things',
      w: `大きい~ōkii|big|adj
小さい~chiisai|small|adj
新しい~atarashii|new|adj
高い~takai|expensive; tall|adj
安い~yasui|cheap|adj
暑い~atsui|hot (weather)|adj
寒い~samui|cold (weather)|adj
きれい~kirei|beautiful; clean|adj
静か~shizuka|quiet|adj
有名~yūmei|famous|adj
町~machi|town|noun
天気~tenki|weather|noun`,
      t: [{ h: 'い-adjectives', p: 'They end in *い~i*, go before the noun, and **change** themselves for “not” and “was”.', tb: `*form|meaning
高い です~takai desu|is expensive
高くない です~takakunai desu|isn't expensive
高かった です~takakatta desu|was expensive`, ex: `大きい 犬 です。~Ōkii inu desu. = It's a big dog.
今日 は 寒い です。~Kyō wa samui desu. = It's cold today.
おいしかった です！~Oishikatta desu! = It was delicious!` },
      { h: 'な-adjectives', p: 'The others need *な~na* before a noun, and work like nouns otherwise.', ex: `静か な 町 です。~Shizuka na machi desu. = It's a quiet town.
この 店 は 有名 です。~Kono mise wa yūmei desu. = This shop is famous.
きれい じゃ ない です。~Kirei ja nai desu. = It isn't clean.`, tip: '*きれい~kirei* ends in い but is a な-adjective: *きれいな花* (a beautiful flower).' },
      { h: 'This one, that one', p: '*この~kono* (this), *その~sono* (that near you), *あの~ano* (that over there) always come before a noun.', ex: `この かばん は いくら です か。~Kono kaban wa ikura desu ka. = How much is this bag?
ちょっと 高い です ね。~Chotto takai desu ne. = It's a bit expensive, isn't it?
いい 天気 です ね。~Ii tenki desu ne. = Nice weather, isn't it?` }],
      q: `? “It isn't expensive.” => 高くない です。~Takakunai desu. || 高い じゃ です。~Takai ja desu. || 高かった です。~Takakatta desu.
? “a quiet town” => 静か な 町~shizuka na machi || 静か い 町~shizuka i machi || 町 な 静か~machi na shizuka
e *寒かった です~samukatta desu* means… => it was cold || it isn't cold || it will be cold` },
    { id: 'family', title: '家族~Kazoku', en: 'Family, having and wanting',
      w: `家族~kazoku|family|noun
母~haha|my mother|noun
父~chichi|my father|noun
兄~ani|my older brother|noun
姉~ane|my older sister|noun
弟~otōto|younger brother|noun
妹~imōto|younger sister|noun
子供~kodomo|child|noun
友達~tomodachi|friend|noun
います~imasu|to be, to have (people, animals)|v
仕事~shigoto|work, job|noun
たい~tai|(want to do)|adj`,
      t: [{ h: 'My family, your family', p: 'You use plain words for your own family and respectful ones for other people\'s.', tb: `|*mine|*someone else's
mother|母~haha|お母さん~okāsan
father|父~chichi|お父さん~otōsan
older brother|兄~ani|お兄さん~onīsan
older sister|姉~ane|お姉さん~onēsan` },
      { h: 'Having people: います', p: '“I have a brother” is “a brother exists”. Possession uses *の~no*.', ex: `兄 が います。~Ani ga imasu. = I have an older brother.
子供 が 二人 います。~Kodomo ga futari imasu. = I have two children.
これ は 母 の 本 です。~Kore wa haha no hon desu. = This is my mother's book.
お仕事 は 何 です か。~Oshigoto wa nan desu ka. = What do you do for work?` },
      { h: 'Wanting to: -たい', p: 'Replace *-ます~-masu* with *-たい です~-tai desu*.', ex: `日本 に 行きたい です。~Nihon ni ikitai desu. = I want to go to Japan.
水 を 飲みたい です。~Mizu o nomitai desu. = I want to drink water.
友達 と 話したい です。~Tomodachi to hanashitai desu. = I want to talk with my friend.` }],
      q: `? Your own mother: => 母~haha || お母さん~okāsan || 姉~ane
? “I have an older brother.” => 兄 が います。~Ani ga imasu. || 兄 を 食べます。~Ani o tabemasu. || 兄 が あります。~Ani ga arimasu.
? “I want to go to Japan.” => 日本 に 行きたい です。~Nihon ni ikitai desu. || 日本 に 行きました。~Nihon ni ikimashita. || 日本 は 好き 行き。~Nihon wa suki iki.` },
  ],
  scenes: [
    { id: 'ramen', title: "ラーメン屋 で~Rāmen'ya de", en: 'At the ramen shop', place: '東京', decor: '🍜 🏮 🍵', after: 'food', cast: { A: ['店員', 'f'], B: ['ルーカス', 'm'] },
      lines: `A いらっしゃいませ！~Irasshaimase! = Welcome!
B こんばんは。一人 です。~Konbanwa. Hitori desu. = Good evening. Just one person.
A はい、どうぞ。~Hai, dōzo. = Yes, this way please.
B すみません、おすすめ は 何 です か。~Sumimasen, osusume wa nan desu ka. = Excuse me, what do you recommend?
A みそ ラーメン です。~Miso rāmen desu. = The miso ramen.
B じゃあ、それ を ください。お茶 も お願い します。~Jā, sore o kudasai. Ocha mo onegai shimasu. = Then I'll have that, please. And green tea too.
A はい、九百 円 です。~Hai, kyūhyaku en desu. = Sure, that's 900 yen.
B いただきます！とても おいしい です！~Itadakimasu! Totemo oishii desu! = Thanks for the food! It's very delicious!`,
      quiz: [['What does Lucas order?', 'Miso ramen', 'Sushi', 'Rice'], ['How much is it?', '900 yen', '1,900 yen', '600 yen']] },
    { id: 'tomodachi', title: '新しい 友達~Atarashii tomodachi', en: 'A new friend', place: '京都', decor: '⛩️ 🌸 🍁', after: 'questions', cast: { A: ['ゆき', 'f'], B: ['エマ', 'f'] },
      lines: `A はじめまして。ゆき です。~Hajimemashite. Yuki desu. = Nice to meet you. I'm Yuki.
B はじめまして。エマ です。よろしく お願い します。~Hajimemashite. Ema desu. Yoroshiku onegai shimasu. = Nice to meet you. I'm Emma. Pleased to meet you.
A エマ さん は アメリカ人 です か。~Ema san wa Amerikajin desu ka. = Are you American, Emma?
B いいえ、カナダ人 です。~Iie, Kanadajin desu. = No, I'm Canadian.
A 学生 です か。~Gakusei desu ka. = Are you a student?
B はい、日本語 を 勉強 します。~Hai, Nihongo o benkyō shimasu. = Yes, I study Japanese.
A 日本 の 音楽 が 好き です か。~Nihon no ongaku ga suki desu ka. = Do you like Japanese music?
B はい、とても 好き です！~Hai, totemo suki desu! = Yes, I like it a lot!`,
      quiz: [['Where is Emma from?', 'Canada', 'The United States', 'Japan'], ['What does Emma like?', 'Japanese music', 'Sushi', 'Cats']] },
  ],
  expressions: ['ちり も 積もれば 山 と なる。~Chiri mo tsumoreba yama to naru. = Even dust, piled up, becomes a mountain. = Little by little adds up.', '七 転び 八 起き。~Nana korobi ya oki. = Fall seven times, get up eight.', '石 の 上 に も 三 年。~Ishi no ue ni mo san nen. = Three years even on a stone. = Patience pays off.'],
  channels: ['Comprehensible Japanese|A1–B2|Stories told with drawings, sorted from complete beginner up.', 'Japanese Ammo with Misa|A1–B1|Careful grammar and natural phrases.', 'Easy Japanese|A2–B2|Street interviews with subtitles.'],
};
