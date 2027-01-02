// Norwegian, levels 3 to 5 (A2 to B1). Same format as no.js; see build.js.
export const MID = [
  // ---------------------------------------------------------------- Level 3 · A2
  { id: 'perfect', title: 'Har du noen gang…?', en: 'What you have done',
    w: `allerede|already|adv
ennå|yet, still|adv|enda
noen gang|ever|adv
nettopp|just (a moment ago)|adv
besøke|to visit|v
finne|to find|v
glemme|to forget|v
lese|to read|v
skrive|to write|v
møte|to meet|v
nøkkel|key|m
brev|letter|n
nordlys|northern lights|n`,
    t: [{ h: 'Have done: har + participle', p: `Use *har* and the participle, the same for every person. It is for things that matter now, without saying when they happened.`, tb: `*infinitive|*past|*have done
å snakke|snakket|har snakket
å lese|leste|har lest
å bo|bodde|har bodd
å skrive|skrev|har skrevet
å finne|fant|har funnet
å være|var|har vært
å gå|gikk|har gått`, tip: `Regular participles are usually the past without its last **-e**: *leste* gives *har lest*, and *bodde* gives *har bodd*. Verbs in **-et** keep it: *har snakket*.` },
    { h: 'Past or perfect?', p: `A finished time (*i går*, *i fjor*) takes the simple past. No time at all, or a period that is still going on, takes *har*.`, ex: `Jeg har lest boka. = I have read the book.
Jeg leste boka i går. = I read the book yesterday.
Vi har bodd her i ti år. = We have lived here for ten years.
Har du funnet nøkkelen? = Have you found the key?` },
    { h: 'Ever, already, not yet', ex: `Har du noen gang vært i Norge? = Have you ever been to Norway?
Nei, ikke ennå. = No, not yet.
Jeg har allerede spist. = I've already eaten.
Hun har nettopp gått. = She has just left.
Jeg har aldri sett nordlyset. = I've never seen the northern lights.` }],
    q: `? “I have read the book.” => Jeg har lest boka. || Jeg har leste boka. || Jeg har lese boka.
? Jeg ___ en god film i går. => så || har sett || har så ## *I går* is a finished time, so use the simple past.
? “Have you ever been to Norway?” => Har du noen gang vært i Norge? || Har du noen gang var i Norge? || Er du noen gang vært i Norge?
t jeg har ___ (skrive) => skrevet
t vi har ___ (bo) => bodd` },

  { id: 'reflexive', title: 'Jeg gleder meg', en: 'Me, him, them and “myself” verbs',
    w: `glede seg|to look forward to something|v
kose seg|to have a nice time|v
skynde seg|to hurry|v
føle seg|to feel|v
sette seg|to sit down|v
legge seg|to go to bed|v
vaske seg|to wash yourself|v
kle på seg|to get dressed|v
forsinket|late, delayed|adj
sliten|worn out, tired|adj
ham|him|pron|han
henne|her|pron
dem|them|pron`,
    t: [{ h: 'Me, you, him, her', p: 'These are the forms you use after a verb or a preposition.', tb: `*subject|*object|English
jeg|meg|me
du|deg|you
han|ham, han|him
hun|henne|her
vi|oss|us
dere|dere|you (several people)
de|dem|them`, ex: `Jeg ser deg. = I see you.
Kan du hjelpe meg? = Can you help me?` },
    { h: 'Verbs with “myself”', p: `Many Norwegian verbs need *meg*, *deg*, *seg*, *oss* or *dere* where English has nothing. *seg* goes with *han*, *hun* and *de*.`, tb: `*|English
jeg gleder meg|I'm looking forward to it
du gleder deg|you're looking forward to it
hun gleder seg|she's looking forward to it
vi gleder oss|we're looking forward to it
dere gleder dere|you're all looking forward to it
de gleder seg|they're looking forward to it` },
    { h: 'Every day', ex: `Jeg gleder meg til helgen. = I'm looking forward to the weekend.
Skynd deg, vi er forsinket! = Hurry up, we're late!
Vi koste oss på hytta. = We had a lovely time at the cabin.
Hun føler seg sliten. = She feels worn out.
Sett deg! = Sit down!
Barna har kledd på seg. = The children have got dressed.`, tip: `*å kose seg* is the verb behind *koselig*: being warm, relaxed and happy together, often with coffee and candles.` }],
    q: `? Vi gleder ___ til ferien. => oss || seg || vi
? Hun legger ___ klokka elleve. => seg || henne || hun ## *henne* would mean another woman.
? “Can you help me?” => Kan du hjelpe meg? || Kan du hjelpe jeg? || Kan du hjelpe min?
e *Skynd deg!* means… => Hurry up! || Sit down! || Enjoy yourself!
t jeg gleder ___ => meg` },

  { id: 'sin', title: 'Sin eller hans?', en: 'His own, her own, and family',
    w: `kjæreste|boyfriend or girlfriend|m
kone|wife|f
ektemann|husband|m|mann
foreldre|parents|noun
besteforeldre|grandparents|noun
onkel|uncle|m
tante|aunt|f
fetter|cousin (male)|m|kusine
kusine|cousin (female)|f|fetter
nabo|neighbour|m
egen/eget|own|adj
sammen|together|adv
gift|married|adj
ringe|to call, to phone|v`,
    t: [{ h: 'His own, or someone else’s?', p: `Norwegian separates “his own” from “his, another man’s”. If the owner is the **subject** of the sentence, use *sin*.`, ex: `Per vasker bilen sin. = Per washes his (own) car.
Per vasker bilen hans. = Per washes his (another man's) car.
Anna besøker moren sin. = Anna visits her (own) mother.
De elsker barna sine. = They love their (own) children.` },
    { h: 'Sin agrees with the thing owned', tb: `gender|*his, her or their own|English
masculine|bilen sin|own car
feminine|kona si|own wife
neuter|huset sitt|own house
plural|barna sine|own children`, tip: `*sin* can never be part of the subject: say *Moren hans bor i Bergen*, never “moren sin bor”.` },
    { h: 'Whose is it?', p: `With names, add **-s** without an apostrophe, or use *til*.`, ex: `Annas bror heter Jon. = Anna's brother is called Jon.
Det er broren til Anna. = That's Anna's brother.
Onkelen min er gift med en lærer. = My uncle is married to a teacher.
Hun har sitt eget firma. = She has her own company.
Jeg ringer foreldrene mine hver søndag. = I call my parents every Sunday.` }],
    q: `? Kari elsker mannen ___. (her own husband) => sin || hennes || si ## The owner is the subject, so *sin*.
? Lars liker huset ___. (his own house) => sitt || sin || hans
? ___ bor i Oslo. (His mother) => Moren hans || Moren sin || Sin mor
? “Anna's brother” => Annas bror || Anna's bror || Anna bror
e *Han snakker med kona hans* means he is talking to… => another man's wife || his own wife || his mother` },

  { id: 'compare', title: 'Større og best', en: 'Comparing things',
    w: `billig|cheap|adj
dyr/dyrt|expensive|adj
varm/varmt|warm, hot|adj
kald/kaldt|cold|adj
rask/raskt|fast|adj
enn|than|conj
bedre|better|adj
best|best|adj
verre|worse|adj|dårligere
eldre|older|adj
yngre|younger|adj
mer|more|adv
flere|several, more|adj
høy/høyt|tall, high; loud|adj`,
    t: [{ h: 'Add -ere and -est', p: `Words in **-ig** only add **-st** for “most”.`, tb: `*basic|*more|*most
kald|kaldere|kaldest
rask|raskere|raskest
fin|finere|finest
billig|billigere|billigst`, ex: `Bussen er billigere enn toget. = The bus is cheaper than the train.
Januar er den kaldeste måneden. = January is the coldest month.` },
    { h: 'The irregular ones', tb: `*basic|*more|*most
god, bra|bedre|best
dårlig|verre, dårligere|verst, dårligst
stor|større|størst
liten|mindre|minst
gammel|eldre|eldst
ung|yngre|yngst
mye|mer|mest
mange|flere|flest` },
    { h: 'Mer, mest and as … as', p: `Long adjectives, and those in **-ende**, use *mer* and *mest*. For “as … as”, use *like* and *som*.`, ex: `Denne boka er mer interessant. = This book is more interesting.
Det var den mest spennende filmen i år. = It was the most exciting film this year.
Søsteren min er like høy som meg. = My sister is as tall as me.
Jo før, jo bedre. = The sooner, the better.
Hun er yngre enn broren sin. = She is younger than her brother.` }],
    q: `? Oslo er ___ enn Bergen. (stor) => større || storere || mer stor
? “My sister is as tall as me.” => Søsteren min er like høy som meg. || Søsteren min er høyere som meg. || Søsteren min er like høy enn meg.
? Dette er den ___ filmen. (most exciting) => mest spennende || spennendest || mer spennende
t The opposite of *best*: => verst || dårligst
t «gammel», comparative (older): => eldre` },

  { id: 'modals', title: 'Kan, vil, må, bør', en: 'Can, want to, must, should',
    w: `kunne|can, to be able to|v
ville|to want to|v
måtte|must, to have to|v
burde|should, ought to|v
få lov til|to be allowed to|v
trenge|to need|v
prøve|to try|v
hjelpe|to help|v
vente|to wait|v
låne|to borrow, to lend|v
begynne|to begin, to start|v|starte
slutte|to stop, to quit|v|stoppe
pause|break|m`,
    t: [{ h: 'Six little verbs', p: 'After these verbs the next verb is a plain infinitive, **without å**.', tb: `*infinitive|*present|*past|meaning
kunne|kan|kunne|can, could
ville|vil|ville|want to, would
skulle|skal|skulle|going to, should
måtte|må|måtte|must, had to
burde|bør|burde|ought to
få|får|fikk|may, be allowed to`, ex: `Kan jeg låne en penn? = Can I borrow a pen?
Vi må vente litt. = We have to wait a bit.` },
    { h: 'Advice, permission, obligation', ex: `Du bør ta en pause. = You should take a break.
Du må ikke røyke her. = You must not smoke here.
Du trenger ikke å komme. = You don't have to come.
Får vi lov til å parkere her? = Are we allowed to park here?`, tip: `*Du må ikke* normally means “you must **not**”. For “you don’t have to”, the safe choice is *du trenger ikke*.` },
    { h: 'In the past', ex: `Jeg kunne ikke sove. = I couldn't sleep.
Hun måtte jobbe i går. = She had to work yesterday.
Han ville ikke vente. = He didn't want to wait.
Du skulle ha ringt meg! = You should have called me!
Jeg har sluttet å røyke. = I've quit smoking.` }],
    q: `? “We have to wait.” => Vi må vente. || Vi må å vente. || Vi må venter. ## No *å* after a modal verb.
? Tell a friend they don't have to come: => Du trenger ikke å komme. || Du må ikke komme. || Du kan ikke komme.
? Jeg var syk og ___ ikke sove. (couldn't) => kunne || kan || måtte
? “You should take a break.” => Du bør ta en pause. || Du bør å ta en pause. || Du burde tatt en pause i går.
t Past of «må»: => måtte` },

  { id: 'doctor', title: 'Hos legen', en: 'Body and health',
    w: `lege|doctor|m
hode|head|n
hals|throat, neck|m
mage|stomach|m
rygg|back|m
hånd|hand|f
fot|foot|m
syk/sykt|sick, ill|adj
frisk|healthy, well|adj
feber|fever|m
forkjølet|having a cold|adj
resept|prescription|m
time|hour; appointment; class|m
apotek|pharmacy|n`,
    t: [{ h: 'Where does it hurt?', p: `Say *Jeg har vondt i* and then the body part, with “the”.`, ex: `Jeg har vondt i hodet. = I have a headache.
Hvor har du vondt? = Where does it hurt?
Jeg har vondt i halsen. = I have a sore throat.
Ryggen min er stiv. = My back is stiff.`, tip: `Norwegian often uses “the” with the body: *Jeg vasker hendene* is “I wash my hands”.` },
    { h: 'At the doctor’s', ex: `Jeg vil gjerne bestille en time. = I'd like to make an appointment.
Hvor lenge har du vært syk? = How long have you been sick?
Jeg har hatt feber i tre dager. = I've had a fever for three days.
Ta to tabletter om dagen. = Take two tablets a day.
God bedring! = Get well soon!` },
    { h: 'Body parts with odd plurals', tb: `*one|*several|*the …s
en fot|føtter|føttene
ei hånd|hender|hendene
en tann|tenner|tennene
et øye|øyne|øynene
et kne|knær|knærne`, tip: 'In Norway, call 113 for an ambulance and 116 117 for a doctor outside office hours.' }],
    q: `? “I have a headache.” => Jeg har vondt i hodet. || Jeg er vondt i hodet. || Jeg har vondt på hode.
? Make an appointment: => Jeg vil gjerne bestille en time. || Jeg vil gjerne kjøpe en klokke. || Jeg vil gjerne være lege.
? To someone who is sick, say: => God bedring! || God appetitt! || God tur!
? “two feet” => to føtter || to foter || to fot
t to ___ (en hånd) => hender` },

  { id: 'place', title: 'Hjem og hjemme', en: 'At home, and where things are',
    w: `kjøkken|kitchen|n
stue|living room|f
soverom|bedroom|n
bad|bathroom|n
seng|bed|f
vindu|window|n
dør|door|f
etasje|floor, storey|m
hage|garden, yard|m
hjem|home (going there)|adv
hjemme|at home|adv
flytte|to move|v
ligge|to lie, to be located|v
stå|to stand|v`,
    t: [{ h: 'Going there or being there?', p: 'Place words come in pairs: a short one for **movement** and a longer one for **being there**.', tb: `*going|*being there|English
hjem|hjemme|home
ut|ute|out
inn|inne|in
opp|oppe|up
ned|nede|down
bort|borte|away
hit|her|here
dit|der|there`, ex: `Jeg går hjem nå. = I'm going home now.
Jeg er hjemme. = I'm at home.
Kom inn! = Come in!
Barna leker ute. = The children are playing outside.` },
    { h: 'Lying, standing, sitting', p: 'Norwegian often says how something is placed where English just says “is”.', ex: `Boka ligger på bordet. = The book is on the table.
Bilen står i garasjen. = The car is in the garage.
Bergen ligger på Vestlandet. = Bergen is in western Norway.
Jeg sitter og leser. = I'm reading.`, tip: `*sitter og*, *står og* or *ligger og* plus a verb is the natural way to say that something is going on right now.` },
    { h: 'A home', ex: `Vi bor i tredje etasje. = We live on the third floor.
Leiligheten har to soverom. = The apartment has two bedrooms.
Vi har nettopp flyttet hit. = We have just moved here.` }],
    q: `? Nå går jeg ___. (home) => hjem || hjemme || til hjemme ## Movement takes the short form.
? Er du ___? (at home) => hjemme || hjem || i hjem
? The book is on the table: => Boka ligger på bordet. || Boka går på bordet. || Boka legger på bordet.
? Kom ___! (here) => hit || her || der
e *Han står og venter* means… => He's waiting || He stood up || He stopped waiting` },

  { id: 'duration', title: 'I ti år', en: 'For, in, ago: talking about time',
    w: `måned|month|m
sommer|summer|m
vinter|winter|m
høst|fall, autumn|m
vår|spring|m
ferie|vacation, holiday|m
helg|weekend|f
jul|Christmas|f
bursdag|birthday|m
siden|since; ago|prep
snart|soon|adv
lenge|for a long time|adv
minutt|minute|n`,
    t: [{ h: 'How long, when, how long ago', tb: `*phrase|what it says|English
i ti år|how long it lasts|for ten years
på ti minutter|how long it takes to finish|in ten minutes
om ti minutter|how far ahead|ten minutes from now
for ti år siden|how far back|ten years ago
siden 2015|the starting point|since 2015` },
    { h: 'In sentences', ex: `Jeg har lært norsk i ett år. = I've been learning Norwegian for a year.
Toget går om ti minutter. = The train leaves in ten minutes.
Hun flyttet hit for to år siden. = She moved here two years ago.
Jeg leste boka på én dag. = I read the book in one day.` },
    { h: 'Seasons and habits', p: `*om* with a season or part of the day means “generally”. *i* points to one particular time.`, ex: `Om sommeren bader vi i fjorden. = In summer we swim in the fjord.
I sommer skal vi til Lofoten. = This summer we're going to Lofoten.
I fjor var vi i Spania. = Last year we were in Spain.
Gratulerer med dagen! = Happy birthday!
Hva skal du gjøre i helgen? = What are you doing this weekend?`, tip: `*i fjor* is last year, *i år* this year and *neste år* next year.` }],
    q: `? Vi har bodd her ___ fem år. => i || på || om
? “The train leaves in ten minutes.” => Toget går om ti minutter. || Toget går i ti minutter. || Toget går på ti minutter.
? “two years ago” => for to år siden || siden to år || to år for
? “in summer” (every year) => om sommeren || i sommer || på sommer
e *i fjor* means… => last year || next year || in the fjord` },

  // ---------------------------------------------------------------- Level 4 · A2 to B1
  { id: 'that', title: 'Jeg tror at…', en: 'Saying what you think',
    w: `tro|to think, to believe|v|synes || mene
synes|to think (an opinion)|v|tro || mene
mene|to be of the opinion; to mean|v
håpe|to hope|v
si|to say|v
spørre|to ask|v
svare|to answer|v
lure på|to wonder|v
at|that|conj
om|if, whether; about|conj
kanskje|maybe|adv
sikker/sikkert|sure, certain|adj
enig|in agreement|adj`,
    t: [{ h: 'Ikke moves', p: `In a main clause *ikke* follows the verb. After *at*, *om*, *fordi* and *som* it jumps **in front of** the verb.`, tb: `*main clause|*inside a longer sentence
Han kommer ikke.|Jeg vet at han ikke kommer.
Hun spiser aldri fisk.|Hun sier at hun aldri spiser fisk.
Det er alltid kaldt.|Jeg synes at det alltid er kaldt.`, tip: `*alltid*, *aldri* and *ofte* move in the same way. You can drop *at* after verbs like these: *Jeg tror han kommer.*` },
    { h: 'Three ways to “think”', p: `*tror* is a guess, *synes* is a personal impression, and *tenker* is what goes on in your head.`, ex: `Jeg tror at det blir regn. = I think it's going to rain. (a guess)
Jeg synes at filmen var god. = I think the film was good. (an opinion)
Jeg tenker på deg. = I'm thinking of you.
Jeg mener at vi bør vente. = In my opinion we should wait.` },
    { h: 'If and whether: om', ex: `Vet du om han kommer? = Do you know if he's coming?
Jeg lurer på om butikken er åpen. = I wonder if the store is open.
Hun spurte om jeg var enig. = She asked if I agreed.
Jeg er ikke sikker. = I'm not sure.
Jeg håper at du ikke er syk. = I hope you're not sick.` }],
    q: `? Jeg vet at han ___. => ikke kommer || kommer ikke || ikke komme
? You've seen the film. “I think it was good.” => Jeg synes at den var god. || Jeg tror at den var god. || Jeg tenker at den var god. ## An opinion about something you've experienced: *synes*.
? Vet du ___ hun er hjemme? => om || hvis || som ## For “whether”, only *om* works.
? “She says that she never eats fish.” => Hun sier at hun aldri spiser fisk. || Hun sier at hun spiser aldri fisk. || Hun sier at aldri hun spiser fisk.
t I asked: jeg ___ (spørre) => spurte` },

  { id: 'when', title: 'Da jeg var liten', en: 'When, while, before, after',
    w: `da|when (once, in the past); then|conj
mens|while|conj
før|before|conj
etter at|after|conj
barndom|childhood|m
leke|to play (children)|v
huske|to remember|v
pleie|to usually do|v
ofte|often|adv
noen ganger|sometimes|adv
plutselig|suddenly|adv
vokse opp|to grow up|v
fortelle|to tell|v
skog|forest|m`,
    t: [{ h: 'When: da or når?', p: '**Da** is for one occasion or period in the past. **Når** is for everything else: habits, the present and the future.', tb: `*sentence|why
Da jeg var liten, bodde vi i Bodø.|one period in the past
Når jeg er trøtt, drikker jeg kaffe.|every time
Når du kommer, spiser vi.|the future`, tip: `Norwegian children learn a rule of thumb: *den gang da, hver gang når* (“that time: da, every time: når”).` },
    { h: 'The clause takes first place', p: `When a sentence opens with *da*, *når*, *mens* or *før*, the whole clause counts as the first element. The main verb comes right after it.`, ex: `Da telefonen ringte, sov jeg. = When the phone rang, I was asleep.
Mens hun lagde mat, leste han avisen. = While she was cooking, he read the paper.
Etter at vi hadde spist, gikk vi en tur. = After we had eaten, we went for a walk.
Før du går, må du slå av lyset. = Before you leave, you have to turn off the light.` },
    { h: 'Childhood memories', ex: `Jeg vokste opp på en gård. = I grew up on a farm.
Vi pleide å leke i skogen. = We used to play in the forest.
Jeg husker det godt. = I remember it well.
Plutselig begynte det å snø. = Suddenly it started to snow.
Bestemor fortalte ofte historier. = Grandma often told stories.` }],
    q: `? ___ jeg var ti år, flyttet vi. => Da || Når || Om
? ___ det regner, tar jeg alltid bussen. => Når || Da || Mens at ## It happens every time, so *når*.
? Da hun kom hjem, ___. => var huset tomt || huset var tomt || huset tomt var
? “We used to play in the forest.” => Vi pleide å leke i skogen. || Vi brukte leke i skogen. || Vi pleier å lekte i skogen.
t Past of «fortelle»: => fortalte` },

  { id: 'who', title: 'Mannen som…', en: 'Who, which, that',
    w: `historie|story; history|m
forfatter|author|m
sang|song|m
bygning|building|m
museum|museum|n
utstilling|exhibition|m
kollega|colleague|m
kjent|well-known, famous|adj
morsom/morsomt|funny, fun|adj
kjedelig|boring|adj
spennende|exciting|adj
handle om|to be about|v
anbefale|to recommend|v`,
    t: [{ h: 'Som: who, which, that', p: `*som* never changes. It points back to a person or a thing.`, ex: `Jeg har en kollega som kommer fra Island. = I have a colleague who is from Iceland.
Det er en bok som handler om krigen. = It's a book that is about the war.
Hun er forfatteren som vant prisen. = She's the author who won the prize.` },
    { h: 'When you can drop it', p: `If *som* is not the subject of its clause, you can leave it out, just like “that” in English.`, ex: `Filmen vi så, var morsom. = The film we saw was funny.
Maten du lagde, var nydelig. = The food you made was delicious.
Sangen jeg liker best, er gammel. = The song I like best is old.`, tip: 'Notice the comma: a clause in the middle of a sentence ends with one.' },
    { h: 'Prepositions go last; places use der', p: `The preposition stays at the end of the clause. For a place, use *der* or *hvor*.`, ex: `Huset vi bor i, er fra 1920. = The house we live in is from 1920.
Hun er en venn jeg stoler på. = She's a friend I trust.
Byen der jeg vokste opp, er liten. = The town where I grew up is small.
Dette er museet jeg snakket om. = This is the museum I talked about.` }],
    q: `? Jeg kjenner en mann ___ bor i Tromsø. => som || hvem || der
? “The film we saw was funny.” => Filmen vi så, var morsom. || Filmen hva vi så, var morsom. || Filmen vi så den, var morsom.
? “the town where I grew up” => byen der jeg vokste opp || byen hvem jeg vokste opp || byen når jeg vokste opp
? In which one can't you leave out *som*? => Jeg har en venn som bor i Paris. || Boka som jeg leser, er god. || Sangen som du liker, er ny. ## There *som* is the subject of *bor*.
e *Boka handler om krigen* means… => The book is about the war || The book was sold in the war || The book was written in the war` },

  { id: 'if', title: 'Hvis det regner', en: 'If, otherwise, and the weather',
    w: `hvis|if|conj|om
ellers|otherwise|adv
regne|to rain|v
fryse|to freeze, to be cold|v
snø|snow|m
sol|sun|f
vind|wind|m
sky|cloud|f
værmelding|weather forecast|m
paraply|umbrella|m
avlyse|to cancel|v
uansett|in any case, no matter what|adv
glatt|slippery; smooth|adj
klær|clothes|noun`,
    t: [{ h: 'Real conditions', p: `Use *hvis* and the present. If the *hvis* part comes first, the verb of the main clause follows at once.`, ex: `Hvis det regner, tar jeg bussen. = If it rains, I'll take the bus.
Jeg tar bussen hvis det regner. = I'll take the bus if it rains.
Ta på deg lue, ellers fryser du. = Put on a hat, otherwise you'll be cold.
Vi går på tur uansett vær. = We go hiking no matter the weather.` },
    { h: 'Hvis or om?', p: `*hvis* is for a condition. For “whether”, only *om* works.`, tb: `*sentence|meaning
Jeg blir glad hvis du kommer.|condition: if
Jeg vet ikke om du kommer.|whether` },
    { h: 'The weather', ex: `Det blåser og snør. = It's windy and snowing.
Det er ti minusgrader. = It's minus ten.
Sola skinner. = The sun is shining.
Det er glatt på veien. = The road is slippery.
Turen er avlyst på grunn av storm. = The trip is cancelled because of a storm.` }],
    q: `? Hvis det snør, ___. => går vi på ski || vi går på ski || på ski vi går
? Jeg vet ikke ___ butikken er åpen. => om || hvis || ellers
? Ta på deg lue, ___ fryser du. => ellers || hvis || om
? “It's minus ten.” => Det er ti minusgrader. || Det har minus ti. || Det gjør ti grader.
t “The sun is shining.” Sola ___. => skinner` },

  { id: 'because', title: 'Derfor og likevel', en: 'Reasons, results and decisions',
    w: `derfor|therefore, that's why|adv
selv om|even though|conj
likevel|still, all the same|adv
dessuten|besides|adv
på grunn av|because of|prep
grunn|reason|m
løsning|solution|m
velge|to choose|v
bestemme seg|to decide, to make up your mind|v
angre|to regret|v
bestille|to order, to book|v
pris|price; prize|m
penger|money|noun
spare|to save (money)|v`,
    t: [{ h: 'Because and therefore', p: `*fordi* opens a dependent clause, so *ikke* comes before the verb. *derfor* opens a main clause, so the verb comes second.`, ex: `Jeg ble hjemme fordi jeg var syk. = I stayed home because I was sick.
Jeg var syk. Derfor ble jeg hjemme. = I was sick. That's why I stayed home.
Hun kommer ikke fordi hun ikke har tid. = She's not coming because she doesn't have time.
Toget er innstilt på grunn av snø. = The train is cancelled because of snow.` },
    { h: 'Even though, and still', ex: `Vi gikk ut selv om det regnet. = We went out even though it was raining.
Det regnet. Likevel gikk vi ut. = It was raining. We still went out.
Selv om den er dyr, vil jeg ha den. = Even though it's expensive, I want it.` },
    { h: 'So … that, and besides', ex: `Det var så kaldt at vannet frøs. = It was so cold that the water froze.
Leiligheten er liten. Dessuten er den dyr. = The apartment is small. Besides, it's expensive.
Jeg har bestemt meg for å slutte. = I've decided to quit.
Hun angrer på at hun solgte bilen. = She regrets selling the car.` }],
    q: `? Jeg er trøtt. Derfor ___ hjemme. => blir jeg || jeg blir || jeg bli
? Hun er sint fordi han ___. => ikke ringer || ringer ikke || ikke ringe
? ___ det var sent, ville barna leke. => Selv om || Derfor || Likevel
? “because of the snow” => på grunn av snøen || fordi snøen || derfor snøen ## *fordi* needs a whole clause with a verb.
t I have decided: jeg har bestemt ___ => meg` },

  { id: 'particles', title: 'Jo, nok, vel, da', en: 'The little words that sound Norwegian',
    w: `jo|as you know; yes (after “not”)|adv
nok|probably; enough|adv
vel|I suppose, right?|adv
visst|apparently, I hear|adv
altså|so, in other words|adv
faktisk|actually, in fact|adv|egentlig
egentlig|really, strictly speaking|adv
heldigvis|luckily, fortunately|adv
dessverre|unfortunately|adv
selvfølgelig|of course|adv
akkurat|just, exactly|adv
ganske|quite|adv
nesten|almost|adv`,
    t: [{ h: 'Tiny words, big difference', p: `Norwegians add small unstressed words to show what they think you know or feel. They sit where *ikke* would.`, tb: `*sentence|what it adds
Han er norsk.|a plain fact
Han er jo norsk.|as we both know
Han er nok norsk.|probably, I'd guess
Han er vel norsk?|I assume so, right?
Han er visst norsk.|so I've heard` },
    { h: 'In conversation', ex: `Kom igjen, da! = Come on, then!
Det er jo mandag i dag. = It's Monday today, you know.
Det går nok bra. = I'm sure it'll be fine.
Du kommer vel i morgen? = You're coming tomorrow, right?
Du er altså ikke enig? = So you don't agree?` },
    { h: 'Comments on the whole sentence', p: 'These often open the sentence. Then the verb comes second, as always.', ex: `Heldigvis var legen hjemme. = Luckily the doctor was home.
Dessverre har vi ikke plass. = Unfortunately we have no room.
Egentlig liker jeg ikke kaffe. = To be honest, I don't like coffee.
Jeg har faktisk aldri vært der. = I've actually never been there.
Vi er nesten framme. = We're almost there.` }],
    q: `e *Det går nok bra* is a way to… => reassure someone || complain || say that's enough
? You remind a friend of something they know: «Vi har ___ møte i dag!» => jo || visst || vel
? You've heard a rumour: «Hun skal ___ flytte.» => visst || jo || da
? Dessverre ___. => kan jeg ikke komme || jeg kan ikke komme || ikke kan jeg komme
e *egentlig* means… => really, strictly speaking || eventually || gently` },

  { id: 'adjectives', title: 'Den lille, røde hytta', en: 'Describing things precisely',
    w: `ny/nytt|new|adj
gammel/gammelt|old|adj
ung/ungt|young|adj
fin/fint|nice, fine|adj
vakker/vakkert|beautiful|adj
tung/tungt|heavy|adj
lett|easy; light|adj
vanskelig|difficult|adj
viktig|important|adj
farlig|dangerous|adj
ledig|free, vacant|adj
opptatt|busy, occupied|adj
hytte|cabin|f
størrelse|size|m`,
    t: [{ h: 'The old car: marked twice', p: `When a noun has an adjective and “the”, it is marked twice: *den*, *det* or *de* in front, and the ending on the noun. The adjective takes **-e**.`, tb: `*a …|*the …
en gammel bil|den gamle bilen
ei lita hytte|den lille hytta
et nytt hus|det nye huset
vakre fjell|de vakre fjellene` },
    { h: 'Words that skip the -t', p: 'Adjectives in **-ig**, those for nationalities in **-sk**, and those already ending in **-t** add nothing with *et* words.', ex: `Det er et viktig møte. = It's an important meeting.
Hun leser et norsk dikt. = She's reading a Norwegian poem.
Det var et lett spørsmål. = It was an easy question.` },
    { h: 'Liten and annen', tb: `form|*small|*other
masculine|en liten gutt|en annen dag
feminine|ei lita jente|ei anna bok
neuter|et lite barn|et annet hus
plural|små barn|andre land
with “the”|den lille gutten|den andre dagen`, ex: `Den lille, røde hytta er vår. = The little red cabin is ours.
Kan vi møtes en annen dag? = Can we meet another day?
Har du denne i en annen størrelse? = Do you have this one in another size?` }],
    q: `? “the old car” => den gamle bilen || den gammel bilen || den gamle bil
? “a small child” => et lite barn || et liten barn || et lille barn
? “small children” => små barn || lille barn || liten barn
? et ___ møte (viktig) => viktig || viktigt || viktige
t den ___ boka (ny) => nye` },

  { id: 'work', title: 'På jobben', en: 'Work and applying for a job',
    w: `arbeid|work|n|jobb
sjef|boss|m
ansatt|employed|adj
stilling|position, job|m
søknad|application|m
søke|to apply; to search|v
intervju|interview|n
lønn|salary, pay|f
erfaring|experience|m
utdanning|education|m
avtale|agreement; appointment|m
frist|deadline|m
ansvar|responsibility|n
tjene|to earn|v`,
    t: [{ h: 'What do you do?', p: `Jobs take no article: *Jeg er lærer*. Say *jobbe som* plus the job.`, ex: `Hva jobber du med? = What do you do for a living?
Jeg jobber som sykepleier. = I work as a nurse.
Hun er ansatt i kommunen. = She's employed by the municipality.
Han har jobbet her siden 2018. = He has worked here since 2018.` },
    { h: 'Applying for a job', ex: `Jeg vil søke på stillingen. = I want to apply for the position.
Jeg har fem års erfaring. = I have five years' experience.
Når er søknadsfristen? = When is the application deadline?
Jeg har ansvar for budsjettet. = I'm responsible for the budget.
Hva er lønna? = What's the salary?` },
    { h: 'A Norwegian workplace', p: `Expect first names for everyone, an early lunch and about five weeks of *ferie*. Leaving on time is normal, and seen as good planning.`, ex: `Skal vi ta en kaffe? = Shall we grab a coffee?
Kan vi avtale et møte? = Can we set up a meeting?
Jeg er opptatt fram til tolv. = I'm busy until twelve.
Jeg tar fri på fredag. = I'm taking Friday off.` }],
    q: `? “I work as a nurse.” => Jeg jobber som sykepleier. || Jeg jobber til sykepleier. || Jeg jobber en sykepleier.
? Jeg vil søke ___ stillingen. (apply for) => på || av || til
? “I have five years' experience.” => Jeg har fem års erfaring. || Jeg har erfaring fem år. || Jeg er fem års erfaring.
e *søknadsfristen* is… => the application deadline || the job interview || the first day at work
t “the boss”: => sjefen` },

  // ---------------------------------------------------------------- Level 5 · B1
  { id: 'pluperfect', title: 'Toget hadde gått', en: 'What had already happened',
    w: `rekke|to make it in time|v
miste|to lose; to miss|v
stjele|to steal|v
oppdage|to discover|v
låse|to lock|v
forsvinne|to disappear|v
politi|police|n
lommebok|wallet|f
bagasje|luggage|m
deretter|then, after that|adv
i mellomtiden|in the meantime|adv
til slutt|in the end, finally|adv
hav|sea, ocean|n`,
    t: [{ h: 'Had done', p: `Use *hadde* and the participle for what was already finished when something else happened.`, ex: `Toget hadde allerede gått. = The train had already left.
Da vi kom fram, hadde filmen begynt. = When we arrived, the film had begun.
Jeg oppdaget at noen hadde stjålet lommeboka. = I discovered that someone had stolen my wallet.
Hun hadde aldri sett havet før. = She had never seen the sea before.` },
    { h: 'More strong verbs', p: 'These change their vowel. Say the three forms aloud as a set.', tb: `*infinitive|*past|*have done
å stjele|stjal|har stjålet
å forsvinne|forsvant|har forsvunnet
å bli|ble|har blitt
å dra|dro|har dratt
å få|fikk|har fått
å gi|ga|har gitt
å ligge|lå|har ligget
å legge|la|har lagt
å sitte|satt|har sittet
å rekke|rakk|har rukket` },
    { h: 'Telling a story in order', ex: `Først låste jeg døra. = First I locked the door.
Deretter gikk jeg til stasjonen. = Then I walked to the station.
I mellomtiden hadde bagasjen forsvunnet. = In the meantime the luggage had disappeared.
Til slutt ringte vi politiet. = In the end we called the police.
Vi rakk akkurat den siste bussen. = We just made the last bus.` }],
    q: `? Da jeg kom hjem, ___. => hadde alle spist || alle hadde spist || hadde alle spiste
? Toget ___ da vi kom til stasjonen. => hadde gått || har gått || hadde gikk
? “The luggage had disappeared.” => Bagasjen hadde forsvunnet. || Bagasjen hadde forsvant. || Bagasjen var forsvinne.
t jeg har ___ (få) => fått
t Past of «ligge»: => lå` },

  { id: 'wouldif', title: 'Hvis jeg var deg', en: 'Imagining and wishing',
    w: `ønske|to wish|v
vinne|to win|v
drømme|to dream|v
forandre|to change|v|endre
virkelighet|reality|m
mulighet|opportunity, possibility|m
umulig|impossible|adj
mulig|possible|adj
i så fall|in that case|adv
heller|rather|adv
sted|place|n
valg|choice; election|n
verden|world|m`,
    t: [{ h: 'If I were you', p: `For something imaginary now, use the **past** after *hvis*, and *ville* or *kunne* in the result. You will hear both *ville vente* and *ville ventet*.`, ex: `Hvis jeg var deg, ville jeg vente. = If I were you, I would wait.
Hva ville du gjøre hvis du vant en million? = What would you do if you won a million?
Hvis vi hadde bil, kunne vi dra på hytta. = If we had a car, we could go to the cabin.` },
    { h: 'If I had known', p: `For a past that never happened, use *hadde* and the participle in both halves, or *ville ha* in the result.`, ex: `Hvis jeg hadde visst det, hadde jeg kommet. = If I had known, I would have come.
Hvis jeg hadde visst det, ville jeg ha kommet. = If I had known, I would have come. (more formal)
Det hadde vært umulig uten deg. = It would have been impossible without you.` },
    { h: 'Wishes and polite requests', ex: `Jeg skulle ønske jeg kunne bli. = I wish I could stay.
Kunne du hjelpe meg litt? = Could you help me a little?
Jeg vil heller bo på landet. = I'd rather live in the country.
Det hadde vært fint med en kopp kaffe. = A cup of coffee would be nice.
I så fall blir jeg med. = In that case I'll come along.` }],
    q: `? Hvis jeg ___ deg, ville jeg snakke med sjefen. => var || er || blir
? “If I had known, I would have come.” => Hvis jeg hadde visst det, hadde jeg kommet. || Hvis jeg visste det, har jeg kommet. || Hvis jeg har visst det, kommer jeg.
? Jeg skulle ønske jeg ___ bli. => kunne || kan || kunnet
? Hvis vi hadde penger, ___ et hus. => ville vi kjøpe || vi ville kjøpe || vil vi kjøpte
e *Det hadde vært fint* is often… => a polite “that would be nice” || a complaint about the past || a refusal` },

  { id: 'passive', title: 'Døra må låses', en: 'The passive: what gets done',
    w: `bygge|to build|v
selge|to sell|v
åpne|to open|v
stenge|to close, to shut|v|lukke
lage|to make|v
behandle|to treat; to process|v
vedta|to pass, to adopt (a law)|v
tillate|to allow|v
forby|to forbid, to ban|v
lov|law; permission|m
regel|rule|m
kommune|municipality|m
innbygger|inhabitant|m`,
    t: [{ h: 'Bli and the participle', p: `This is the everyday passive for single events, in any tense. The doer comes after *av*.`, tb: `tense|*sentence|English
present|Huset blir solgt.|The house is being sold.
past|Huset ble solgt.|The house was sold.
perfect|Huset har blitt solgt.|The house has been sold.
future|Huset vil bli solgt.|The house will be sold.`, ex: `Stykket ble skrevet av Ibsen. = The play was written by Ibsen.` },
    { h: 'The -s passive', p: 'Add **-s** to the infinitive. It suits rules, signs, recipes and general facts, and it follows modal verbs.', ex: `Døra må låses. = The door must be locked.
Butikken stenges klokka seks. = The store is closed at six.
Søknaden behandles innen tre uker. = The application is processed within three weeks.
Her snakkes det norsk. = Norwegian is spoken here.`, tip: `The -s passive belongs to the present and to modal verbs. In the past, say *ble stengt*.` },
    { h: 'Result or event?', p: `*være* and a participle describe the result. *bli* and a participle describe the event.`, tb: `*sentence|meaning
Døra ble låst klokka ti.|someone locked it then
Døra er låst.|it is in a locked state`, ex: `Loven ble vedtatt i fjor. = The law was passed last year.
Det er ikke tillatt å parkere her. = Parking is not allowed here.` }],
    q: `? “The house was sold.” => Huset ble solgt. || Huset ble selge. || Huset var selges.
? Døra må ___. (be locked) => låses || låser || låste
? The law was passed last year: => Loven ble vedtatt i fjor. || Loven vedtok i fjor. || Loven vedtas i fjor.
e *Døra er låst* tells you… => the state it is in || that someone is locking it now || that it should be locked
t Stykket ble skrevet ___ Ibsen. (by) => av` },

  { id: 'phrasal', title: 'Finne ut, gi opp', en: 'Verbs with a little word',
    w: `finne ut|to find out|v
gi opp|to give up|v
ta med|to bring|v
legge merke til|to notice|v
slå på|to turn on|v
slå av|to turn off|v
holde på med|to be busy with|v
få til|to manage, to get something to work|v
gå ut på|to involve, to be about|v
se ut|to look, to appear|v
ta vare på|to take care of|v|passe på
dukke opp|to turn up|v
kaste|to throw|v`,
    t: [{ h: 'Verb and little word', p: 'The little word carries the stress, and it often changes the meaning completely.', tb: `*verb|word for word|meaning
gi opp|give up|give up
slå av|hit off|turn off
dukke opp|dive up|turn up
få til|get to|manage
gå ut på|go out on|involve` },
    { h: 'Where the object goes', p: `A noun usually follows the little word. A pronoun goes **in between**.`, ex: `Jeg får det ikke til. = I can't get it to work.
Kan du slå av lyset? = Can you turn off the light?
Kan du slå det av? = Can you turn it off?
Ta med deg en jakke. = Bring a jacket.` },
    { h: 'In use', ex: `Ikke gi opp! = Don't give up!
Hva holder du på med? = What are you up to?
Du ser trøtt ut. = You look tired.
La du merke til noe rart? = Did you notice anything strange?
Hva går jobben ut på? = What does the job involve?
Hun tar vare på faren sin. = She takes care of her father.` }],
    q: `? “Don't give up!” => Ikke gi opp! || Ikke opp gi! || Gi ikke av!
? “You look tired.” => Du ser trøtt ut. || Du ser ut på trøtt. || Du ser trøtt på.
? “Can you turn it off?” => Kan du slå det av? || Kan du slå av på det? || Kan du slå ut på det?
? Hun tar vare ___ faren sin. => på || av || til
e *Hva går kurset ut på?* asks… => what the course is about || when the course ends || where the course is held` },

  { id: 'fixedpreps', title: 'Interessert i', en: 'Words and their prepositions',
    w: `interessert i|interested in|adj
flink til|good at|adj
avhengig av|dependent on|adj
redd for|afraid of|adj
stolt av|proud of|adj|stolt over
lei av|fed up with|adj
vant til|used to|adj
klar over|aware of|adj
bestå av|to consist of|v
stole på|to trust|v
delta i|to take part in|v
bidra til|to contribute to|v
forskjell|difference|m`,
    t: [{ h: 'Adjectives with their preposition', p: 'Learn them as pairs: the preposition is often not the one English uses.', ex: `Jeg er interessert i historie. = I'm interested in history.
Hun er flink til å lage mat. = She's good at cooking.
Er du redd for edderkopper? = Are you afraid of spiders?
Vi er stolte av deg. = We're proud of you.
Jeg er lei av regnet. = I'm fed up with the rain.` },
    { h: 'Verbs with their preposition', ex: `Laget består av elleve spillere. = The team consists of eleven players.
Du kan stole på meg. = You can trust me.
Alle bidrar til fellesskapet. = Everyone contributes to the community.
Det kommer an på været. = It depends on the weather.
Hva er forskjellen på de to? = What's the difference between the two?` },
    { h: 'Preposition and å or at', p: `Norwegian keeps the preposition in front of *å* and *at*, where English uses “-ing” or “that”.`, ex: `Jeg er vant til å stå opp tidlig. = I'm used to getting up early.
Hun er klar over at det er sent. = She's aware that it's late.
Vi gleder oss til å se dere. = We're looking forward to seeing you.` }],
    q: `? Hun er flink ___ å synge. => til || med || av
? Jeg er interessert ___ musikk. => i || på || med
? “It depends on the weather.” => Det kommer an på været. || Det avhenger på været. || Det kommer fra været.
? “I'm used to getting up early.” => Jeg er vant til å stå opp tidlig. || Jeg er vant av å stå opp tidlig. || Jeg er brukt å stå opp tidlig.
t stolt ___ (proud of) => av || over` },

  { id: 'opinion', title: 'Etter min mening', en: 'Giving and defending an opinion',
    w: `mening|opinion; meaning|m
fordel|advantage|m
ulempe|disadvantage|m
påvirke|to influence, to affect|v
øke|to increase|v
redusere|to reduce|v
støtte|to support|v
miljø|environment|n
samfunn|society|n
utvikling|development|m
undersøkelse|survey, study|m
uenig|in disagreement|adj
hensyn|consideration|n
eksempel|example|n`,
    t: [{ h: 'Stating your view', ex: `Etter min mening er dette en god idé. = In my opinion this is a good idea.
Jeg er for forslaget. = I'm in favour of the proposal.
Jeg er imot bompenger. = I'm against road tolls.
Slik jeg ser det, er prisen for høy. = The way I see it, the price is too high.` },
    { h: 'Agreeing and disagreeing kindly', ex: `Jeg er helt enig med deg. = I completely agree with you.
Du har et poeng, men jeg er ikke helt enig. = You have a point, but I don't quite agree.
Det kommer an på hvordan man ser det. = It depends on how you look at it.
Det stemmer ikke helt. = That's not quite right.`, tip: `You are *enig med* a person, *enig i* an opinion, and two people are *enige om* a decision.` },
    { h: 'Weighing pros and cons', ex: `En fordel er at det er billig. = One advantage is that it's cheap.
Ulempen er at det tar lang tid. = The disadvantage is that it takes a long time.
For eksempel kan flere ta bussen. = For example, more people can take the bus.
Vi må ta hensyn til miljøet. = We have to take the environment into account.
Dette påvirker hele samfunnet. = This affects all of society.` }],
    q: `? Etter min mening ___ for dyrt. => er det || det er || det
? Jeg er enig ___ deg. => med || i || om
? “One advantage is that it's cheap.” => En fordel er at det er billig. || En fordel er det billig. || En fordel det er at billig er.
? Disagree politely: => Du har et poeng, men jeg er ikke helt enig. || Du tar helt feil. || Jeg er helt enig med deg.
t The opposite of «fordel»: => ulempe` },

  { id: 'emphasis', title: 'Det er deg jeg mener', en: 'Putting the important part first',
    w: `skje|to happen|v
bety|to mean|v
virke|to seem; to work|v
ligne|to resemble, to look like|v
mangle|to lack, to be missing|v
det finnes|there is, there exists|phr
det gjelder|it concerns, it applies to|phr
det lønner seg|it pays, it's worth it|phr
det nytter ikke|it's no use|phr
det spiller ingen rolle|it doesn't matter|phr
det dreier seg om|it's about|phr|det handler om
middag|dinner|m`,
    t: [{ h: 'Anything can go first', p: 'Put what matters, or what links back to the last sentence, in first position. The verb stays second and the subject moves behind it.', ex: `Den filmen har jeg sett. = That film, I've seen.
Det vet jeg ikke. = That I don't know.
Kaffe drikker jeg aldri. = Coffee I never drink.
I Norge spiser de middag tidlig. = In Norway they eat dinner early.` },
    { h: 'It is … that', p: `To point at one element, wrap it in *det er*. Norwegian does this far more than English, especially in questions.`, ex: `Det er deg jeg mener. = It's you I mean.
Det var Kari som ringte. = It was Kari who called.
Hvem er det som bor her? = Who lives here?
Hva var det du sa? = What was it you said?` },
    { h: 'Empty det', p: `*det* can hold the subject's place while the real subject comes later.`, ex: `Det finnes mange dialekter. = There are many dialects.
Det lønner seg å vente. = It pays to wait.
Det spiller ingen rolle. = It doesn't matter.
Det kom en mann inn i rommet. = A man came into the room.
Det nytter ikke å klage. = It's no use complaining.` }],
    q: `? Denne boka ___. => har jeg lest || jeg har lest || har lest jeg
? “It was Kari who called.” => Det var Kari som ringte. || Det var Kari hvem ringte. || Kari det var som ringte.
? “It doesn't matter.” => Det spiller ingen rolle. || Det finnes ingen rolle. || Det gjelder ingen rolle.
? The natural way to ask who is ringing the doorbell: => Hvem er det som ringer på? || Hvem som ringer på? || Hvem er ringer på?
e *Det lønner seg* means… => It's worth it || It's on loan || It's your salary` },

  { id: 'wordbuilding', title: 'Ett langt ord', en: 'How Norwegian builds words',
    w: `frihet|freedom|m
kjærlighet|love|m
sannhet|truth|m
opplevelse|experience (something you live through)|m|erfaring
misforståelse|misunderstanding|m
forklaring|explanation|m
vennskap|friendship|n
kunnskap|knowledge|m
uvanlig|unusual|adj
ulovlig|illegal|adj
ulykke|accident|f
hverdag|everyday life; weekday|m
framtid|future|f|fremtid
samarbeid|cooperation|n`,
    t: [{ h: 'Compounds are one word', p: 'The **last** part decides the gender and the basic meaning. Some take an **-s-** or an **-e-** in the joint.', tb: `parts|*compound|English
barn + hage|en barnehage|daycare
arbeid + plass|en arbeidsplass|workplace
jul + tre|et juletre|Christmas tree
menneske + rettighet|en menneskerettighet|human right`, tip: `Splitting them changes the meaning: *lammelår* is leg of lamb, but *lamme lår* means paralysed thighs.` },
    { h: 'Endings that make nouns', tb: `ending|*example|from
-het|en sannhet|sann (true)
-else|en opplevelse|oppleve (to experience)
-ing|en forklaring|forklare (to explain)
-dom|en barndom|barn (child)
-skap|et vennskap|venn (friend)` },
    { h: 'Beginnings that change the meaning', tb: `start|effect|*example|English
u-|not, or bad|umulig, ulykke|impossible, accident
mis-|wrongly|misforstå|misunderstand
gjen-|again|gjenbruk|reuse
sam-|together|samarbeid|cooperation
fram-|forward|framtid|future`, ex: `Det var bare en misforståelse. = It was just a misunderstanding.
Jeg trenger en forklaring. = I need an explanation.
Hverdagen er travel med små barn. = Everyday life is busy with small children.` }],
    q: `? Which part of *barnehage* tells you that it takes *en*? => hage || barn || begge
? “human rights” => menneskerettigheter || menneske rettigheter || mennesker rettigheter
? The noun from «forklare»: => forklaring || forklarhet || forklarskap
? “impossible” => umulig || mismulig || gjenmulig
t The noun from «fri» (freedom): => frihet` },
];
