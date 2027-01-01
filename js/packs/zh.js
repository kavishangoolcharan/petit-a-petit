// Mandarin Chinese, simplified characters with pinyin after ~. Words are separated by spaces here only. Format: see build.js.
export default {
  praise: ['很 好！~Hěn hǎo!', '太 棒 了！~Tài bàng le!', '对！~Duì!', '真 棒！~Zhēn bàng!'], greet: ['你 好！~Nǐ hǎo!', '晚上 好！~Wǎnshang hǎo!'],
  unlock: {},
  extra: { 的: 'of; shows who something belongs to', 了: 'completed action, or a change', 吗: 'makes a yes/no question', 呢: '“and…?”; softens a question', 吧: 'suggestion: “let’s…”', 个: 'general measure word', 很: 'very (links a subject to an adjective)', 在: 'at, in; is located', 都: 'all, both', 也: 'also', 和: 'and (between nouns)', 这: 'this', 那: 'that', 就: 'then, just', 到: 'to, until; arrive', 会: 'can (learned skill); will', 元: 'yuan', 点: 'o’clock; a little', 得: 'links a verb to how it is done' },
  lessons: [
    { id: 'hello', title: '你 好！~Nǐ hǎo!', en: 'Greetings and the four tones',
      w: `你好~nǐ hǎo|hello
您好~nín hǎo|hello (polite)
早上 好~zǎoshang hǎo|good morning
晚上 好~wǎnshang hǎo|good evening
再见~zàijiàn|goodbye
谢谢~xièxie|thank you
不 客气~bú kèqi|you're welcome
对不起~duìbuqǐ|sorry
没 关系~méi guānxi|it's okay, no problem
请~qǐng|please (before a request)
是~shì|to be; yes|v
不~bù|no, not|adv`,
      t: [{ h: 'Every syllable has a tone', p: 'The grey line is **pinyin**: how to say the characters. The mark over the vowel is the tone, and it changes the meaning completely.', tb: `tone|how it moves|*example|meaning
1st ā|high and flat|妈~mā|mother
2nd á|rising, like “huh?”|麻~má|hemp
3rd ǎ|low, then up|马~mǎ|horse
4th à|sharp fall, like “No!”|骂~mà|to scold`, tip: 'A syllable with no mark is light and short, like the second half of *谢谢~xièxie*.' },
      { h: 'Hello and goodbye', ex: `你 好！~Nǐ hǎo! = Hello!
您 好！~Nín hǎo! = Hello! (polite)
早上 好！~Zǎoshang hǎo! = Good morning!
再见！~Zàijiàn! = Goodbye!`, tip: 'Two 3rd tones in a row: the first one rises. *nǐ hǎo* is said “ní hǎo”.' },
      { h: 'Thank you and sorry', ex: `谢谢 你！~Xièxie nǐ! = Thank you!
不 客气。~Bú kèqi. = You're welcome.
对不起！~Duìbuqǐ! = Sorry!
没 关系。~Méi guānxi. = It's okay.` }],
      q: `? Someone says 谢谢. You answer: => 不 客气。~Bú kèqi. || 对不起。~Duìbuqǐ. || 你 好。~Nǐ hǎo.
e Which tone is *mà*? => 4th, falling || 1st, flat || 2nd, rising
? Greet an older person politely: => 您 好！~Nín hǎo! || 再见！~Zàijiàn! || 没 关系！~Méi guānxi!` },
    { id: 'sounds', title: '拼音~Pīnyīn', en: 'Pinyin: letters that don’t sound English',
      w: `妈妈~māma|mom|noun
爸爸~bàba|dad|noun
水~shuǐ|water|noun
茶~chá|tea|noun
书~shū|book|noun
七~qī|seven|num
小~xiǎo|small|adj
大~dà|big|adj
人~rén|person|noun
中国~Zhōngguó|China|noun
吃~chī|to eat|v
去~qù|to go|v`,
      t: [{ h: 'Three that trip everyone up', p: 'Smile and keep the tip of your tongue **down**, behind your lower teeth.', tb: `pinyin|sound|*example|meaning
q|ch, with a smile|七~qī|seven
x|sh, with a smile|小~xiǎo|small
j|j, with a smile|家~jiā|home` },
      { h: 'The curled-tongue group', p: 'Curl your tongue **back** for these. After them, *i* is just a buzz, not “ee”.', tb: `pinyin|sound|*example|meaning
zh|j, as in “jerk”|中~zhōng|middle
ch|ch, as in “church”|吃~chī|to eat
sh|sh, as in “shirt”|是~shì|to be
r|between r and the s in “pleasure”|人~rén|person` },
      { h: 'And a few more', tb: `pinyin|sound|*example|meaning
c|ts, as in “cats”|菜~cài|dish, vegetable
z|ds, as in “kids”|在~zài|at, in
ü, and u after q, x, j|say “ee” with rounded lips|去~qù|to go
ui|way|水~shuǐ|water`, tip: 'Type Chinese on your phone by typing pinyin without tones and picking the characters. In this app you can do the same: *nihao* is accepted.' }],
      q: `e The x in *xiǎo* sounds like… => sh, with a smile || ks || z
e The c in *cài* sounds like… => ts || k || s
e For *q*, *x* and *j*, the tip of your tongue is… => down behind the lower teeth || curled back || between the teeth` },
    { id: 'be', title: '我 是…~Wǒ shì…', en: 'To be, names and nationality',
      w: `我~wǒ|I, me|pron
你~nǐ|you|pron
他~tā|he, him|pron
她~tā|she, her|pron
我们~wǒmen|we, us|pron
叫~jiào|to be called|v
学生~xuésheng|student|noun
老师~lǎoshī|teacher|noun
加拿大~Jiānádà|Canada|noun
中国人~Zhōngguórén|Chinese person|noun
很~hěn|very|adv
高兴~gāoxìng|happy|adj`,
      t: [{ h: 'Characters, not letters', p: 'Each character is one syllable with a meaning. Many are built from parts: **女** (woman) appears in *她* (she) and *妈* (mom); **人** (person) leans to the side in *他* and *你*.', ex: `我~wǒ = I, me
你~nǐ = you
他~tā = he, him
她~tā = she, her`, tip: 'Add *们~men* for the plural: *我们~wǒmen* (we), *你们~nǐmen* (you all), *他们~tāmen* (they).' },
      { h: '是: noun = noun', p: '*是~shì* links two **nouns**. It never changes: I am, you are, he is, all *是*.', ex: `我 是 学生。~Wǒ shì xuésheng. = I'm a student.
她 是 老师。~Tā shì lǎoshī. = She's a teacher.
他 是 中国人。~Tā shì Zhōngguórén. = He's Chinese.
我 不 是 老师。~Wǒ bú shì lǎoshī. = I'm not a teacher.`, tip: '*不~bù* becomes *bú* before a 4th tone: *bú shì*.' },
      { h: 'Names and feelings', p: 'With adjectives, use *很~hěn* instead of *是*: “I very happy”.', ex: `你 叫 什么 名字？~Nǐ jiào shénme míngzi? = What's your name?
我 叫 安娜。~Wǒ jiào Ānnà. = My name is Anna.
我 很 高兴。~Wǒ hěn gāoxìng. = I'm happy.
我 是 加拿大人。~Wǒ shì Jiānádàrén. = I'm Canadian.` }],
      q: `? “She's a teacher.” => 她 是 老师。~Tā shì lǎoshī. || 她 很 老师。~Tā hěn lǎoshī. || 她 叫 老师 是。~Tā jiào lǎoshī shì.
? “I'm happy.” => 我 很 高兴。~Wǒ hěn gāoxìng. || 我 是 高兴。~Wǒ shì gāoxìng. || 我 叫 高兴。~Wǒ jiào gāoxìng. ## Adjectives take 很, not 是.
? “I'm not a student.” => 我 不 是 学生。~Wǒ bú shì xuésheng. || 我 是 不 学生。~Wǒ shì bù xuésheng. || 不 我 是 学生。~Bù wǒ shì xuésheng.` },
    { id: 'numbers', title: '一 二 三~Yī èr sān', en: 'Numbers, prices and age',
      w: `一~yī|one|num
二~èr|two (counting)|num
三~sān|three|num
四~sì|four|num
五~wǔ|five|num
六~liù|six|num
八~bā|eight|num
九~jiǔ|nine|num
十~shí|ten|num
百~bǎi|hundred|num
多少~duōshao|how much, how many|pron
钱~qián|money|noun`,
      t: [{ h: '1 to 10', tb: `|*|||*
1|一~yī||6|六~liù
2|二~èr||7|七~qī
3|三~sān||8|八~bā
4|四~sì||9|九~jiǔ
5|五~wǔ||10|十~shí`, tip: 'Now you can count to 99. There are no special words for eleven or twenty.' },
      { h: 'Build the rest', p: 'Ten-one is 11, two-ten is 20, two-ten-five is 25.', tb: `|*|||*
11|十一~shíyī||30|三十~sānshí
12|十二~shí'èr||45|四十五~sìshíwǔ
20|二十~èrshí||99|九十九~jiǔshíjiǔ
25|二十五~èrshíwǔ||100|一百~yìbǎi` },
      { h: 'Prices and age', p: 'Spoken, yuan is usually *块~kuài*.', ex: `多少 钱？~Duōshao qián? = How much is it?
二十 块。~Èrshí kuài. = Twenty yuan.
你 多大？~Nǐ duōdà? = How old are you?
我 三十 岁。~Wǒ sānshí suì. = I'm thirty.` }],
      q: `? 25 => 二十五~èrshíwǔ || 五十二~wǔshí'èr || 二五十~èrwǔshí
e *四十~sìshí* = => 40 || 14 || 4
? “How much is it?” => 多少 钱？~Duōshao qián? || 你 多大？~Nǐ duōdà? || 二十 块。~Èrshí kuài.
t 3 in Mandarin: => 三~sān` },
    { id: 'have', title: '我 有…~Wǒ yǒu…', en: 'To have, family and measure words',
      w: `有~yǒu|to have; there is|v
没有~méiyǒu|not have; there isn't|v
家~jiā|home, family|noun
哥哥~gēge|older brother|noun
姐姐~jiějie|older sister|noun
弟弟~dìdi|younger brother|noun
妹妹~mèimei|younger sister|noun
孩子~háizi|child|noun
朋友~péngyou|friend|noun
猫~māo|cat|noun
狗~gǒu|dog|noun
两~liǎng|two (of something)|num`,
      t: [{ h: 'Have and not have', p: '*有~yǒu* is “have”. Its negative is always *没有~méiyǒu*, never 不有.', ex: `我 有 一 个 姐姐。~Wǒ yǒu yí gè jiějie. = I have an older sister.
我 没有 孩子。~Wǒ méiyǒu háizi. = I don't have children.
你 有 狗 吗？~Nǐ yǒu gǒu ma? = Do you have a dog?`, tip: 'Brothers and sisters are always older or younger in Chinese.' },
      { h: 'Measure words', p: 'Between a number and a noun you need a small counting word, like “two **cups** of tea”. When in doubt, use *个~gè*.', tb: `*measure word|for|*example
个~gè|people, most things|三个人~sān gè rén
只~zhī|small animals|两只猫~liǎng zhī māo
本~běn|books|一本书~yì běn shū
杯~bēi|cups, glasses|一杯茶~yì bēi chá`, tip: 'For “two of something”, use *两~liǎng*, not 二.' },
      { h: 'My and your: 的', p: '*的~de* works like **’s**. You can drop it with family.', ex: `这 是 我 的 书。~Zhè shì wǒ de shū. = This is my book.
我 妈妈 是 老师。~Wǒ māma shì lǎoshī. = My mom is a teacher.
他 的 猫 很 小。~Tā de māo hěn xiǎo. = His cat is small.` }],
      q: `? “I don't have a dog.” => 我 没有 狗。~Wǒ méiyǒu gǒu. || 我 不 有 狗。~Wǒ bù yǒu gǒu. || 我 不 是 狗。~Wǒ bú shì gǒu.
? “two cats” => 两只猫~liǎng zhī māo || 二猫~èr māo || 两本猫~liǎng běn māo
e *我 的 书~wǒ de shū* means… => my book || your book || a book and me` },
    { id: 'verbs', title: '我 学 中文~Wǒ xué Zhōngwén', en: 'Verbs that never change',
      w: `学~xué|to study, to learn|v
说~shuō|to speak, to say|v
看~kàn|to look, to watch, to read|v
喝~hē|to drink|v
工作~gōngzuò|to work; job|v
住~zhù|to live (reside)|v
喜欢~xǐhuan|to like|v
想~xiǎng|would like to; to think|v
中文~Zhōngwén|Chinese (language)|noun
英文~Yīngwén|English (language)|noun
一点儿~yìdiǎnr|a little|adv
每天~měi tiān|every day|adv`,
      t: [{ h: 'The good news', p: 'Chinese verbs have **no endings**: no persons, no tenses. Word order is subject + verb + object, like English.', ex: `我 学 中文。~Wǒ xué Zhōngwén. = I study Chinese.
她 喝 茶。~Tā hē chá. = She drinks tea.
他们 看 书。~Tāmen kàn shū. = They read books.` },
      { h: 'Time and place come before the verb', p: 'Who + when + where + verb. This is the main difference from English.', ex: `我 每天 工作。~Wǒ měi tiān gōngzuò. = I work every day.
我 在 家 工作。~Wǒ zài jiā gōngzuò. = I work at home.
我 住 在 多伦多。~Wǒ zhù zài Duōlúnduō. = I live in Toronto.` },
      { h: 'Like, want to, can', p: 'These go straight before another verb, with no “to”. *会~huì* is “can” for skills you learned.', ex: `我 喜欢 喝 茶。~Wǒ xǐhuan hē chá. = I like drinking tea.
我 想 去 中国。~Wǒ xiǎng qù Zhōngguó. = I'd like to go to China.
我 会 说 一点儿 中文。~Wǒ huì shuō yìdiǎnr Zhōngwén. = I can speak a little Chinese.` }],
      q: `? “I work every day.” => 我 每天 工作。~Wǒ měi tiān gōngzuò. || 我 工作 每天。~Wǒ gōngzuò měi tiān. || 工作 我 每天。~Gōngzuò wǒ měi tiān. ## Time goes before the verb.
? “I like drinking tea.” => 我 喜欢 喝 茶。~Wǒ xǐhuan hē chá. || 我 喝 喜欢 茶。~Wǒ hē xǐhuan chá. || 我 茶 喜欢 喝。~Wǒ chá xǐhuan hē.
e Chinese verbs change with the person: => never || only in the past || only with “he” and “she”` },
    { id: 'questions', title: '吗？~Ma?', en: 'Asking questions and saying no',
      w: `什么~shénme|what|pron
谁~shéi|who|pron
哪儿~nǎr|where|pron
为什么~wèishénme|why|adv
因为~yīnwèi|because|conj
怎么~zěnme|how|adv
吗~ma|(makes a yes/no question)|adv
这~zhè|this|pron
那~nà|that|pron
也~yě|also, too|adv
知道~zhīdào|to know (a fact)|v
懂~dǒng|to understand|v`,
      t: [{ h: 'Yes/no questions: add 吗', p: 'Say the statement and add *吗~ma* at the end. There is no general word for “yes”: repeat the verb.', ex: `你 是 学生 吗？~Nǐ shì xuésheng ma? = Are you a student?
是。~Shì. = Yes. (I am.)
你 喝 茶 吗？~Nǐ hē chá ma? = Do you drink tea?
不 喝。~Bù hē. = No. (I don't drink.)` },
      { h: 'Question words stay in place', p: 'Put the question word where the answer would go. No word order change, and no 吗.', ex: `这 是 什么？~Zhè shì shénme? = What is this?
他 是 谁？~Tā shì shéi? = Who is he?
你 住 在 哪儿？~Nǐ zhù zài nǎr? = Where do you live?
你 为什么 学 中文？~Nǐ wèishénme xué Zhōngwén? = Why do you study Chinese?
因为 我 喜欢 中国。~Yīnwèi wǒ xǐhuan Zhōngguó. = Because I like China.` },
      { h: 'Survival phrases', ex: `我 不 懂。~Wǒ bù dǒng. = I don't understand.
我 不 知道。~Wǒ bù zhīdào. = I don't know.
请 再 说 一 次。~Qǐng zài shuō yí cì. = Please say it again.
请 慢 一点儿。~Qǐng màn yìdiǎnr. = A bit slower, please.
这 个 怎么 说？~Zhè ge zěnme shuō? = How do you say this?` }],
      q: `? “Are you a teacher?” => 你 是 老师 吗？~Nǐ shì lǎoshī ma? || 是 你 老师？~Shì nǐ lǎoshī? || 你 老师 什么？~Nǐ lǎoshī shénme?
? “What is this?” => 这 是 什么？~Zhè shì shénme? || 什么 这 是 吗？~Shénme zhè shì ma? || 这 是 谁？~Zhè shì shéi?
? “I don't understand.” => 我 不 懂。~Wǒ bù dǒng. || 我 没有 懂 吗。~Wǒ méiyǒu dǒng ma. || 我 懂 不 是。~Wǒ dǒng bú shì.` },
    { id: 'food', title: '吃 饭~Chī fàn', en: 'Food and ordering',
      w: `要~yào|to want, will have|v
米饭~mǐfàn|cooked rice|noun
面条~miàntiáo|noodles|noun
饺子~jiǎozi|dumplings|noun
菜~cài|dish; vegetable|noun
肉~ròu|meat|noun
鱼~yú|fish|noun
咖啡~kāfēi|coffee|noun
啤酒~píjiǔ|beer|noun
好吃~hǎochī|delicious|adj
辣~là|spicy|adj
菜单~càidān|menu|noun
服务员~fúwùyuán|waiter, waitress|noun`,
      t: [{ h: 'Ordering', p: '*我 要~wǒ yào* (I want) is normal and polite enough in a restaurant.', ex: `服务员！~Fúwùyuán! = Waiter!
我 要 一 碗 面条。~Wǒ yào yì wǎn miàntiáo. = I'll have a bowl of noodles.
请 给 我 菜单。~Qǐng gěi wǒ càidān. = Please give me the menu.
买单！~Mǎidān! = The bill, please!` },
      { h: 'Likes and limits', ex: `我 喜欢 吃 饺子。~Wǒ xǐhuan chī jiǎozi. = I like eating dumplings.
我 不 吃 肉。~Wǒ bù chī ròu. = I don't eat meat.
辣 吗？~Là ma? = Is it spicy?
不 要 太 辣。~Bú yào tài là. = Not too spicy.` },
      { h: 'At the table', ex: `很 好吃！~Hěn hǎochī! = It's delicious!
你 想 喝 什么？~Nǐ xiǎng hē shénme? = What would you like to drink?
一 杯 咖啡。~Yì bēi kāfēi. = A cup of coffee.
干杯！~Gānbēi! = Cheers!`, tip: '*你 吃 了 吗？~Nǐ chī le ma?* (Have you eaten?) is also a friendly way to say hello.' }],
      q: `? “I'll have a cup of tea.” => 我 要 一 杯 茶。~Wǒ yào yì bēi chá. || 我 是 一 杯 茶。~Wǒ shì yì bēi chá. || 我 要 一 本 茶。~Wǒ yào yì běn chá.
? “I don't eat meat.” => 我 不 吃 肉。~Wǒ bù chī ròu. || 我 吃 不 肉。~Wǒ chī bú ròu. || 我 没有 肉 吃 吗。~Wǒ méiyǒu ròu chī ma.
e *买单~mǎidān* gets you… => the bill || the menu || the chef` },
    { id: 'go', title: '在 哪儿？~Zài nǎr?', en: 'Going places and asking the way',
      w: `在~zài|to be at, in|v
来~lái|to come|v
坐~zuò|to take (transport); to sit|v
火车站~huǒchēzhàn|train station|noun
机场~jīchǎng|airport|noun
地铁~dìtiě|subway|noun
出租车~chūzūchē|taxi|noun
商店~shāngdiàn|store, shop|noun
厕所~cèsuǒ|toilet|noun
左边~zuǒbian|left side|noun
右边~yòubian|right side|noun
远~yuǎn|far|adj
近~jìn|near|adj`,
      t: [{ h: 'Where is it? 在', p: 'For location, use *在~zài*, not 是.', ex: `厕所 在 哪儿？~Cèsuǒ zài nǎr? = Where is the toilet?
在 左边。~Zài zuǒbian. = On the left.
火车站 在 那儿。~Huǒchēzhàn zài nàr. = The train station is there.
他 在 家。~Tā zài jiā. = He's at home.` },
      { h: 'Going: 去, and by what', p: '*去~qù* + place, with no “to”. How you travel comes first: *坐~zuò* + vehicle + *去*.', ex: `我 去 商店。~Wǒ qù shāngdiàn. = I'm going to the store.
我们 坐 地铁 去。~Wǒmen zuò dìtiě qù. = We're going by subway.
他 坐 火车 去 北京。~Tā zuò huǒchē qù Běijīng. = He's going to Beijing by train.` },
      { h: 'Finding your way', ex: `请问，地铁站 在 哪儿？~Qǐngwèn, dìtiězhàn zài nǎr? = Excuse me, where is the subway station?
一直 走。~Yìzhí zǒu. = Go straight.
往 右 拐。~Wǎng yòu guǎi. = Turn right.
远 吗？~Yuǎn ma? = Is it far?
不 远，很 近。~Bù yuǎn, hěn jìn. = Not far, it's close.` }],
      q: `? “Where is the toilet?” => 厕所 在 哪儿？~Cèsuǒ zài nǎr? || 厕所 是 哪儿？~Cèsuǒ shì nǎr? || 哪儿 厕所 吗？~Nǎr cèsuǒ ma?
? “We're going by subway.” => 我们 坐 地铁 去。~Wǒmen zuò dìtiě qù. || 我们 去 坐 地铁 在。~Wǒmen qù zuò dìtiě zài. || 我们 地铁 是 去。~Wǒmen dìtiě shì qù.
e *右边~yòubian* is… => the right side || the left side || straight ahead` },
    { id: 'time', title: '今天 几 号？~Jīntiān jǐ hào?', en: 'Days, dates and time',
      w: `今天~jīntiān|today|adv
明天~míngtiān|tomorrow|adv
昨天~zuótiān|yesterday|adv
现在~xiànzài|now|adv
点~diǎn|o'clock|noun
半~bàn|half|num
星期~xīngqī|week|noun
月~yuè|month; moon|noun
年~nián|year|noun
早上~zǎoshang|morning|noun
下午~xiàwǔ|afternoon|noun
几~jǐ|how many, which (number)|pron`,
      t: [{ h: 'Days and months are numbered', p: 'Week + number, number + month. Only Sunday is different.', tb: `*Chinese|English
星期一~xīngqīyī|Monday
星期二~xīngqī'èr|Tuesday
星期六~xīngqīliù|Saturday
星期天~xīngqītiān|Sunday
一月~yīyuè|January
十二月~shí'èryuè|December` },
      { h: 'What time is it?', ex: `现在 几 点？~Xiànzài jǐ diǎn? = What time is it now?
三 点。~Sān diǎn. = Three o'clock.
八 点 半。~Bā diǎn bàn. = Half past eight.
下午 两 点。~Xiàwǔ liǎng diǎn. = Two in the afternoon.` },
      { h: 'From big to small', p: 'Dates and times go from the biggest unit to the smallest, and the time comes **before** the verb.', ex: `今天 是 星期五。~Jīntiān shì xīngqīwǔ. = Today is Friday.
我 明天 工作。~Wǒ míngtiān gōngzuò. = I'm working tomorrow.
我们 早上 九 点 去。~Wǒmen zǎoshang jiǔ diǎn qù. = We're going at nine in the morning.` }],
      q: `e *星期三~xīngqīsān* is… => Wednesday || Tuesday || Saturday
? “Half past eight.” => 八 点 半。~Bā diǎn bàn. || 半 八 点。~Bàn bā diǎn. || 八 半 点。~Bā bàn diǎn.
? “I'm working tomorrow.” => 我 明天 工作。~Wǒ míngtiān gōngzuò. || 我 工作 明天。~Wǒ gōngzuò míngtiān. || 明天 工作 我 是。~Míngtiān gōngzuò wǒ shì.` },
    { id: 'past', title: '了~Le', en: 'Talking about what happened',
      w: `了~le|(completed action)|adv
买~mǎi|to buy|v
做~zuò|to do, to make|v
电影~diànyǐng|movie|noun
东西~dōngxi|thing, things|noun
饭~fàn|meal; rice|noun
好~hǎo|good|adj
贵~guì|expensive|adj
过~guo|(have ever done)|adv
一起~yìqǐ|together|adv
然后~ránhòu|then, after that|adv
非常~fēicháng|extremely|adv`,
      t: [{ h: 'Done: 了', p: 'Put *了~le* after the verb for a completed action. The verb itself still doesn\'t change.', ex: `我 买 了 一 本 书。~Wǒ mǎi le yì běn shū. = I bought a book.
她 去 了 中国。~Tā qù le Zhōngguó. = She went to China.
我 吃 了 三 个 饺子。~Wǒ chī le sān gè jiǎozi. = I ate three dumplings.` },
      { h: 'Not done: 没', p: 'For “didn\'t”, use *没~méi* and **drop** 了.', ex: `我 没 买。~Wǒ méi mǎi. = I didn't buy it.
他 昨天 没 工作。~Tā zuótiān méi gōngzuò. = He didn't work yesterday.
你 吃 饭 了 吗？~Nǐ chī fàn le ma? = Have you eaten?` },
      { h: 'Ever done: 过', p: '*过~guo* means you have the experience of doing something.', ex: `我 去 过 北京。~Wǒ qù guo Běijīng. = I've been to Beijing.
你 吃 过 火锅 吗？~Nǐ chī guo huǒguō ma? = Have you ever eaten hot pot?
我们 一起 看 了 电影。~Wǒmen yìqǐ kàn le diànyǐng. = We watched a movie together.` }],
      q: `? “I bought a book.” => 我 买 了 一 本 书。~Wǒ mǎi le yì běn shū. || 我 了 买 一 本 书。~Wǒ le mǎi yì běn shū. || 我 没 买 了 书。~Wǒ méi mǎi le shū.
? “He didn't work yesterday.” => 他 昨天 没 工作。~Tā zuótiān méi gōngzuò. || 他 昨天 不 工作 了 是。~Tā zuótiān bù gōngzuò le shì. || 他 没 昨天 工作 了。~Tā méi zuótiān gōngzuò le.
e *我 去 过 北京~Wǒ qù guo Běijīng* means… => I've been to Beijing. || I'm going to Beijing. || I live in Beijing.` },
    { id: 'describe', title: '真 漂亮！~Zhēn piàoliang!', en: 'Describing and comparing',
      w: `漂亮~piàoliang|pretty|adj
新~xīn|new|adj
冷~lěng|cold|adj
热~rè|hot|adj
忙~máng|busy|adj
累~lèi|tired|adj
多~duō|many, much|adj
少~shǎo|few, little|adj
比~bǐ|than, compared to|prep
太~tài|too|adv
真~zhēn|really|adv
天气~tiānqì|weather|noun`,
      t: [{ h: 'Very, too, really', p: 'Something usually stands before an adjective. *很~hěn* is so common it barely means “very”.', ex: `今天 很 冷。~Jīntiān hěn lěng. = It's cold today.
太 贵 了！~Tài guì le! = Too expensive!
真 漂亮！~Zhēn piàoliang! = Really pretty!
我 不 累。~Wǒ bú lèi. = I'm not tired.` },
      { h: 'Comparing: 比', p: 'A + *比~bǐ* + B + adjective. No “more” and no 很.', ex: `他 比 我 高。~Tā bǐ wǒ gāo. = He's taller than me.
今天 比 昨天 热。~Jīntiān bǐ zuótiān rè. = Today is hotter than yesterday.
地铁 比 出租车 快。~Dìtiě bǐ chūzūchē kuài. = The subway is faster than a taxi.` },
      { h: 'Is it or isn\'t it?', p: 'Another way to ask: say the adjective or verb twice, with *不* between.', ex: `你 忙 不 忙？~Nǐ máng bu máng? = Are you busy?
天气 好 不 好？~Tiānqì hǎo bu hǎo? = Is the weather good?
非常 好！~Fēicháng hǎo! = Extremely good!` }],
      q: `? “Too expensive!” => 太 贵 了！~Tài guì le! || 比 贵！~Bǐ guì! || 贵 不 太！~Guì bú tài!
? “He's taller than me.” => 他 比 我 高。~Tā bǐ wǒ gāo. || 他 高 比 我。~Tā gāo bǐ wǒ. || 他 很 我 高。~Tā hěn wǒ gāo.
e *你 忙 不 忙？~Nǐ máng bu máng?* means… => Are you busy? || You're not busy. || You're very busy.` },
  ],
  scenes: [
    { id: 'canting', title: '在 餐厅~Zài cāntīng', en: 'At the restaurant', place: '北京', decor: '🥟 🍜 🍵', after: 'food', cast: { A: ['服务员', 'f'], B: ['大卫', 'm'] },
      lines: `A 您 好！您 想 吃 什么？~Nín hǎo! Nín xiǎng chī shénme? = Hello! What would you like to eat?
B 你 好！我 要 一 碗 面条。~Nǐ hǎo! Wǒ yào yì wǎn miàntiáo. = Hello! I'll have a bowl of noodles.
A 要 辣 的 吗？~Yào là de ma? = Do you want it spicy?
B 不 要 太 辣，谢谢。~Bú yào tài là, xièxie. = Not too spicy, thanks.
A 您 想 喝 什么？~Nín xiǎng hē shénme? = What would you like to drink?
B 一 杯 茶。多少 钱？~Yì bēi chá. Duōshao qián? = A cup of tea. How much is it?
A 一共 三十五 块。~Yígòng sānshíwǔ kuài. = Thirty-five yuan altogether.
B 好，谢谢！~Hǎo, xièxie! = Okay, thank you!`,
      quiz: [['How does David want his noodles?', 'Not too spicy', 'Very spicy', 'Cold'], ['How much does he pay?', '35 yuan', '53 yuan', '15 yuan']] },
    { id: 'pengyou', title: '新 朋友~Xīn péngyou', en: 'A new friend', place: '上海', decor: '🏙️ 🚇 👋', after: 'questions', cast: { A: ['小丽', 'f'], B: ['马克', 'm'] },
      lines: `A 你 好！你 叫 什么 名字？~Nǐ hǎo! Nǐ jiào shénme míngzi? = Hello! What's your name?
B 我 叫 马克。你 呢？~Wǒ jiào Mǎkè. Nǐ ne? = My name is Mark. And you?
A 我 叫 小丽。你 是 美国人 吗？~Wǒ jiào Xiǎolì. Nǐ shì Měiguórén ma? = I'm Xiaoli. Are you American?
B 不 是，我 是 加拿大人。~Bú shì, wǒ shì Jiānádàrén. = No, I'm Canadian.
A 你 的 中文 很 好！~Nǐ de Zhōngwén hěn hǎo! = Your Chinese is very good!
B 哪里 哪里，我 会 说 一点儿。~Nǎli nǎli, wǒ huì shuō yìdiǎnr. = Not at all, I can speak a little.
A 你 为什么 学 中文？~Nǐ wèishénme xué Zhōngwén? = Why are you learning Chinese?
B 因为 我 喜欢 中国 菜！~Yīnwèi wǒ xǐhuan Zhōngguó cài! = Because I like Chinese food!`,
      quiz: [['Where is Mark from?', 'Canada', 'The United States', 'China'], ['Why is he learning Chinese?', 'He likes the food', 'For work', 'His wife is Chinese']] },
  ],
  expressions: ['慢慢 来。~Mànmàn lái. = Come slowly. = Take your time.', '千里 之 行，始 于 足下。~Qiānlǐ zhī xíng, shǐ yú zúxià. = A journey of a thousand miles begins under your feet.', '活到老，学到老。~Huó dào lǎo, xué dào lǎo. = Live until old, learn until old. = You’re never too old to learn.'],
  channels: ['Mandarin Corner|A1–B2|Street interviews and lessons with characters and pinyin.', 'Grace Mandarin Chinese|A1–B2|Pronunciation and tones explained clearly.', 'Easy Mandarin|A2–B2|Street interviews in Taiwan with subtitles.'],
};
