// Modern Standard Arabic, with a transliteration after ~. Short vowels are mostly left out, as in real text. Format: see build.js.
export default {
  praise: ['ممتاز!~Mumtāz!', 'أحسنت!~Aḥsant!', 'صحيح!~Ṣaḥīḥ!', 'رائع!~Rāʾiʿ!'], greet: ['مرحبا!~Marḥaban!', 'مساء الخير!~Masāʾ al-khayr!'],
  unlock: { gender: 'nouns' },
  genderRules: [['ة', 'f', 'مدرسة'], ['ا', 'f', 'دنيا'], ['ب', 'm', 'كتاب'], ['ت', 'm', 'بيت'], ['ر', 'm', 'قطار'], ['ق', 'm', 'صديق'], ['م', 'm', 'قلم'], ['ل', 'm', 'رجل'], ['ء', 'm', 'ماء'], ['د', 'm', 'ولد'], ['ك', 'm', 'سمك'], ['ي', 'm', 'شاي']],
  extra: { في: 'in', من: 'from; who', على: 'on', إلى: 'to', مع: 'with', و: 'and', ال: 'the', أن: 'to, that', يا: '(used when calling someone)', لي: 'to me, mine' },
  lessons: [
    { id: 'hello', title: 'مرحبا!~Marḥaban!', en: 'Greetings and politeness',
      w: `مرحبا~marḥaban|hello
السلام عليكم~as-salāmu ʿalaykum|peace be upon you (hello)
صباح الخير~ṣabāḥ al-khayr|good morning
مساء الخير~masāʾ al-khayr|good evening
مع السلامة~maʿa s-salāma|goodbye
شكرا~shukran|thank you
عفوا~ʿafwan|you're welcome; excuse me
من فضلك~min faḍlik|please
آسف~āsif|sorry (said by a man)
نعم~naʿam|yes|adv
لا~lā|no, not|adv
تشرفنا~tasharrafnā|nice to meet you`,
      t: [{ h: 'Hello and goodbye', p: 'Arabic is written from **right to left**. Until you know the letters, read the grey line. *ʿ* and *ʾ* are two sounds of their own, explained in the next lesson.', ex: `مرحبا!~Marḥaban! = Hello!
السلام عليكم.~As-salāmu ʿalaykum. = Peace be upon you. (the universal greeting)
وعليكم السلام.~Wa-ʿalaykumu s-salām. = And upon you, peace. (the reply)
مع السلامة.~Maʿa s-salāma. = Goodbye.` },
      { h: 'Please and thank you', ex: `شكرا!~Shukran! = Thank you!
عفوا.~ʿAfwan. = You're welcome.
صباح الخير!~Ṣabāḥ al-khayr! = Good morning! (morning of goodness)
صباح النور!~Ṣabāḥ an-nūr! = Good morning! (the reply: morning of light)`, tip: 'This course teaches **Modern Standard Arabic**, used in news, books and across all countries. Everyday speech differs from place to place, but everyone understands it.' },
      { h: 'How are you?', p: 'Many phrases change a little for a man or a woman.', ex: `كيف حالكَ؟~Kayfa ḥāluka? = How are you? (to a man)
كيف حالكِ؟~Kayfa ḥāluki? = How are you? (to a woman)
أنا بخير، شكرا.~Anā bi-khayr, shukran. = I'm well, thank you.
اسمي آنا.~Ismī Ānā. = My name is Anna.
تشرفنا.~Tasharrafnā. = Nice to meet you.` }],
      q: `? The reply to السلام عليكم: => وعليكم السلام.~Wa-ʿalaykumu s-salām. || مع السلامة.~Maʿa s-salāma. || شكرا.~Shukran.
? Someone says شكرا. You answer: => عفوا.~ʿAfwan. || نعم.~Naʿam. || مرحبا.~Marḥaban.
e Arabic is read… => from right to left || from left to right || from top to bottom` },
    { id: 'script1', title: 'ا ب ت~alif bāʾ tāʾ', en: 'The alphabet, part 1: letters that connect',
      w: `باب~bāb|door|m
بيت~bayt|house|m
بنت~bint|girl, daughter|f
كتاب~kitāb|book|m
كلب~kalb|dog|m
ماء~māʾ|water|m
لبن~laban|milk, yogurt|m
ملك~malik|king|m
نار~nār|fire|f
أنا~anā|I|pron
أنت~anta|you|pron
هنا~hunā|here|adv`,
      t: [{ h: 'How the script works', p: ['28 letters, no capitals. Letters **join** to their neighbours, so each has a slightly different shape at the start, middle and end of a word.', 'Only **long** vowels are written: *ā, ī, ū*. You learn the short ones with the word.'], tb: `*letter|sound|*in a word
ا~ā|long a, or holds a vowel|باب~bāb
ب~b|b (one dot below)|بيت~bayt
ت~t|t (two dots above)|بنت~bint
ن~n|n (one dot above)|نار~nār
ي~y|y, or long ee (two dots below)|بيت~bayt` },
      { h: 'Same shape, different dots', p: 'ب ت ن ي share one body in the middle of a word: only the dots tell them apart. So always read the dots first.', ex: `بنت~bint = girl
بيت~bayt = house
باب~bāb = door` },
      { h: 'More everyday letters', tb: `*letter|sound|*in a word
ك~k|k|كتاب~kitāb
ل~l|l|كلب~kalb
م~m|m|ملك~malik
ه~h|h|هنا~hunā
و~w|w, or long oo|نور~nūr
ر~r|a tapped r|نار~nār`, tip: 'ا, د, ذ, ر, ز and و never connect to the letter **after** them. That is why there are small gaps inside words.' }],
      q: `? Which word is “bayt” (house)? => بيت~bayt || بنت~bint || باب~bāb
e How many dots does ت (t) have? => two above || one below || three above
e Short vowels are usually… => not written || written in red || written as ا
t “book” in Arabic or Latin letters: => كتاب~kitāb` },
    { id: 'script2', title: 'ح خ ع ق~ḥāʾ khāʾ ʿayn qāf', en: 'The alphabet, part 2: new sounds',
      w: `عرب~ʿarab|Arabs|noun
عين~ʿayn|eye|f
حب~ḥubb|love|m
خبز~khubz|bread|m
قلب~qalb|heart|m
قهوة~qahwa|coffee|f
شمس~shams|sun|f
صديق~ṣadīq|friend (male)|m
غرفة~ghurfa|room|f
طفل~ṭifl|child|m
مدرسة~madrasa|school|f
جديد~jadīd|new|adj`,
      t: [{ h: 'From the throat', p: 'Take your time with these. They are what makes Arabic sound Arabic.', tb: `*letter|sound|*in a word
ح~ḥ|a strong, breathy h, as if fogging a mirror|حب~ḥubb
خ~kh|as in Scottish “loch”|خبز~khubz
ع~ʿ|squeeze the throat and let the vowel through|عين~ʿayn
غ~gh|a French r, like gargling|غرفة~ghurfa
ق~q|a k made far back|قلب~qalb
ء~ʾ|a catch, as in “uh-oh”|ماء~māʾ` },
      { h: 'Light and heavy twins', p: 'Four letters have a **heavy** version, said with the tongue low and the mouth full. They darken the vowel next to them.', tb: `light|*heavy|*example
س s|ص~ṣ|صديق~ṣadīq
ت t|ط~ṭ|طفل~ṭifl
د d|ض~ḍ|أرض~arḍ
ذ dh|ظ~ẓ|نظيف~naẓīf` },
      { h: 'The rest, and the feminine ending', tb: `*letter|sound|*in a word
ج~j|j|جديد~jadīd
د~d|d|ولد~walad
س~s|s|سلام~salām
ش~sh|sh|شمس~shams
ف~f|f|في~fī
ث~th|th, as in “think”|ثلاثة~thalātha
ة~a|“a” at the end: marks the feminine|مدرسة~madrasa` }],
      q: `e The ع in *عين~ʿayn* is… => squeezed in the throat || silent || a k
? Which word is “qahwa” (coffee)? => قهوة~qahwa || قلب~qalb || غرفة~ghurfa
e A word ending in ة is usually… => feminine || plural || a verb` },
    { id: 'be', title: 'أنا طالب~Anā ṭālib', en: 'I am: sentences without “to be”',
      w: `أنت~anta|you (to a man)|pron
هو~huwa|he|pron
هي~hiya|she|pron
نحن~naḥnu|we|pron
هم~hum|they|pron
طالب~ṭālib|student (male)|m
طالبة~ṭāliba|student (female)|f
معلم~muʿallim|teacher (male)|m
طبيبة~ṭabība|doctor (female)|f
كندا~Kanadā|Canada|noun
سعيد~saʿīd|happy|adj
هذا~hādhā|this (masculine)|pron
هذه~hādhihi|this (feminine)|pron`,
      t: [{ h: 'No “am”, “is” or “are”', p: 'In the present, just put the two parts side by side. For a woman, most nouns and adjectives add **ة** (-a).', ex: `أنا طالب.~Anā ṭālib. = I'm a student. (said by a man)
أنا طالبة.~Anā ṭāliba. = I'm a student. (said by a woman)
هي طبيبة.~Hiya ṭabība. = She's a doctor.
هو سعيد.~Huwa saʿīd. = He's happy.` },
      { h: 'Where you are from', ex: `من أين أنت؟~Min ayna anta? = Where are you from?
أنا من كندا.~Anā min Kanadā. = I'm from Canada.
هم من مصر.~Hum min Miṣr. = They're from Egypt.
نحن هنا.~Naḥnu hunā. = We're here.` },
      { h: 'This is…', p: '*هذا~hādhā* for masculine things, *هذه~hādhihi* for feminine ones. “Is not” for “he” and “I”: *ليس~laysa*, *لست~lastu*.', ex: `هذا كتاب.~Hādhā kitāb. = This is a book.
هذه غرفة.~Hādhihi ghurfa. = This is a room.
لست طالبا.~Lastu ṭāliban. = I'm not a student.
هل أنت طالب؟~Hal anta ṭālib? = Are you a student?`, tip: 'Start any yes/no question with *هل~hal*.' }],
      q: `? A woman says “I'm a student”: => أنا طالبة.~Anā ṭāliba. || أنا طالب.~Anā ṭālib. || هي طالبة.~Hiya ṭāliba.
? “This is a room.” (feminine) => هذه غرفة.~Hādhihi ghurfa. || هذا غرفة.~Hādhā ghurfa. || هو غرفة.~Huwa ghurfa.
? “I'm from Canada.” => أنا من كندا.~Anā min Kanadā. || أنا في كندا.~Anā fī Kanadā. || من أنا كندا؟~Man anā Kanadā?` },
    { id: 'nouns', title: 'الـ~al-', en: '“The”, gender and adjectives',
      w: `رجل~rajul|man|m
امرأة~imraʾa|woman|f
ولد~walad|boy|m
سيارة~sayyāra|car|f
مدينة~madīna|city|f
قلم~qalam|pen|m
طاولة~ṭāwila|table|f
كبير~kabīr|big; old|adj
صغير~ṣaghīr|small; young|adj
جميل~jamīl|beautiful|adj
قديم~qadīm|old (things)|adj
شارع~shāriʿ|street|m`,
      t: [{ h: 'The: الـ', p: 'There is no word for “a”. “The” is **al-**, attached to the noun.', ex: `بيت~bayt = a house
البيت~al-bayt = the house
السيارة~as-sayyāra = the car
الشمس~ash-shams = the sun`, tip: 'Before about half the letters (called sun letters), the **l** takes the sound of the next letter: *ash-shams*, not al-shams. It is still written ل.' },
      { h: 'Masculine or feminine?', p: 'Look for **ة**: nearly every noun ending in it is feminine. Most others are masculine.', tb: `masculine|*|feminine|*
student|طالب~ṭālib|student|طالبة~ṭāliba
friend|صديق~ṣadīq|friend|صديقة~ṣadīqa
book|كتاب~kitāb|car|سيارة~sayyāra` },
      { h: 'Adjectives follow and agree', p: 'The adjective comes **after** the noun and matches its gender. If the noun has *al-*, so does the adjective.', ex: `بيت كبير~bayt kabīr = a big house
سيارة كبيرة~sayyāra kabīra = a big car
البيت الكبير~al-bayt al-kabīr = the big house
البيت كبير.~Al-bayt kabīr. = The house is big.`, tip: 'Compare the last two: with *al-* on both words it is a phrase, with *al-* on one it is a sentence.' }],
      q: `? “the house” => البيت~al-bayt || بيت~bayt || البيت كبير~al-bayt kabīr
? “a big car” => سيارة كبيرة~sayyāra kabīra || سيارة كبير~sayyāra kabīr || كبيرة سيارة~kabīra sayyāra
e *البيت كبير~al-bayt kabīr* means… => The house is big. || the big house || a big house
e “The sun” is pronounced… => ash-shams || al-shams || a-hams` },
    { id: 'numbers', title: 'واحد اثنان ثلاثة~Wāḥid ithnān thalātha', en: 'Numbers and prices',
      w: `واحد~wāḥid|one|num
اثنان~ithnān|two|num
ثلاثة~thalātha|three|num
أربعة~arbaʿa|four|num
خمسة~khamsa|five|num
ستة~sitta|six|num
سبعة~sabʿa|seven|num
ثمانية~thamāniya|eight|num
تسعة~tisʿa|nine|num
عشرة~ʿashara|ten|num
عشرون~ʿishrūn|twenty|num
مئة~miʾa|hundred|num
كم~kam|how much, how many|pron`,
      t: [{ h: '0 to 10, with their digits', p: 'Much of the Arab world writes its own digits. Numbers read left to right, unlike the text!', tb: `|digit|*|||digit|*
0|٠|صفر~ṣifr||6|٦|ستة~sitta
1|١|واحد~wāḥid||7|٧|سبعة~sabʿa
2|٢|اثنان~ithnān||8|٨|ثمانية~thamāniya
3|٣|ثلاثة~thalātha||9|٩|تسعة~tisʿa
4|٤|أربعة~arbaʿa||10|١٠|عشرة~ʿashara
5|٥|خمسة~khamsa||100|١٠٠|مئة~miʾa` },
      { h: 'Tens, and units first', p: 'Like “five and twenty”: units, then *و~wa* (and), then tens.', tb: `|*
20|عشرون~ʿishrūn
25|خمسة وعشرون~khamsa wa-ʿishrūn
30|ثلاثون~thalāthūn
40|أربعون~arbaʿūn
50|خمسون~khamsūn` },
      { h: 'Prices and age', ex: `بكم هذا؟~Bi-kam hādhā? = How much is this?
بعشرين دولارا.~Bi-ʿishrīn dūlāran. = Twenty dollars.
كم عمرك؟~Kam ʿumruk? = How old are you?
عمري ثلاثون سنة.~ʿUmrī thalāthūn sana. = I'm thirty years old.` }],
      q: `e *٥* is… => 5 || 0 || 6
? 25 => خمسة وعشرون~khamsa wa-ʿishrūn || عشرون وخمسون~ʿishrūn wa-khamsūn || خمسون~khamsūn
? “How much is this?” => بكم هذا؟~Bi-kam hādhā? || كم عمرك؟~Kam ʿumruk? || من هذا؟~Man hādhā?
t 3 in Arabic: => ثلاثة~thalātha` },
    { id: 'have', title: 'عندي…~ʿIndī…', en: 'To have, family and “my”',
      w: `عندي~ʿindī|I have
عندك~ʿindak|you have
عائلة~ʿāʾila|family|f
أب~ab|father|m
أم~umm|mother|f
أخ~akh|brother|m
أخت~ukht|sister|f
ابن~ibn|son|m
ابنة~ibna|daughter|f
زوج~zawj|husband|m
زوجة~zawja|wife|f
قطة~qiṭṭa|cat|f`,
      t: [{ h: 'Having is “at me”', p: 'Arabic has no verb “to have”. It says **at me**, with a little ending for each person.', tb: `*phrase|meaning
عندي~ʿindī|I have
عندك~ʿindak|you have
عنده~ʿindahu|he has
عندها~ʿindahā|she has
عندنا~ʿindanā|we have`, ex: `عندي أخ.~ʿIndī akh. = I have a brother.
هل عندك أطفال؟~Hal ʿindak aṭfāl? = Do you have children?
ليس عندي سيارة.~Laysa ʿindī sayyāra. = I don't have a car.` },
      { h: 'My, your, his: the same endings', p: 'Add them to the noun. Before them, *ة* turns into a real **t**.', tb: `ending|*book|*car
my|كتابي~kitābī|سيارتي~sayyāratī
your|كتابك~kitābuk|سيارتك~sayyāratuk
his|كتابه~kitābuhu|سيارته~sayyāratuhu
her|كتابها~kitābuhā|سيارتها~sayyāratuhā` },
      { h: 'Your family', ex: `هذه أمي.~Hādhihi ummī. = This is my mother.
أبي طبيب.~Abī ṭabīb. = My father is a doctor.
ما اسم أختك؟~Mā ismu ukhtik? = What's your sister's name?
عائلتي كبيرة.~ʿĀʾilatī kabīra. = My family is big.` }],
      q: `? “I have a brother.” => عندي أخ.~ʿIndī akh. || أنا أخ.~Anā akh. || عندك أخ.~ʿIndak akh.
? “my car” => سيارتي~sayyāratī || سيارتك~sayyāratuk || سيارة أنا~sayyāra anā
? “This is my mother.” => هذه أمي.~Hādhihi ummī. || هذا أمي.~Hādhā ummī. || هي أمك.~Hiya ummuk.` },
    { id: 'verbs', title: 'أدرس العربية~Adrusu l-ʿarabiyya', en: 'The present tense',
      w: `أدرس~adrus|I study|v
أعمل~aʿmal|I work|v
أسكن~askun|I live|v
أتكلم~atakallam|I speak|v
أحب~uḥibb|I love, I like|v
أريد~urīd|I want|v
أفهم~afham|I understand|v
أشرب~ashrab|I drink|v
العربية~al-ʿarabiyya|Arabic (language)|noun
الإنجليزية~al-ingilīziyya|English (language)|noun
كل يوم~kulla yawm|every day|adv
قليلا~qalīlan|a little|adv`,
      t: [{ h: 'The person is at the front', p: 'Arabic verbs are listed by their “he” form, and the present puts the person in the **first** letter. Learn the *I* form first: it starts with **أ** (a-).', tb: `|*to study|*to drink
I|أدرس~adrus|أشرب~ashrab
you (to a man)|تدرس~tadrus|تشرب~tashrab
he|يدرس~yadrus|يشرب~yashrab
she|تدرس~tadrus|تشرب~tashrab
we|ندرس~nadrus|نشرب~nashrab`, tip: 'Three consonants carry the meaning: **d-r-s** gives *درس~dars* (lesson), *مدرسة~madrasa* (school), *أدرس~adrus* (I study). Once you see roots, words come in families.' },
      { h: 'In sentences', ex: `أدرس العربية كل يوم.~Adrus al-ʿarabiyya kulla yawm. = I study Arabic every day.
أسكن في تورونتو.~Askun fī Tūrūntū. = I live in Toronto.
أتكلم العربية قليلا.~Atakallam al-ʿarabiyya qalīlan. = I speak a little Arabic.
هو يعمل هنا.~Huwa yaʿmal hunā. = He works here.` },
      { h: 'Not, like, want', p: 'Put *لا~lā* before the verb for “not”.', ex: `لا أفهم.~Lā afham. = I don't understand.
أحب القهوة.~Uḥibb al-qahwa. = I like coffee.
أريد ماء.~Urīd māʾ. = I want water.
هل تتكلم الإنجليزية؟~Hal tatakallam al-ingilīziyya? = Do you speak English?` }],
      q: `? “I don't understand.” => لا أفهم.~Lā afham. || أفهم لا.~Afham lā. || ليس أفهم أنا.~Laysa afham anā.
e *يدرس~yadrus* means… => he studies || I study || we study
? “We drink.” => نشرب~nashrab || أشرب~ashrab || يشرب~yashrab
? “I like coffee.” => أحب القهوة.~Uḥibb al-qahwa. || أسكن القهوة.~Askun al-qahwa. || القهوة أنا.~Al-qahwa anā.` },
    { id: 'questions', title: 'أسئلة~Asʾila', en: 'Asking questions',
      w: `ما~mā|what (is)|pron
ماذا~mādhā|what (do)|pron
من~man|who|pron
أين~ayna|where|adv
متى~matā|when|adv
لماذا~limādhā|why|adv
لأن~li-anna|because|conj
كيف~kayfa|how|adv
هل~hal|(starts a yes/no question)|adv
أيضا~ayḍan|also, too|adv
لكن~lākin|but|conj
مرة أخرى~marra ukhrā|again, once more|adv`,
      t: [{ h: 'Question words come first', p: '*ما~mā* is used before nouns, *ماذا~mādhā* before verbs.', ex: `ما هذا؟~Mā hādhā? = What is this?
ماذا تدرس؟~Mādhā tadrus? = What do you study?
من هو؟~Man huwa? = Who is he?
أين تسكن؟~Ayna taskun? = Where do you live?
متى تعمل؟~Matā taʿmal? = When do you work?` },
      { h: 'Why and because', ex: `لماذا تدرس العربية؟~Limādhā tadrus al-ʿarabiyya? = Why do you study Arabic?
لأنني أحب اللغة.~Li-annanī uḥibb al-lugha. = Because I love the language.
وأنت؟~Wa-anta? = And you?
أنا أيضا!~Anā ayḍan! = Me too!` },
      { h: 'Survival phrases', ex: `لا أعرف.~Lā aʿrif. = I don't know.
مرة أخرى، من فضلك.~Marra ukhrā, min faḍlik. = Once more, please.
ببطء، من فضلك.~Bi-buṭʾ, min faḍlik. = Slowly, please.
ما معنى هذا؟~Mā maʿnā hādhā? = What does this mean?` }],
      q: `? “What is this?” => ما هذا؟~Mā hādhā? || من هذا؟~Man hādhā? || أين هذا؟~Ayna hādhā?
? “Where do you live?” => أين تسكن؟~Ayna taskun? || متى تسكن؟~Matā taskun? || هل تسكن؟~Hal taskun?
? “I don't know.” => لا أعرف.~Lā aʿrif. || لا أشرب.~Lā ashrab. || أعرف هل.~Aʿrif hal.` },
    { id: 'food', title: 'في المطعم~Fī l-maṭʿam', en: 'Food and ordering',
      w: `مطعم~maṭʿam|restaurant|m
طعام~ṭaʿām|food|m
شاي~shāy|tea|m
لحم~laḥm|meat|m
دجاج~dajāj|chicken|m
سمك~samak|fish|m
أرز~aruzz|rice|m
فاكهة~fākiha|fruit|f
سكر~sukkar|sugar|m
حساب~ḥisāb|bill, check|m
بدون~bidūn|without|prep
لذيذ~ladhīdh|delicious|adj`,
      t: [{ h: 'Ordering', p: '*أريد~urīd* (I want) + *من فضلك~min faḍlik* is polite.', ex: `أريد شايا، من فضلك.~Urīd shāyan, min faḍlik. = I'd like a tea, please.
أريد الدجاج مع الأرز.~Urīd ad-dajāj maʿa l-aruzz. = I want the chicken with rice.
طاولة لشخصين، من فضلك.~Ṭāwila li-shakhṣayn, min faḍlik. = A table for two, please.
الحساب، من فضلك.~Al-ḥisāb, min faḍlik. = The bill, please.` },
      { h: 'Likes and limits', ex: `أحب الشاي.~Uḥibb ash-shāy. = I like tea.
لا آكل اللحم.~Lā ākul al-laḥm. = I don't eat meat.
بدون سكر.~Bidūn sukkar. = Without sugar.
هل تحب السمك؟~Hal tuḥibb as-samak? = Do you like fish?` },
      { h: 'At the table', ex: `الطعام لذيذ جدا!~Aṭ-ṭaʿām ladhīdh jiddan! = The food is very delicious!
بالهناء والشفاء!~Bi-l-hanāʾ wa-sh-shifāʾ! = Enjoy your meal!
تفضل.~Tafaḍḍal. = Please, go ahead. / Here you are.
شكرا جزيلا.~Shukran jazīlan. = Thank you very much.`, tip: 'If you\'re a guest, expect to be offered more food, more than once. *الحمد لله~al-ḥamdu li-llāh* says you\'re happily full.' }],
      q: `? “The bill, please.” => الحساب، من فضلك.~Al-ḥisāb, min faḍlik. || السمك، من فضلك.~As-samak, min faḍlik. || الحساب لذيذ.~Al-ḥisāb ladhīdh.
? “Without sugar.” => بدون سكر.~Bidūn sukkar. || مع سكر.~Maʿa sukkar. || سكر لذيذ.~Sukkar ladhīdh.
? “I don't eat meat.” => لا آكل اللحم.~Lā ākul al-laḥm. || أحب اللحم.~Uḥibb al-laḥm. || ليس لحم أنا.~Laysa laḥm anā.` },
    { id: 'go', title: 'أين المحطة؟~Ayna l-maḥaṭṭa?', en: 'Going places and asking the way',
      w: `أذهب~adhhab|I go|v
محطة~maḥaṭṭa|station|f
مطار~maṭār|airport|m
قطار~qiṭār|train|m
حافلة~ḥāfila|bus|f
فندق~funduq|hotel|m
سوق~sūq|market|m
يمين~yamīn|right|noun
يسار~yasār|left|noun
قريب~qarīb|near|adj
بعيد~baʿīd|far|adj
تذكرة~tadhkara|ticket|f`,
      t: [{ h: 'Going to: إلى', p: 'Use *إلى~ilā* for the destination and *بـ~bi-* for how you travel.', ex: `أذهب إلى السوق.~Adhhab ilā s-sūq. = I'm going to the market.
نذهب بالقطار.~Nadhhab bi-l-qiṭār. = We're going by train.
أريد أن أذهب إلى المطار.~Urīd an adhhab ilā l-maṭār. = I want to go to the airport.`, tip: '*أريد أن~urīd an* + verb = I want to…' },
      { h: 'Finding your way', ex: `عفوا، أين المحطة؟~ʿAfwan, ayna l-maḥaṭṭa? = Excuse me, where is the station?
على اليمين.~ʿAlā l-yamīn. = On the right.
على اليسار.~ʿAlā l-yasār. = On the left.
إلى الأمام.~Ilā l-amām. = Straight ahead.
هل هو بعيد؟~Hal huwa baʿīd? = Is it far?
لا، قريب من هنا.~Lā, qarīb min hunā. = No, near here.` },
      { h: 'There is', p: '*هناك~hunāka* means “there is” and “there are”.', ex: `هناك فندق قريب.~Hunāka funduq qarīb. = There's a hotel nearby.
تذكرة إلى القاهرة، من فضلك.~Tadhkara ilā l-Qāhira, min faḍlik. = A ticket to Cairo, please.` }],
      q: `? “I'm going to the market.” => أذهب إلى السوق.~Adhhab ilā s-sūq. || أذهب من السوق.~Adhhab min as-sūq. || أشرب السوق.~Ashrab as-sūq.
e *على اليسار~ʿalā l-yasār* means… => on the left || on the right || straight ahead
? “Is it far?” => هل هو بعيد؟~Hal huwa baʿīd? || هل هو قريب؟~Hal huwa qarīb? || أين هو؟~Ayna huwa?` },
    { id: 'time', title: 'أمس واليوم وغدا~Ams wa-l-yawm wa-ghadan', en: 'Days, time and the past',
      w: `اليوم~al-yawm|today|adv
غدا~ghadan|tomorrow|adv
أمس~ams|yesterday|adv
الآن~al-ān|now|adv
يوم~yawm|day|m
أسبوع~usbūʿ|week|m
ساعة~sāʿa|hour; clock|f
الاثنين~al-ithnayn|Monday|noun
الجمعة~al-jumuʿa|Friday|noun
السبت~as-sabt|Saturday|noun
الأحد~al-aḥad|Sunday|noun
ذهبتُ~dhahabtu|I went|v
كان~kāna|was (he, it)|v`,
      t: [{ h: 'Days and time', p: 'The days from Sunday to Thursday are just numbers: first, second, third… In many countries the weekend is Friday and Saturday.', tb: `*Arabic|English
الأحد~al-aḥad|Sunday
الاثنين~al-ithnayn|Monday
الثلاثاء~ath-thulāthāʾ|Tuesday
الأربعاء~al-arbiʿāʾ|Wednesday
الخميس~al-khamīs|Thursday
الجمعة~al-jumuʿa|Friday
السبت~as-sabt|Saturday`, ex: `كم الساعة؟~Kam as-sāʿa? = What time is it?
الساعة الثالثة.~As-sāʿa ath-thālitha. = It's three o'clock.` },
      { h: 'The past: endings at the back', p: 'The past is the simplest form. The person moves to the **end**: *-tu* for I, nothing for he, *-at* for she.', tb: `|*to go|*to study
I|ذهبتُ~dhahabtu|درستُ~darastu
you (to a man)|ذهبتَ~dhahabta|درستَ~darasta
he|ذهب~dhahaba|درسَ~darasa
she|ذهبتْ~dhahabat|درستْ~darasat
we|ذهبنا~dhahabnā|درسنا~darasnā` },
      { h: 'Telling someone about your day', ex: `ماذا فعلتَ أمس؟~Mādhā faʿalta ams? = What did you do yesterday?
ذهبتُ إلى السوق.~Dhahabtu ilā s-sūq. = I went to the market.
شربتُ القهوة مع صديقي.~Sharibtu l-qahwa maʿa ṣadīqī. = I drank coffee with my friend.
كان الطعام لذيذا.~Kāna ṭ-ṭaʿām ladhīdhan. = The food was delicious.
سأعمل غدا.~Sa-aʿmal ghadan. = I will work tomorrow.`, tip: 'For the future, put *سـ~sa-* in front of the present: *سأذهب~sa-adhhab* (I will go).' }],
      q: `e *أمس~ams* means… => yesterday || tomorrow || today
? “I went to the market.” => ذهبتُ إلى السوق.~Dhahabtu ilā s-sūq. || أذهب إلى السوق.~Adhhab ilā s-sūq. || سأذهب إلى السوق.~Sa-adhhab ilā s-sūq.
e *سأعمل~sa-aʿmal* means… => I will work || I worked || I don't work
? “What time is it?” => كم الساعة؟~Kam as-sāʿa? || كم عمرك؟~Kam ʿumruk? || أين الساعة؟~Ayna s-sāʿa?` },
  ],
  scenes: [
    { id: 'maqha', title: 'في المقهى~Fī l-maqhā', en: 'At the café', place: 'القاهرة', decor: '☕ 🌴 🕌', after: 'food', cast: { A: ['النادل', 'm'], B: ['ليلى', 'f'] },
      lines: `A مساء الخير! ماذا تريدين؟~Masāʾ al-khayr! Mādhā turīdīn? = Good evening! What would you like?
B مساء النور. أريد قهوة، من فضلك.~Masāʾ an-nūr. Urīd qahwa, min faḍlik. = Good evening. I'd like a coffee, please.
A مع سكر؟~Maʿa sukkar? = With sugar?
B لا، بدون سكر.~Lā, bidūn sukkar. = No, without sugar.
A تفضلي.~Tafaḍḍalī. = Here you are.
B شكرا. بكم القهوة؟~Shukran. Bi-kam al-qahwa? = Thank you. How much is the coffee?
A بعشرين جنيها.~Bi-ʿishrīn junayhan. = Twenty pounds.
B القهوة لذيذة جدا!~Al-qahwa ladhīdha jiddan! = The coffee is very delicious!`,
      quiz: [['How does Layla take her coffee?', 'Without sugar', 'With sugar', 'With milk'], ['How much does it cost?', '20 pounds', '12 pounds', '50 pounds']] },
    { id: 'taaruf', title: 'تعارف~Taʿāruf', en: 'Getting to know each other', place: 'عمّان', decor: '🏛️ 🌙 📚', after: 'questions', cast: { A: ['سامي', 'm'], B: ['آدم', 'm'] },
      lines: `A مرحبا! أنا سامي. ما اسمك؟~Marḥaban! Anā Sāmī. Mā ismuk? = Hello! I'm Sami. What's your name?
B اسمي آدم. تشرفنا.~Ismī Ādam. Tasharrafnā. = My name is Adam. Nice to meet you.
A من أين أنت؟~Min ayna anta? = Where are you from?
B أنا من كندا، لكن أسكن هنا الآن.~Anā min Kanadā, lākin askun hunā l-ān. = I'm from Canada, but I live here now.
A هل أنت طالب؟~Hal anta ṭālib? = Are you a student?
B نعم، أدرس العربية.~Naʿam, adrus al-ʿarabiyya. = Yes, I study Arabic.
A ممتاز! أنت تتكلم العربية جيدا.~Mumtāz! Anta tatakallam al-ʿarabiyya jayyidan. = Excellent! You speak Arabic well.
B شكرا! أدرس كل يوم.~Shukran! Adrus kulla yawm. = Thank you! I study every day.`,
      quiz: [['Where does Adam live now?', 'In Amman', 'In Canada', 'In Cairo'], ['What does he do?', 'He studies Arabic', 'He teaches English', 'He works in a hotel']] },
  ],
  expressions: ['خطوة خطوة.~Khuṭwa khuṭwa. = Step by step.', 'من جد وجد.~Man jadda wajada. = Who strives, finds. = Hard work pays off.', 'الصبر مفتاح الفرج.~Aṣ-ṣabr miftāḥ al-faraj. = Patience is the key to relief.'],
  channels: ['Learn Arabic with Maha|A1–B1|Clear lessons in standard and spoken Arabic.', 'ArabicPod101|A1–B1|Short lessons on words, script and phrases.', 'Easy Arabic|A2–B2|Street interviews with subtitles.'],
};
