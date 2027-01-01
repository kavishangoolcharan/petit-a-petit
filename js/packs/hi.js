// Hindi, with a transliteration after ~. Format: see build.js.
export default {
  praise: ['बहुत अच्छे!~Bahut acche!', 'शाबाश!~Śābāś!', 'बिल्कुल सही!~Bilkul sahī!', 'वाह!~Vāh!'], greet: ['नमस्ते!~Namaste!', 'नमस्ते!~Namaste!'],
  unlock: { gender: 'nouns' },
  genderRules: [['ा', 'm', 'लड़का'], ['ी', 'f', 'लड़की'], ['त', 'f', 'रात'], ['न', 'm', 'दिन'], ['र', 'm', 'घर']],
  extra: { में: 'in', पर: 'on, at', से: 'from, by, with', को: 'to (marks the person or object)', का: 'of, ’s (masculine)', की: 'of, ’s (feminine)', के: 'of, ’s (plural)', और: 'and', है: 'is', हैं: 'are', हूँ: 'am', हो: 'are (with तुम)', था: 'was (masculine)', थी: 'was (feminine)', तो: 'so, then', भी: 'also', ही: 'only, just', जी: '(adds respect)', ने: '(marks the doer in the past)', रहा: '-ing (masculine)', रही: '-ing (feminine)' },
  lessons: [
    { id: 'hello', title: 'नमस्ते!~Namaste!', en: 'Greetings and politeness',
      w: `नमस्ते~namaste|hello; goodbye
धन्यवाद~dhanyavād|thank you
शुक्रिया~śukriyā|thanks
माफ़ कीजिए~māf kījie|excuse me, sorry
कृपया~kripayā|please (formal)
जी हाँ~jī hā̃|yes (polite)
जी नहीं~jī nahī̃|no (polite)
ठीक है~ṭhīk hai|okay, all right
फिर मिलेंगे~phir milẽge|see you again
नाम~nām|name|m
अच्छा~acchā|good; I see|adj
आप~āp|you (polite)|pron`,
      t: [{ h: 'Namaste', p: 'Read the grey line until you know the script. Put your palms together and say it at any time of day, for hello and goodbye.', ex: `नमस्ते!~Namaste! = Hello! / Goodbye!
आप कैसे हैं?~Āp kaise haĩ? = How are you? (to a man)
आप कैसी हैं?~Āp kaisī haĩ? = How are you? (to a woman)
मैं ठीक हूँ, धन्यवाद।~Maĩ ṭhīk hū̃, dhanyavād. = I'm fine, thank you.`, tip: 'A wavy line (ã, ẽ, ĩ) means the vowel goes through your nose, as in French *bon*.' },
      { h: 'The little word जी', p: '*जी~jī* adds respect. Put it after a name, or before yes and no.', ex: `जी हाँ।~Jī hā̃. = Yes.
जी नहीं।~Jī nahī̃. = No.
शुक्रिया, शर्मा जी।~Śukriyā, Śarmā jī. = Thanks, Mr. Sharma.
माफ़ कीजिए।~Māf kījie. = Excuse me.` },
      { h: 'Introducing yourself', ex: `आपका नाम क्या है?~Āpkā nām kyā hai? = What's your name?
मेरा नाम आना है।~Merā nām Ānā hai. = My name is Anna.
आपसे मिलकर ख़ुशी हुई।~Āpse milkar khuśī huī. = Nice to meet you.
फिर मिलेंगे!~Phir milẽge! = See you again!` }],
      q: `? Greet someone in the evening: => नमस्ते!~Namaste! || फिर मिलेंगे!~Phir milẽge! || जी नहीं!~Jī nahī̃!
? A polite “yes”: => जी हाँ।~Jī hā̃. || जी नहीं।~Jī nahī̃. || ठीक हूँ।~Ṭhīk hū̃.
? “What's your name?” => आपका नाम क्या है?~Āpkā nām kyā hai? || आप कैसे हैं?~Āp kaise haĩ? || मेरा नाम है?~Merā nām hai?` },
    { id: 'script1', title: 'अ आ इ~a ā i', en: 'Devanagari, part 1: letters hang from a line',
      w: `घर~ghar|house, home|m
जल~jal|water (formal)|m
कमल~kamal|lotus|m
नमक~namak|salt|m
सड़क~saṛak|road|f
आम~ām|mango|m
काम~kām|work|m
बाज़ार~bāzār|market|m
किताब~kitāb|book|f
दिन~din|day|m
पानी~pānī|water|m
चाय~cāy|tea|f`,
      t: [{ h: 'Every consonant comes with an “a”', p: 'Hindi is written exactly as it sounds. Each consonant already contains a short **a** (as in “about”), which disappears at the end of a word.', tb: `*letters|made of
घर~ghar|घ gha + र ra
जल~jal|ज ja + ल la
नमक~namak|न na + म ma + क ka`, tip: 'The line along the top holds the letters of a word together. The letters hang from it like washing on a line.' },
      { h: 'Consonants to start with', tb: `*letter|*letter|*letter|*letter
क~ka|ग~ga|च~ca|ज~ja
त~ta|द~da|न~na|प~pa
ब~ba|म~ma|र~ra|ल~la
व~va|स~sa|ह~ha|य~ya`, p: 'In this spelling, *c* is always “ch” as in “church”: *चाय~cāy*.' },
      { h: 'Vowels are signs around the consonant', p: 'To change the built-in “a”, add a sign. The sign for short **i** is written **before** the consonant but said after it.', tb: `sign|*with क|sound
ा|का~kā|a, as in “father”
ि|कि~ki|i, as in “bit”
ी|की~kī|ee
ु|कु~ku|u, as in “put”
ू|कू~kū|oo
े|के~ke|ay
ो|को~ko|o, as in “go”` }],
      q: `? Which word is “ghar” (house)? => घर~ghar || काम~kām || जल~jal
? Which one says “kī”? => की~kī || कि~ki || का~kā
e In *दिन~din*, the sign ि is written… => before the consonant || after the consonant || above the line
t “water” (the everyday word): => पानी~pānī` },
    { id: 'script2', title: 'ट ठ ड ढ~ṭa ṭha ḍa ḍha', en: 'Devanagari, part 2: breath and curled tongue',
      w: `खाना~khānā|food; to eat|m
फल~phal|fruit|m
फूल~phūl|flower|m
भाई~bhāī|brother|m
दूध~dūdh|milk|m
रोटी~roṭī|flatbread|f
ठंडा~ṭhaṇḍā|cold|adj
बड़ा~baṛā|big|adj
छोटा~choṭā|small|adj
शहर~śahar|city|m
हिन्दी~hindī|Hindi|f
दोस्त~dost|friend|m`,
      t: [{ h: 'With a puff of air', p: 'Hindi pairs plain consonants with **breathy** ones. Hold your hand to your mouth: you should feel the air on the second.', tb: `*plain|*with breath|*example
क~ka|ख~kha|खाना~khānā
ग~ga|घ~gha|घर~ghar
च~ca|छ~cha|छोटा~choṭā
द~da|ध~dha|दूध~dūdh
प~pa|फ~pha|फल~phal
ब~ba|भ~bha|भाई~bhāī` },
      { h: 'Teeth or roof of the mouth', p: 'त and द touch the **teeth**. ट and ड, with a dot below in Latin letters, curl the tongue **back**. English t and d sound like these to Indian ears.', tb: `*on the teeth|*tongue curled back|*example
त~ta|ट~ṭa|रोटी~roṭī
थ~tha|ठ~ṭha|ठंडा~ṭhaṇḍā
द~da|ड~ḍa|डाक~ḍāk
र~ra|ड़~ṛa|बड़ा~baṛā` },
      { h: 'Joined letters and dots', p: 'When two consonants meet with no vowel between, the first loses part of its shape: न + द = **न्द**. A dot above (ं) is a nasal sound.', ex: `हिन्दी~hindī = Hindi
दोस्त~dost = friend
नमस्ते~namaste = hello
हाँ~hā̃ = yes`, tip: 'श and ष are both “sh”. ज्ञ is said “gya”: *ज्ञान~gyān* (knowledge).' }],
      q: `? Which word is “phal” (fruit)? => फल~phal || फूल~phūl || घर~ghar
e *ख* is *क* with… => a puff of air || a curled tongue || a longer vowel
e For *ट~ṭa*, your tongue… => curls back || touches the teeth || stays flat` },
    { id: 'be', title: 'मैं हूँ~Maĩ hū̃', en: 'To be: हूँ, है, हैं',
      w: `मैं~maĩ|I|pron
तुम~tum|you (friends)|pron
वह~vah|he, she, that|pron
यह~yah|this, he, she (nearby)|pron
हम~ham|we|pron
वे~ve|they; he, she (respectful)|pron
छात्र~chātra|student|m
डॉक्टर~ḍŏkṭar|doctor|m
अध्यापक~adhyāpak|teacher|m
कनाडा~Kanāḍā|Canada|m
ख़ुश~khuś|happy|adj
यहाँ~yahā̃|here|adv`,
      t: [{ h: 'The verb comes last', p: 'Hindi order is subject + object + verb. “To be” closes the sentence.', tb: `|*
I am|मैं हूँ~maĩ hū̃
you are (friend)|तुम हो~tum ho
he, she, it is|वह है~vah hai
we are|हम हैं~ham haĩ
you are (polite)|आप हैं~āp haĩ
they are|वे हैं~ve haĩ`, tip: '*वह~vah* is usually said “vo”, and *यह~yah* “ye”.' },
      { h: 'In sentences', ex: `मैं डॉक्टर हूँ।~Maĩ ḍŏkṭar hū̃. = I'm a doctor.
मैं कनाडा से हूँ।~Maĩ Kanāḍā se hū̃. = I'm from Canada.
वह ख़ुश है।~Vah khuś hai. = He is happy. / She is happy.
हम यहाँ हैं।~Ham yahā̃ haĩ. = We're here.`, tip: 'No words for “a” or “the”. The full stop is a vertical line: **।**' },
      { h: 'Questions and “not”', p: 'Start a yes/no question with *क्या~kyā*. Put *नहीं~nahī̃* just before the verb.', ex: `क्या आप छात्र हैं?~Kyā āp chātra haĩ? = Are you a student?
मैं छात्र नहीं हूँ।~Maĩ chātra nahī̃ hū̃. = I'm not a student.
यह क्या है?~Yah kyā hai? = What is this?
यह चाय है।~Yah cāy hai. = This is tea.` }],
      q: `? “I'm a doctor.” => मैं डॉक्टर हूँ।~Maĩ ḍŏkṭar hū̃. || मैं हूँ डॉक्टर है।~Maĩ hū̃ ḍŏkṭar hai. || मैं डॉक्टर हैं।~Maĩ ḍŏkṭar haĩ.
? हम यहाँ ___ । => हैं~haĩ || हूँ~hū̃ || हो~ho
? “I'm not a student.” => मैं छात्र नहीं हूँ।~Maĩ chātra nahī̃ hū̃. || मैं नहीं छात्र।~Maĩ nahī̃ chātra. || नहीं मैं छात्र हूँ है।~Nahī̃ maĩ chātra hū̃ hai.` },
    { id: 'nouns', title: 'लड़का, लड़की~Laṛkā, laṛkī', en: 'Gender, plurals and adjectives',
      w: `लड़का~laṛkā|boy|m
लड़की~laṛkī|girl|f
आदमी~ādmī|man|m
औरत~aurat|woman|f
कमरा~kamrā|room|m
मेज़~mez|table|f
गाड़ी~gāṛī|car, vehicle|f
कुत्ता~kuttā|dog|m
बिल्ली~billī|cat|f
नया~nayā|new|adj
मेरा~merā|my|pron
आपका~āpkā|your (polite)|pron`,
      t: [{ h: 'Two genders', p: 'Nouns in **-ā** are usually masculine, nouns in **-ī** feminine. Others you learn one by one.', tb: `masculine|*|feminine|*
boy|लड़का~laṛkā|girl|लड़की~laṛkī
room|कमरा~kamrā|car|गाड़ी~gāṛī
house|घर~ghar|book|किताब~kitāb`, tip: 'Famous exceptions: *पानी~pānī* (water) and *आदमी~ādmī* (man) are masculine.' },
      { h: 'Plurals', p: '**-ā → -e**, **-ī → -iyā̃**. Other masculine nouns don\'t change; other feminine nouns add **-ẽ**.', tb: `*one|*several
लड़का~laṛkā|लड़के~laṛke
लड़की~laṛkī|लड़कियाँ~laṛkiyā̃
किताब~kitāb|किताबें~kitābẽ
घर~ghar|घर~ghar` },
      { h: 'Adjectives and “my” agree', p: 'Words ending in **-ā** change: *-ā* masculine, *-e* masculine plural, *-ī* feminine. They come before the noun.', ex: `बड़ा कमरा~baṛā kamrā = a big room
बड़ी गाड़ी~baṛī gāṛī = a big car
मेरा घर छोटा है।~Merā ghar choṭā hai. = My house is small.
मेरी किताब नई है।~Merī kitāb naī hai. = My book is new.` }],
      q: `? ___ गाड़ी (my) => मेरी~merī || मेरा~merā || मेरे~mere ## गाड़ी is feminine.
? Plural of लड़का: => लड़के~laṛke || लड़कियाँ~laṛkiyā̃ || लड़काएँ~laṛkāẽ
? “a big room” => बड़ा कमरा~baṛā kamrā || बड़ी कमरा~baṛī kamrā || कमरा बड़ी~kamrā baṛī` },
    { id: 'numbers', title: 'एक दो तीन~Ek do tīn', en: 'Numbers, prices and age',
      w: `एक~ek|one; a|num
दो~do|two|num
तीन~tīn|three|num
चार~cār|four|num
पाँच~pā̃c|five|num
छह~chah|six|num
सात~sāt|seven|num
आठ~āṭh|eight|num
नौ~nau|nine|num
दस~das|ten|num
बीस~bīs|twenty|num
सौ~sau|hundred|num
कितना~kitnā|how much|pron`,
      t: [{ h: '0 to 10, with their digits', p: 'You will mostly see 1, 2, 3, but Hindi digits still appear on signs and money.', tb: `|digit|*|||digit|*
0|०|शून्य~śūnya||6|६|छह~chah
1|१|एक~ek||7|७|सात~sāt
2|२|दो~do||8|८|आठ~āṭh
3|३|तीन~tīn||9|९|नौ~nau
4|४|चार~cār||10|१०|दस~das
5|५|पाँच~pā̃c||100|१००|सौ~sau` },
      { h: 'The tens', p: 'Every number up to 99 has its own form in Hindi, so learn the tens first. They cover most prices.', tb: `|*|||*
11|ग्यारह~gyārah||40|चालीस~cālīs
12|बारह~bārah||50|पचास~pacās
15|पंद्रह~pandrah||60|साठ~sāṭh
20|बीस~bīs||70|सत्तर~sattar
25|पच्चीस~paccīs||80|अस्सी~assī
30|तीस~tīs||90|नब्बे~nabbe` },
      { h: 'Prices and age', ex: `यह कितने का है?~Yah kitne kā hai? = How much is this?
पचास रुपये।~Pacās rupaye. = Fifty rupees.
आपकी उम्र क्या है?~Āpkī umr kyā hai? = How old are you?
मैं तीस साल का हूँ।~Maĩ tīs sāl kā hū̃. = I'm thirty. (said by a man)
मैं तीस साल की हूँ।~Maĩ tīs sāl kī hū̃. = I'm thirty. (said by a woman)`, tip: 'Big numbers group differently: *लाख~lākh* is 100,000 and *करोड़~karoṛ* is 10 million.' }],
      q: `e *पचास~pacās* = => 50 || 25 || 5
? “How much is this?” => यह कितने का है?~Yah kitne kā hai? || यह क्या है?~Yah kyā hai? || आपकी उम्र क्या है?~Āpkī umr kyā hai?
e *४* is… => 4 || 8 || 5
t 5 in Hindi: => पाँच~pā̃c` },
    { id: 'have', title: 'मेरा परिवार~Merā parivār', en: 'Family and having things',
      w: `परिवार~parivār|family|m
माँ~mā̃|mother|f
पिता~pitā|father|m
बहन~bahan|sister|f
बेटा~beṭā|son|m
बेटी~beṭī|daughter|f
पति~pati|husband|m
पत्नी~patnī|wife|f
बच्चा~baccā|child|m
के पास~ke pās|near; (shows what you have)|prep
भूख~bhūkh|hunger|f
प्यास~pyās|thirst|f`,
      t: [{ h: 'Having family', p: 'Hindi has no verb “to have”. For relatives, say “my brother is”: *मेरा~merā* + noun + *है~hai*.', ex: `मेरा एक भाई है।~Merā ek bhāī hai. = I have a brother.
मेरी दो बहनें हैं।~Merī do bahnẽ haĩ. = I have two sisters.
क्या आपके बच्चे हैं?~Kyā āpke bacce haĩ? = Do you have children?
मेरी माँ डॉक्टर हैं।~Merī mā̃ ḍŏkṭar haĩ. = My mother is a doctor.`, tip: 'Parents and elders take the plural *हैं~haĩ*, out of respect.' },
      { h: 'Having things: के पास', p: 'For objects, say “near me is”: *मेरे पास~mere pās*.', tb: `*phrase|meaning
मेरे पास~mere pās|I have
आपके पास~āpke pās|you have
उसके पास~uske pās|he has, she has
हमारे पास~hamāre pās|we have`, ex: `मेरे पास गाड़ी है।~Mere pās gāṛī hai. = I have a car.
मेरे पास समय नहीं है।~Mere pās samay nahī̃ hai. = I don't have time.` },
      { h: 'Feelings come to you: मुझे', p: 'Hunger, thirst and cold “strike to me”: *मुझे~mujhe* … *लगी है~lagī hai*.', ex: `मुझे भूख लगी है।~Mujhe bhūkh lagī hai. = I'm hungry.
मुझे प्यास लगी है।~Mujhe pyās lagī hai. = I'm thirsty.
राम की बहन यहाँ है।~Rām kī bahan yahā̃ hai. = Ram's sister is here.` }],
      q: `? “I have a car.” => मेरे पास गाड़ी है।~Mere pās gāṛī hai. || मैं गाड़ी हूँ।~Maĩ gāṛī hū̃. || मेरा गाड़ी पास।~Merā gāṛī pās.
? “I'm hungry.” => मुझे भूख लगी है।~Mujhe bhūkh lagī hai. || मैं भूख हूँ।~Maĩ bhūkh hū̃. || मुझे प्यास लगी है।~Mujhe pyās lagī hai.
? “I have a brother.” => मेरा एक भाई है।~Merā ek bhāī hai. || मैं एक भाई है।~Maĩ ek bhāī hai. || भाई मैं एक हूँ।~Bhāī maĩ ek hū̃.` },
    { id: 'verbs', title: 'मैं हिन्दी सीखता हूँ~Maĩ hindī sīkhtā hū̃', en: 'The present tense',
      w: `करना~karnā|to do|v
बोलना~bolnā|to speak|v
सीखना~sīkhnā|to learn|v
रहना~rahnā|to live, to stay|v
पीना~pīnā|to drink|v
पढ़ना~paṛhnā|to read, to study|v
समझना~samajhnā|to understand|v
जाना~jānā|to go|v
अंग्रेज़ी~angrezī|English (language)|f
थोड़ी~thoṛī|a little|adv
रोज़~roz|every day|adv
हमेशा~hameśā|always|adv`,
      t: [{ h: 'Stem + tā / tī / te + hū̃', p: 'Drop *-ना~-nā*. Add **-tā** (man), **-tī** (woman) or **-te** (plural, polite), then “to be”.', tb: `|*a man says|*a woman says
I speak|मैं बोलता हूँ~maĩ boltā hū̃|मैं बोलती हूँ~maĩ boltī hū̃
he / she speaks|वह बोलता है~vah boltā hai|वह बोलती है~vah boltī hai
we speak|हम बोलते हैं~ham bolte haĩ|हम बोलती हैं~ham boltī haĩ
you speak (polite)|आप बोलते हैं~āp bolte haĩ|आप बोलती हैं~āp boltī haĩ` },
      { h: 'In sentences', ex: `मैं थोड़ी हिन्दी बोलता हूँ।~Maĩ thoṛī hindī boltā hū̃. = I speak a little Hindi. (said by a man)
मैं टोरंटो में रहती हूँ।~Maĩ Ṭoranṭo mẽ rahtī hū̃. = I live in Toronto. (said by a woman)
वह रोज़ चाय पीता है।~Vah roz cāy pītā hai. = He drinks tea every day.
क्या आप अंग्रेज़ी बोलते हैं?~Kyā āp angrezī bolte haĩ? = Do you speak English?`, tip: 'Words like “in”, “on” and “from” come **after** the noun: *टोरंटो में~Ṭoranṭo mẽ*.' },
      { h: 'Right now: रहा है', p: 'For something happening now: stem + *रहा / रही~rahā / rahī* + “to be”.', ex: `मैं पढ़ रहा हूँ।~Maĩ paṛh rahā hū̃. = I'm reading. (said by a man)
वह खाना खा रही है।~Vah khānā khā rahī hai. = She's eating.
आप क्या कर रहे हैं?~Āp kyā kar rahe haĩ? = What are you doing?` }],
      q: `? A woman says “I speak”: => मैं बोलती हूँ~maĩ boltī hū̃ || मैं बोलता हूँ~maĩ boltā hū̃ || मैं बोलते हैं~maĩ bolte haĩ
? “in Toronto” => टोरंटो में~Ṭoranṭo mẽ || में टोरंटो~mẽ Ṭoranṭo || टोरंटो से~Ṭoranṭo se
e *मैं पढ़ रहा हूँ~maĩ paṛh rahā hū̃* means… => I'm reading (now). || I read every day. || I will read.` },
    { id: 'questions', title: 'सवाल~Savāl', en: 'Questions, “not” and liking things',
      w: `क्या~kyā|what; (starts a question)|pron
कौन~kaun|who|pron
कहाँ~kahā̃|where|adv
कब~kab|when|adv
क्यों~kyõ|why|adv
क्योंकि~kyõki|because|conj
कैसे~kaise|how|adv
नहीं~nahī̃|no, not|adv
कुछ~kuch|some, something|pron
पसंद~pasand|liked (I like)|adj
लेकिन~lekin|but|conj
मालूम~mālūm|known (I know)|adj`,
      t: [{ h: 'Question words go before the verb', ex: `आप कहाँ रहते हैं?~Āp kahā̃ rahte haĩ? = Where do you live?
यह कौन है?~Yah kaun hai? = Who is this?
आप कब जाते हैं?~Āp kab jāte haĩ? = When do you go?
आप हिन्दी क्यों सीखते हैं?~Āp hindī kyõ sīkhte haĩ? = Why are you learning Hindi?
क्योंकि मुझे भारत पसंद है।~Kyõki mujhe bhārat pasand hai. = Because I like India.` },
      { h: 'I like: मुझे … पसंद है', p: 'Literally “to me it is pleasing”.', ex: `मुझे चाय पसंद है।~Mujhe cāy pasand hai. = I like tea.
मुझे कॉफ़ी पसंद नहीं है।~Mujhe kŏfī pasand nahī̃ hai. = I don't like coffee.
क्या आपको संगीत पसंद है?~Kyā āpko sangīt pasand hai? = Do you like music?` },
      { h: 'Survival phrases', ex: `मुझे मालूम नहीं।~Mujhe mālūm nahī̃. = I don't know.
मैं नहीं समझा।~Maĩ nahī̃ samjhā. = I didn't understand. (said by a man)
फिर से बोलिए।~Phir se bolie. = Please say it again.
धीरे बोलिए।~Dhīre bolie. = Please speak slowly.
इसको हिन्दी में क्या कहते हैं?~Isko hindī mẽ kyā kahte haĩ? = What is this called in Hindi?` }],
      q: `? “I like tea.” => मुझे चाय पसंद है।~Mujhe cāy pasand hai. || मैं चाय पसंद हूँ।~Maĩ cāy pasand hū̃. || चाय मुझे कहाँ है।~Cāy mujhe kahā̃ hai.
e *कब~kab* means… => when || where || who
? “Please speak slowly.” => धीरे बोलिए।~Dhīre bolie. || फिर से बोलिए।~Phir se bolie. || मत बोलिए।~Mat bolie.` },
    { id: 'food', title: 'खाना~Khānā', en: 'Food and ordering',
      w: `चाहिए~cāhie|want, need
चावल~cāval|rice|m
दाल~dāl|lentils|f
सब्ज़ी~sabzī|vegetables|f
मांस~mā̃s|meat|m
मछली~machlī|fish|f
चीनी~cīnī|sugar; Chinese|f
मिर्च~mirc|chili pepper|f
बिल~bil|bill, check|m
बिना~binā|without|prep
स्वादिष्ट~svādiṣṭ|delicious|adj
गरम~garam|hot|adj`,
      t: [{ h: 'Ordering: मुझे … चाहिए', p: 'The thing you want + *चाहिए~cāhie*. To be extra polite, use *दीजिए~dījie* (please give).', ex: `मुझे एक चाय चाहिए।~Mujhe ek cāy cāhie. = I'd like a tea.
दाल और चावल दीजिए।~Dāl aur cāval dījie. = Lentils and rice, please.
पानी दीजिए।~Pānī dījie. = Water, please.
बिल लाइए।~Bil lāie. = Please bring the bill.` },
      { h: 'Likes and limits', ex: `मैं मांस नहीं खाता।~Maĩ mā̃s nahī̃ khātā. = I don't eat meat. (said by a man)
मिर्च कम डालिए।~Mirc kam ḍālie. = Less chili, please.
बिना चीनी की चाय।~Binā cīnī kī cāy. = Tea without sugar.
क्या यह तीखा है?~Kyā yah tīkhā hai? = Is this spicy?`, tip: 'Look for the green dot on food packets and menus: it means vegetarian (*शाकाहारी~śākāhārī*).' },
      { h: 'At the table', ex: `खाना बहुत स्वादिष्ट है!~Khānā bahut svādiṣṭ hai! = The food is very delicious!
और रोटी चाहिए?~Aur roṭī cāhie? = More flatbread?
बस, धन्यवाद।~Bas, dhanyavād. = That's enough, thank you.` }],
      q: `? “I'd like a tea.” => मुझे एक चाय चाहिए।~Mujhe ek cāy cāhie. || मैं एक चाय हूँ।~Maĩ ek cāy hū̃. || एक चाय कहाँ है?~Ek cāy kahā̃ hai?
? “That's enough, thank you.” => बस, धन्यवाद।~Bas, dhanyavād. || और दीजिए।~Aur dījie. || बिल क्या है?~Bil kyā hai?
e *बिना चीनी~binā cīnī* means… => without sugar || with sugar || Chinese tea` },
    { id: 'go', title: 'कहाँ है?~Kahā̃ hai?', en: 'Going places and asking the way',
      w: `स्टेशन~sṭeśan|station|m
हवाई अड्डा~havāī aḍḍā|airport|m
रेलगाड़ी~relgāṛī|train|f
बस~bas|bus; enough|f
दुकान~dukān|shop|f
होटल~hoṭal|hotel|m
टिकट~ṭikaṭ|ticket|m
बाएँ~bāẽ|left|adv
दाएँ~dāẽ|right|adv
सीधे~sīdhe|straight ahead|adv
दूर~dūr|far|adj
पास~pās|near|adv`,
      t: [{ h: 'Going somewhere', p: 'The destination needs no “to”. How you travel takes *से~se*.', ex: `मैं बाज़ार जा रहा हूँ।~Maĩ bāzār jā rahā hū̃. = I'm going to the market. (said by a man)
हम बस से जाते हैं।~Ham bas se jāte haĩ. = We go by bus.
वह दिल्ली जा रही है।~Vah Dillī jā rahī hai. = She's going to Delhi.` },
      { h: 'The future: I will', p: 'Stem + **-ū̃gā** (man) or **-ū̃gī** (woman). For “we” and polite “you”: **-ẽge**.', ex: `मैं कल जाऊँगा।~Maĩ kal jāū̃gā. = I'll go tomorrow. (said by a man)
मैं कल जाऊँगी।~Maĩ kal jāū̃gī. = I'll go tomorrow. (said by a woman)
हम कल मिलेंगे।~Ham kal milẽge. = We'll meet tomorrow.` },
      { h: 'Finding your way', ex: `माफ़ कीजिए, स्टेशन कहाँ है?~Māf kījie, sṭeśan kahā̃ hai? = Excuse me, where is the station?
सीधे जाइए।~Sīdhe jāie. = Go straight.
फिर बाएँ।~Phir bāẽ. = Then left.
क्या वह दूर है?~Kyā vah dūr hai? = Is it far?
नहीं, पास में है।~Nahī̃, pās mẽ hai. = No, it's nearby.` }],
      q: `? “Where is the station?” => स्टेशन कहाँ है?~Sṭeśan kahā̃ hai? || स्टेशन कब है?~Sṭeśan kab hai? || स्टेशन कौन है?~Sṭeśan kaun hai?
? “by bus” => बस से~bas se || बस में नहीं~bas mẽ nahī̃ || से बस~se bas
e *दाएँ~dāẽ* means… => right || left || straight ahead` },
    { id: 'time', title: 'आज और कल~Āj aur kal', en: 'Days, time and the past',
      w: `आज~āj|today|adv
कल~kal|tomorrow; yesterday|adv
अभी~abhī|now, right now|adv
सुबह~subah|morning|f
शाम~śām|evening|f
रात~rāt|night|f
हफ़्ता~haftā|week|m
बजे~baje|o'clock|adv
सोमवार~somvār|Monday|m
शुक्रवार~śukravār|Friday|m
शनिवार~śanivār|Saturday|m
रविवार~ravivār|Sunday|m
था~thā|was|v`,
      t: [{ h: 'Days and time', p: '*कल~kal* means both “yesterday” **and** “tomorrow”: the verb tells you which.', ex: `सोमवार, मंगलवार, बुधवार~somvār, mangalvār, budhvār = Monday, Tuesday, Wednesday
गुरुवार, शुक्रवार~guruvār, śukravār = Thursday, Friday
शनिवार, रविवार~śanivār, ravivār = Saturday, Sunday
कितने बजे हैं?~Kitne baje haĩ? = What time is it?
तीन बजे हैं।~Tīn baje haĩ. = It's three o'clock.` },
      { h: 'Was and were', tb: `|*masculine|*feminine
I was, he / she was|था~thā|थी~thī
we, they, you were|थे~the|थीं~thī̃`, ex: `मैं घर पर था।~Maĩ ghar par thā. = I was at home. (said by a man)
वह ख़ुश थी।~Vah khuś thī. = She was happy.
खाना अच्छा था।~Khānā acchā thā. = The food was good.` },
      { h: 'I went, I ate', p: 'Going and coming agree with the **person**. With most other verbs, the doer takes *ने~ne* and the verb agrees with the **thing**.', ex: `मैं बाज़ार गया।~Maĩ bāzār gayā. = I went to the market. (said by a man)
मैं बाज़ार गई।~Maĩ bāzār gaī. = I went to the market. (said by a woman)
मैंने रोटी खाई।~Maĩne roṭī khāī. = I ate flatbread.
आपने कल क्या किया?~Āpne kal kyā kiyā? = What did you do yesterday?
मैंने एक फ़िल्म देखी।~Maĩne ek film dekhī. = I watched a movie.`, tip: '*रोटी~roṭī* is feminine, so it is *खाई~khāī*, whoever did the eating.' }],
      q: `e *कल~kal* can mean… => yesterday or tomorrow || today or now || morning or evening
? A woman says “I went to the market”: => मैं बाज़ार गई।~Maĩ bāzār gaī. || मैं बाज़ार गया।~Maĩ bāzār gayā. || मैं बाज़ार जाऊँगी।~Maĩ bāzār jāū̃gī.
? “She was happy.” => वह ख़ुश थी।~Vah khuś thī. || वह ख़ुश है।~Vah khuś hai. || वह ख़ुश था।~Vah khuś thā.
? “It's three o'clock.” => तीन बजे हैं।~Tīn baje haĩ. || तीन रुपये हैं।~Tīn rupaye haĩ. || तीन दिन हैं।~Tīn din haĩ.` },
  ],
  scenes: [
    { id: 'chai', title: 'चाय की दुकान~Cāy kī dukān', en: 'At the tea stall', place: 'दिल्ली', decor: '🫖 🛺 🌆', after: 'food', cast: { A: ['चायवाला', 'm'], B: ['प्रिया', 'f'] },
      lines: `A नमस्ते जी! क्या चाहिए?~Namaste jī! Kyā cāhie? = Hello! What would you like?
B नमस्ते! एक चाय दीजिए।~Namaste! Ek cāy dījie. = Hello! One tea, please.
A चीनी चाहिए?~Cīnī cāhie? = Do you want sugar?
B थोड़ी चीनी, धन्यवाद।~Thoṛī cīnī, dhanyavād. = A little sugar, thank you.
A और कुछ? समोसा गरम है।~Aur kuch? Samosā garam hai. = Anything else? The samosas are hot.
B ठीक है, दो समोसे दीजिए। कितने हुए?~Ṭhīk hai, do samose dījie. Kitne hue? = Okay, two samosas, please. How much is that?
A पचास रुपये।~Pacās rupaye. = Fifty rupees.
B चाय बहुत अच्छी है!~Cāy bahut acchī hai! = The tea is very good!`,
      quiz: [['What does Priya eat?', 'Two samosas', 'Rice and lentils', 'Nothing'], ['How much does she pay?', '50 rupees', '15 rupees', '500 rupees']] },
    { id: 'train', title: 'रेलगाड़ी में~Relgāṛī mẽ', en: 'On the train', place: 'दिल्ली → आगरा', decor: '🚆 🕌 🌾', after: 'questions', cast: { A: ['राज', 'm'], B: ['सारा', 'f'] },
      lines: `A नमस्ते! मेरा नाम राज है। आपका नाम क्या है?~Namaste! Merā nām Rāj hai. Āpkā nām kyā hai? = Hello! My name is Raj. What's your name?
B मेरा नाम सारा है।~Merā nām Sārā hai. = My name is Sara.
A आप कहाँ से हैं?~Āp kahā̃ se haĩ? = Where are you from?
B मैं कनाडा से हूँ, लेकिन मैं दिल्ली में रहती हूँ।~Maĩ Kanāḍā se hū̃, lekin maĩ Dillī mẽ rahtī hū̃. = I'm from Canada, but I live in Delhi.
A आप अच्छी हिन्दी बोलती हैं!~Āp acchī hindī boltī haĩ! = You speak good Hindi!
B धन्यवाद! मैं रोज़ सीखती हूँ।~Dhanyavād! Maĩ roz sīkhtī hū̃. = Thank you! I learn every day.
A क्या आपको भारत पसंद है?~Kyā āpko bhārat pasand hai? = Do you like India?
B जी हाँ, मुझे खाना बहुत पसंद है!~Jī hā̃, mujhe khānā bahut pasand hai! = Yes, I like the food a lot!`,
      quiz: [['Where does Sara live?', 'Delhi', 'Agra', 'Canada'], ['What does she like most?', 'The food', 'The weather', 'The trains']] },
  ],
  expressions: ['धीरे धीरे।~Dhīre dhīre. = Slowly, slowly. = Little by little.', 'बूँद बूँद से घड़ा भरता है।~Bū̃d bū̃d se ghaṛā bhartā hai. = Drop by drop, the pot fills.', 'जहाँ चाह, वहाँ राह।~Jahā̃ cāh, vahā̃ rāh. = Where there is a wish, there is a way.'],
  channels: ['HindiPod101|A1–B1|Short lessons on words, script and phrases.', 'Easy Hindi|A2–B2|Street interviews with subtitles.', 'Learn Hindi with Anil Mahato|A1–B1|Step-by-step grammar in English.'],
};
