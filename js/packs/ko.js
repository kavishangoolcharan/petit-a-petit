// Korean (polite -yo style). Romanization is worked out by rule from the Hangul. Format: see build.js.
export default {
  praise: ['잘했어요!', '좋아요!', '맞아요!', '최고예요!'], greet: ['안녕하세요!', '안녕하세요!'],
  unlock: {},
  extra: { 은: '(marks the topic, after a consonant)', 는: '(marks the topic, after a vowel)', 이: '(marks the subject); this', 가: '(marks the subject)', 을: '(marks the object, after a consonant)', 를: '(marks the object, after a vowel)', 에: 'to, at, in', 에서: 'at, in (where you do something); from', 하고: 'and, with', 도: 'also', 씨: 'Mr., Ms. (after a name)', 안: 'not', 좀: 'a bit; please (softens a request)', 저: 'I (polite)', 제: 'my (polite)' },
  lessons: [
    { id: 'hello', title: '안녕하세요!', en: 'Greetings and politeness',
      w: `안녕하세요|hello
안녕히 가세요|goodbye (to someone leaving)
안녕히 계세요|goodbye (when you leave)
감사합니다|thank you
아니에요|you're welcome, not at all; no, it isn't
죄송합니다|I'm sorry
저기요|excuse me (to get attention)
네|yes|adv
아니요|no|adv
반갑습니다|nice to meet you
이름|name|noun
괜찮아요|it's okay, I'm fine`,
      t: [{ h: 'Hello, and two goodbyes', p: 'Read the grey line for now; the alphabet comes next, and it takes one afternoon. Korean has a different goodbye for the person who **goes** and the one who **stays**.', ex: `안녕하세요! = Hello!
안녕히 가세요. = Goodbye. (you stay, they go)
안녕히 계세요. = Goodbye. (they stay, you go)`, tip: 'Close friends just say *안녕!* for both hi and bye.' },
      { h: 'Thank you and sorry', ex: `감사합니다. = Thank you.
아니에요. = You're welcome.
죄송합니다. = I'm sorry.
저기요! = Excuse me! (to a waiter or stranger)
괜찮아요. = It's okay.`, tip: 'Add a small bow of the head. It counts as much as the words.' },
      { h: 'Meeting someone', p: 'Endings in **-요** and **-니다** are polite. Use them with everyone except close friends and children.', ex: `이름이 뭐예요? = What's your name?
저는 안나예요. = I'm Anna.
반갑습니다. = Nice to meet you.` }],
      q: `? You are leaving a shop. You say to the owner: => 안녕히 계세요. || 안녕히 가세요. || 저기요. ## The owner stays, so 계세요.
? Call a waiter: => 저기요! || 네! || 반갑습니다!
? Someone says 감사합니다. You answer: => 아니에요. || 안녕하세요. || 이름이 뭐예요?` },
    { id: 'script1', title: '한글 1', en: 'Hangul, part 1: letters in blocks',
      w: `나|I, me (casual)|pron
너|you (casual)|pron
나무|tree|noun
나라|country|noun
어머니|mother|noun
아버지|father|noun
우유|milk|noun
아이|child|noun
오이|cucumber|noun
다리|leg; bridge|noun
고기|meat|noun
모자|hat|noun`,
      t: [{ h: 'The smartest alphabet in the world', p: 'King Sejong designed Hangul in 1443 so that anyone could learn to read. Letters are stacked into **blocks**, one per syllable: ㄴ + ㅏ = **나** (na).', tb: `*block|made of|sound
나|ㄴ + ㅏ|n + a
너|ㄴ + ㅓ|n + eo
노|ㄴ + ㅗ|n + o
누|ㄴ + ㅜ|n + u`, tip: 'Tall vowels (ㅏ ㅓ ㅣ) go to the right of the consonant. Flat vowels (ㅗ ㅜ ㅡ) go underneath.' },
      { h: 'Six vowels', tb: `letter|sound|*example
ㅏ|a, as in “father”|아
ㅓ|“uh”, mouth open, as in “son” (written eo)|어
ㅗ|o, lips round, as in “go”|오
ㅜ|oo, as in “food”|우
ㅡ|“uh” with flat, smiling lips (written eu)|으
ㅣ|ee, as in “see”|이`, p: 'A vowel never stands alone: a silent **ㅇ** holds its place. One more short stroke adds a “y”: ㅑ ya, ㅕ yeo, ㅛ yo, ㅠ yu.' },
      { h: 'Six consonants', p: 'Several letters are drawings of your mouth or tongue: ㄴ is the tongue touching the top, ㅁ is closed lips.', tb: `letter|sound|*example
ㄱ|g, or k at the start|고기
ㄴ|n|나무
ㄷ|d, or t at the start|다리
ㄹ|between r and l|나라
ㅁ|m|모자
ㅂ|b, or p at the start|아버지` }],
      q: `? Which block says “na”? => 나 || 너 || 노
? Which word is “nara” (country)? => 나라 || 나무 || 다리
e In *아*, the ㅇ is… => silent || ng || o
? Which block says “mo”? => 모 || 마 || 무` },
    { id: 'script2', title: '한글 2', en: 'Hangul, part 2: bottoms and doubles',
      w: `한국|Korea|noun
사람|person|noun
집|house, home|noun
물|water|noun
밥|cooked rice; meal|noun
책|book|noun
친구|friend|noun
커피|coffee|noun
학교|school|noun
김치|kimchi|noun
빵|bread|noun
꽃|flower|noun`,
      t: [{ h: 'The rest of the consonants', p: 'An extra stroke means an extra puff of air: ㄱ → **ㅋ**, ㄷ → **ㅌ**, ㅂ → **ㅍ**, ㅈ → **ㅊ**.', tb: `letter|sound|*example
ㅅ|s (sh before ㅣ)|사람
ㅈ|j|집
ㅊ|ch, with air|친구
ㅋ|k, with air|커피
ㅌ|t, with air|토마토
ㅍ|p, with air|피자
ㅎ|h|한국` },
      { h: 'A consonant underneath', p: 'A third letter at the bottom closes the syllable. There, **ㅇ** is no longer silent: it is **ng**.', tb: `*block|made of|sound
집|ㅈ + ㅣ + ㅂ|jip
물|ㅁ + ㅜ + ㄹ|mul
빵|ㅃ + ㅏ + ㅇ|ppang
한|ㅎ + ㅏ + ㄴ|han`, tip: 'At the bottom ㅅ, ㅈ, ㅊ, ㅌ all sound like a stopped **t**: *꽃* is “kkot”.' },
      { h: 'Doubles and vowel teams', p: 'Doubled letters (ㄲ ㄸ ㅃ ㅆ ㅉ) are tight, with no air. Two vowels can also combine.', tb: `letter|sound|*example
ㅐ, ㅔ|e, as in “bet”|책
ㅘ|wa|과자
ㅝ|wo|뭐
ㅢ|ui|의사` }],
      q: `? Which word is “mul” (water)? => 물 || 밥 || 집
e In *빵*, the bottom ㅇ sounds like… => ng || nothing || n
e An extra stroke on a consonant means… => more air || a longer vowel || a question
t “book” in Hangul or Latin letters: => 책` },
    { id: 'be', title: '저는 학생이에요', en: 'To be: 이에요 and 예요',
      w: `저|I, me (polite)|pron
학생|student|noun
선생님|teacher|noun
회사원|office worker|noun
의사|doctor|noun
한국 사람|Korean person|noun
캐나다 사람|Canadian person|noun
이거|this (thing)|pron
그거|that (thing)|pron
뭐|what|pron
누구|who|pron
우리|we, our|pron`,
      t: [{ h: 'X is Y', p: 'The verb comes at the **end**: *이에요* after a consonant, *예요* after a vowel. It is the same for every person.', ex: `저는 학생이에요. = I'm a student.
안나는 의사예요. = Anna is a doctor.
캐나다 사람이에요. = I'm Canadian.`, tip: '*은* (after a consonant) and *는* (after a vowel) mark the topic: “as for me…”. Koreans drop “I” and “you” whenever they can.' },
      { h: 'Questions, and “is not”', p: 'A question has the same words with a rising voice. “Is not” is *이 / 가 아니에요*.', ex: `한국 사람이에요? = Are you Korean?
네, 한국 사람이에요. = Yes, I'm Korean.
학생이 아니에요. = I'm not a student.` },
      { h: 'This and that', ex: `이거 뭐예요? = What is this?
그거는 책이에요. = That's a book.
누구예요? = Who is it?
우리 집이에요. = It's my house. (literally “our house”)`, tip: 'Koreans say *우리* (our) for things they share: *우리 엄마* is “my mom”.' }],
      q: `? “I'm a student.” => 저는 학생이에요. || 저는 학생예요. || 학생이에요 저는 안. ## 학생 ends in a consonant: 이에요.
? “What is this?” => 이거 뭐예요? || 이거 누구예요? || 이거 책이에요.
? “I'm not a doctor.” => 의사가 아니에요. || 의사예요. || 안 의사예요 저.
? 안나___ 의사예요. => 는 || 은 || 을` },
    { id: 'numbers', title: '하나 둘 셋', en: 'Two sets of numbers, prices and counting',
      w: `하나|one (counting)|num
둘|two (counting)|num
셋|three (counting)|num
일|one (Sino-Korean)|num
이|two (Sino-Korean)|num
삼|three (Sino-Korean)|num
십|ten (Sino-Korean)|num
백|hundred|num
천|thousand|num
만|ten thousand|num
원|won (Korean money)|noun
얼마|how much|pron
개|(counter for things)|noun`,
      t: [{ h: 'Two sets of numbers', p: 'Korean numbers **count** things, age and hours. Sino-Korean numbers are for **money**, dates, minutes and phone numbers.', tb: `|*Korean|*Sino-Korean
1|하나|일
2|둘|이
3|셋|삼
4|넷|사
5|다섯|오
6|여섯|육
7|일곱|칠
8|여덟|팔
9|아홉|구
10|열|십` },
      { h: 'Money', p: 'Build Sino-Korean numbers by stacking: 이십 = 20, 삼백 = 300. Prices count in ten-thousands (만).', tb: `|*
20|이십
100|백
1,000|천
5,000|오천
10,000|만
35,000|삼만 오천`, ex: `이거 얼마예요? = How much is this?
오천 원이에요. = It's 5,000 won.` },
      { h: 'Counting things', p: 'Noun + number + counter. Before a counter, 하나 둘 셋 넷 shorten to *한, 두, 세, 네*.', ex: `커피 두 잔 주세요. = Two coffees, please.
물 한 병 주세요. = One bottle of water, please.
친구 세 명이 있어요. = I have three friends.
저는 서른 살이에요. = I'm thirty years old.`, tip: 'Useful counters: *개* things, *명* people, *잔* cups, *병* bottles, *살* years of age.' }],
      q: `? For prices, “five thousand won”: => 오천 원 || 다섯천 원 || 천오 원
? “Two coffees, please.” => 커피 두 잔 주세요. || 커피 이 잔 주세요. || 커피 둘 개예요.
e *삼십* = => 30 || 13 || 3
? “How much is this?” => 이거 얼마예요? || 이거 뭐예요? || 이거 누구예요?` },
    { id: 'verbs', title: '한국어를 공부해요', en: 'Verbs come last',
      w: `먹어요|to eat (I eat)|v
마셔요|to drink (I drink)|v
봐요|to see, to watch (I see)|v
읽어요|to read (I read)|v
말해요|to speak (I speak)|v
공부해요|to study (I study)|v
일해요|to work (I work)|v
살아요|to live (I live)|v
한국어|Korean (language)|noun
영어|English (language)|noun
매일|every day|adv
조금|a little|adv`,
      t: [{ h: 'Object + verb', p: 'The verb always comes last. The object takes *을* (after a consonant) or *를* (after a vowel), though people often drop it in speech.', ex: `밥을 먹어요. = I eat rice. / I'm having a meal.
커피를 마셔요. = I drink coffee.
책을 읽어요. = I read a book.
한국어를 공부해요. = I study Korean.` },
      { h: 'One form for everyone', p: 'The **-요** form doesn\'t change with the person, and covers “I eat” and “I\'m eating”. In the dictionary, verbs end in *-다*.', tb: `*dictionary|*polite|meaning
먹다|먹어요|eat
가다|가요|go
마시다|마셔요|drink
하다|해요|do`, tip: 'Hundreds of verbs are simply a noun + *해요* (do): *공부해요* (do study), *일해요* (do work).' },
      { h: 'Where and when', p: '*에서* marks where something happens, *에* where you live or when.', ex: `집에서 일해요. = I work at home.
토론토에 살아요. = I live in Toronto.
매일 운동해요. = I exercise every day.
한국어를 조금 해요. = I speak a little Korean.` }],
      q: `? “I drink coffee.” => 커피를 마셔요. || 마셔요 커피를. || 커피는 마셔 를. ## The verb comes last.
? 책___ 읽어요. => 을 || 를 || 은 ## 책 ends in a consonant.
e *가다* is… => the dictionary form of “go” || “I go”, polite || “let's go”
t “I study” (polite): => 공부해요` },
    { id: 'questions', title: '뭐 해요?', en: 'Questions, “not” and liking things',
      w: `어디|where|pron
언제|when|adv
왜|why|adv
어떻게|how|adv
안|not|adv
못|can't|adv
좋아해요|to like (I like)|v
알아요|to know (I know)|v
몰라요|I don't know|v
그리고|and, and then|conj
하지만|but|conj
천천히|slowly|adv
다시|again|adv`,
      t: [{ h: 'Question words stay in place', ex: `뭐 해요? = What are you doing?
화장실이 어디예요? = Where is the washroom?
언제 가요? = When are you going?
왜 한국어를 공부해요? = Why are you studying Korean?
한국을 좋아해요. = I like Korea.` },
      { h: 'Not and can\'t', p: 'Put *안* (not) or *못* (can\'t) right before the verb. With *-해요* verbs it goes before *해요*.', ex: `고기를 안 먹어요. = I don't eat meat.
오늘 일 안 해요. = I'm not working today.
한국어를 못 해요. = I can't speak Korean.` },
      { h: 'Survival phrases', ex: `몰라요. = I don't know.
이해 못 했어요. = I didn't understand.
다시 말해 주세요. = Please say it again.
천천히 말해 주세요. = Please speak slowly.
영어 할 수 있어요? = Can you speak English?` }],
      q: `? “I don't eat meat.” => 고기를 안 먹어요. || 안 고기를 먹어요. || 고기를 먹어요 안.
? “Where is the washroom?” => 화장실이 어디예요? || 화장실이 언제예요? || 화장실이 누구예요?
? “Please speak slowly.” => 천천히 말해 주세요. || 다시 말해 주세요. || 많이 말해 주세요.
e *왜* means… => why || when || how` },
    { id: 'food', title: '맛있어요!', en: 'Food and ordering',
      w: `주세요|please give me|v
음식|food|noun
비빔밥|bibimbap (rice with vegetables)|noun
불고기|grilled marinated beef|noun
라면|ramyeon, instant noodles|noun
맥주|beer|noun
차|tea; car|noun
메뉴|menu|noun
맛있어요|it's delicious|adj
매워요|it's spicy|adj
계산|payment, the bill|noun
식당|restaurant|noun`,
      t: [{ h: 'Ordering', p: 'Name it + *주세요*. That is the whole trick.', ex: `비빔밥 주세요. = Bibimbap, please.
메뉴 좀 주세요. = The menu, please.
맥주 두 병 주세요. = Two bottles of beer, please.
계산해 주세요. = The bill, please.`, tip: 'Side dishes (*반찬*) and water are free, and refills too. No tipping.' },
      { h: 'Likes and limits', ex: `이거 매워요? = Is this spicy?
안 맵게 해 주세요. = Not spicy, please.
매운 음식을 좋아해요. = I like spicy food.
고기를 못 먹어요. = I can't eat meat.` },
      { h: 'At the table', ex: `잘 먹겠습니다! = (said before eating: “I will eat well”)
맛있어요! = It's delicious!
잘 먹었습니다. = Thank you for the meal. (after eating)
건배! = Cheers!`, tip: 'Wait for the oldest person to start eating, and pour drinks for others, not for yourself.' }],
      q: `? Order bibimbap: => 비빔밥 주세요. || 비빔밥이에요? || 비빔밥 안녕.
? “Is this spicy?” => 이거 매워요? || 이거 맛있어요. || 이거 얼마예요?
? Before you start eating: => 잘 먹겠습니다! || 잘 먹었습니다. || 안녕히 가세요.` },
    { id: 'go', title: '어디에 가요?', en: 'Going places and asking the way',
      w: `가요|to go (I go)|v
와요|to come (I come)|v
역|station|noun
공항|airport|noun
지하철|subway|noun
버스|bus|noun
가게|store, shop|noun
화장실|washroom, toilet|noun
왼쪽|left side|noun
오른쪽|right side|noun
있어요|there is; I have|v
없어요|there isn't; I don't have|v
멀어요|it's far|adj`,
      t: [{ h: 'Going to: 에', p: 'Destination + *에* + *가요*. The means of transport takes *로* (or *으로*).', ex: `서울에 가요. = I'm going to Seoul.
지하철로 가요. = I'm going by subway.
어디에 가요? = Where are you going?
집에 가요. = I'm going home.` },
      { h: '있어요 and 없어요', p: 'These two cover “there is”, “I have”, and their opposites.', ex: `역이 있어요. = There's a station.
시간이 없어요. = I don't have time.
한국 친구가 있어요. = I have a Korean friend.
와이파이 있어요? = Do you have Wi-Fi?` },
      { h: 'Finding your way', ex: `저기요, 지하철역이 어디에 있어요? = Excuse me, where is the subway station?
왼쪽으로 가세요. = Go left.
쭉 가세요. = Go straight.
멀어요? = Is it far?
아니요, 가까워요. = No, it's close.` }],
      q: `? “I'm going to Seoul.” => 서울에 가요. || 서울을 먹어요. || 가요 서울에서.
? “I don't have time.” => 시간이 없어요. || 시간이 있어요. || 시간이 아니에요.
e *오른쪽* is… => the right side || the left side || straight ahead
? “I'm going by subway.” => 지하철로 가요. || 지하철이 가요. || 지하철을 있어요.` },
    { id: 'time', title: '몇 시예요?', en: 'Time, days and making plans',
      w: `오늘|today|adv
내일|tomorrow|adv
어제|yesterday|adv
지금|now|adv
시|o'clock|noun
분|minute|noun
반|half|noun
아침|morning; breakfast|noun
저녁|evening; dinner|noun
월요일|Monday|noun
금요일|Friday|noun
토요일|Saturday|noun
일요일|Sunday|noun
같이|together|adv`,
      t: [{ h: 'What time is it?', p: 'Hours use **Korean** numbers, minutes use **Sino-Korean** ones.', ex: `지금 몇 시예요? = What time is it now?
세 시예요. = It's three o'clock.
여덟 시 반이에요. = It's half past eight.
열 시 이십 분이에요. = It's 10:20.` },
      { h: 'The days', p: 'All end in *요일*. Add *에* for “on”.', tb: `*Korean|English
월요일|Monday
화요일|Tuesday
수요일|Wednesday
목요일|Thursday
금요일|Friday
토요일|Saturday
일요일|Sunday`, ex: `월요일에 일해요. = I work on Monday.` },
      { h: 'Let\'s do it together', p: '*-(으)ㄹ까요?* means “shall we?” and *-(으)ㄹ 거예요* is the future.', ex: `같이 먹을까요? = Shall we eat together?
좋아요, 같이 가요! = Great, let's go together!
내일 뭐 할 거예요? = What are you going to do tomorrow?
영화를 볼 거예요. = I'm going to watch a movie.` }],
      q: `? “It's three o'clock.” => 세 시예요. || 삼 시예요. || 셋 분이에요. ## Hours use Korean numbers: 세.
e *여덟 시 반* is… => 8:30 || 8:00 || 7:30
? “Shall we eat together?” => 같이 먹을까요? || 같이 먹었어요. || 안 먹어요.
e *어제* means… => yesterday || today || tomorrow` },
    { id: 'past', title: '어제 뭐 했어요?', en: 'Talking about the past',
      w: `했어요|did|v
갔어요|went|v
먹었어요|ate|v
봤어요|saw, watched|v
샀어요|bought|v
만났어요|met|v
영화|movie|noun
주말|weekend|noun
정말|really|adv
많이|a lot|adv
그래서|so, therefore|conj
재미있어요|it's fun, interesting|adj`,
      t: [{ h: 'Add -ㅆ어요', p: 'Take the polite form, and the past is the same vowel with **ㅆ** underneath + *어요*.', tb: `*now|*past|meaning
가요|갔어요|went
먹어요|먹었어요|ate
해요|했어요|did
봐요|봤어요|saw
마셔요|마셨어요|drank` },
      { h: 'Was and were', p: '*이에요 / 예요* becomes *이었어요 / 였어요*, and adjectives follow the same rule.', ex: `학생이었어요. = I was a student.
영화가 재미있었어요. = The movie was fun.
정말 맛있었어요! = It was really delicious!` },
      { h: 'Telling someone about your day', ex: `어제 뭐 했어요? = What did you do yesterday?
친구를 만났어요. = I met a friend.
같이 영화를 봤어요. = We watched a movie together.
그리고 불고기를 먹었어요. = And we ate bulgogi.
주말에 일 안 했어요. = I didn't work on the weekend.` }],
      q: `? “What did you do yesterday?” => 어제 뭐 했어요? || 내일 뭐 해요? || 어제 뭐예요?
? Past of 먹어요: => 먹었어요 || 먹아요 || 먹을까요
? “I met a friend.” => 친구를 만났어요. || 친구를 만나요. || 친구가 만날까요.
t Past of 가요: => 갔어요` },
    { id: 'family', title: '우리 가족', en: 'Family and describing things',
      w: `가족|family|noun
엄마|mom|noun
아빠|dad|noun
오빠|older brother (said by a woman)|noun
형|older brother (said by a man)|noun
언니|older sister (said by a woman)|noun
누나|older sister (said by a man)|noun
동생|younger brother or sister|noun
커요|it's big|adj
작아요|it's small|adj
예뻐요|it's pretty|adj
비싸요|it's expensive|adj
추워요|it's cold (weather)|adj`,
      t: [{ h: 'Family words depend on you', p: 'For an older brother or sister, the word changes with **your** gender. Koreans also use these words for close older friends.', tb: `|*a woman says|*a man says
older brother|오빠|형
older sister|언니|누나
younger sibling|동생|동생`, ex: `우리 가족은 네 명이에요. = There are four people in my family.
동생이 있어요? = Do you have a younger brother or sister?` },
      { h: 'Adjectives act like verbs', p: 'They come last and take the same endings. No “to be” needed.', ex: `집이 커요. = The house is big.
이 가방은 비싸요. = This bag is expensive.
오늘 추워요. = It's cold today.
꽃이 예뻐요. = The flowers are pretty.` },
      { h: 'Before a noun', p: 'Before a noun, adjectives end in **-ㄴ** or **-은**. *너무* means too, *더* means more.', ex: `큰 집이에요. = It's a big house.
작은 가게예요. = It's a small shop.
너무 비싸요! = It's too expensive!
서울이 더 추워요. = Seoul is colder.` }],
      q: `? A woman's older brother: => 오빠 || 형 || 누나
? “The house is big.” => 집이 커요. || 집이 작아요. || 커요 집 이에요.
? “a small shop” => 작은 가게 || 작아요 가게 || 가게 작은
? “It's too expensive!” => 너무 비싸요! || 너무 추워요! || 안 비싸요!` },
  ],
  scenes: [
    { id: 'sikdang', title: '식당에서', en: 'At the restaurant', place: '서울', decor: '🍲 🥢 🏮', after: 'food', cast: { A: ['직원', 'f'], B: ['제임스', 'm'] },
      lines: `A 어서 오세요! 몇 분이세요? = Welcome! How many people?
B 한 명이에요. 메뉴 좀 주세요. = Just one. The menu, please.
A 네, 여기 있어요. = Yes, here it is.
B 비빔밥 매워요? = Is the bibimbap spicy?
A 아니요, 안 매워요. = No, it's not spicy.
B 그럼 비빔밥 하나 주세요. 물도 주세요. = Then one bibimbap, please. Water too, please.
A 네, 만 원이에요. = Sure, it's 10,000 won.
B 잘 먹겠습니다! 정말 맛있어요! = Thanks for the food! It's really delicious!`,
      quiz: [['Is the bibimbap spicy?', 'No', 'Yes, very', 'A little'], ['How much does it cost?', '10,000 won', '1,000 won', '5,000 won']] },
    { id: 'chingu', title: '새 친구', en: 'A new friend', place: '부산', decor: '🌊 🚇 ☕', after: 'questions', cast: { A: ['민지', 'f'], B: ['에밀리', 'f'] },
      lines: `A 안녕하세요! 저는 민지예요. 이름이 뭐예요? = Hello! I'm Minji. What's your name?
B 저는 에밀리예요. 반갑습니다. = I'm Emily. Nice to meet you.
A 미국 사람이에요? = Are you American?
B 아니요, 캐나다 사람이에요. = No, I'm Canadian.
A 한국어를 정말 잘해요! = You speak Korean really well!
B 아니에요, 조금만 해요. 매일 공부해요. = Not at all, only a little. I study every day.
A 한국 음식을 좋아해요? = Do you like Korean food?
B 네, 김치를 정말 좋아해요! = Yes, I really like kimchi!`,
      quiz: [['Where is Emily from?', 'Canada', 'The United States', 'Korea'], ['What does she really like?', 'Kimchi', 'Coffee', 'Movies']] },
  ],
  expressions: ['시작이 반이다. = Starting is half. = Well begun is half done.', '천 리 길도 한 걸음부터. = Even a thousand-ri road starts with one step.', '티끌 모아 태산. = Gather dust to make a great mountain. = Little by little adds up.', '늦더라도 안 하는 것보다 낫다. = Better late than never.'],
  channels: ['Talk To Me In Korean|A1–B2|The best-known lessons, from Hangul up.', 'Go! Billy Korean|A1–B1|Friendly, thorough grammar for English speakers.', 'Easy Korean|A2–B2|Street interviews with subtitles.'],
};
