// Norwegian, levels 6 and 7 (B2 to C1), the scenes from A2 up, and the verb forms. Same format as no.js; see build.js.
export const ADVANCED = [
  // ---------------------------------------------------------------- Level 6 · B2
  { id: 'connectors', title: 'Imidlertid og derimot', en: 'Linking sentences like a writer',
    w: `imidlertid|however|adv
derimot|in contrast, on the other hand|adv
dermed|thereby, thus|adv
følgelig|consequently|adv
riktignok|admittedly|adv
nemlig|you see, because; namely|adv
snarere|rather, more like|adv
samtidig|at the same time|adv
i tillegg|in addition|adv
med andre ord|in other words|adv
til tross for|despite|prep|på tross av
ettersom|since, as|conj|siden
forutsatt at|provided that|conj`,
    t: [{ h: 'Contrast', p: `*imidlertid* is “however”. *derimot* sets two things against each other. Both are adverbs: at the start of a sentence they push the subject behind the verb, and they can also stand inside the sentence.`, ex: `Forslaget er godt. Det er imidlertid dyrt. = The proposal is good. However, it is expensive.
Oslo vokser. Bygdene mister derimot innbyggere. = Oslo is growing. The villages, on the other hand, are losing people.
Til tross for regnet møtte mange opp. = Despite the rain, many people turned up.
Riktignok er det dyrt, men det varer lenge. = Admittedly it's expensive, but it lasts.` },
    { h: 'Cause and consequence', ex: `Ettersom prisene øker, kjøper folk mindre. = As prices rise, people buy less.
Renta gikk opp, og dermed falt boligprisene. = Interest rates went up, and so house prices fell.
Han kom ikke. Han var nemlig syk. = He didn't come. He was sick, you see.`, tip: `*nemlig* never opens a sentence. It gives the reason for what you have just said.` },
    { h: 'Adding and clarifying', ex: `I tillegg må vi tenke på kostnadene. = In addition, we have to think about the costs.
Problemet er ikke løst, snarere tvert imot. = The problem isn't solved, quite the opposite.
Vi sier ja, forutsatt at alle er enige. = We say yes, provided that everyone agrees.
Med andre ord er saken avgjort. = In other words, the matter is settled.` }],
    q: `? Imidlertid ___ ikke avgjort. => er saken || saken er || saken
? ___ været var dårlig, ble turen fin. => Selv om || Til tross for || Likevel ## *til tross for* is followed by a noun: *til tross for været*.
? Han kom ikke. Han var ___ syk. => nemlig || følgelig || derimot
? “provided that everyone agrees” => forutsatt at alle er enige || til tross for at alle er enige || ettersom alle er enige
e In *Bygdene mister derimot innbyggere*, *derimot* signals… => a contrast || a cause || a summary` },

  { id: 'reported', title: 'Han sa at…', en: 'Reporting what others say',
    w: `hevde|to claim|v|påstå
påstå|to allege, to claim|v|hevde
innrømme|to admit|v
nekte|to deny; to refuse|v
foreslå|to suggest|v
understreke|to emphasize|v
bekrefte|to confirm|v
anklage|to accuse|v
ifølge|according to|prep
kilde|source|m
uttalelse|statement|m
rykte|rumour|n
angivelig|allegedly|adv`,
    t: [{ h: 'One step back in time', p: 'After a verb of saying in the past, the tense usually shifts one step back.', tb: `*what was said|*reported
Jeg er syk.|Hun sa at hun var syk.
Jeg har sett den.|Han sa at han hadde sett den.
Jeg skal ringe.|Hun sa at hun skulle ringe.
Kommer du?|Han spurte om jeg kom.` },
    { h: 'Who and what inside a sentence', p: `When *hvem*, *hva* or *hvilken* is the **subject** of the inner clause, add *som*.`, ex: `Jeg vet ikke hvem som ringte. = I don't know who called.
Jeg vet ikke hvem du mener. = I don't know who you mean.
Hun spurte hva som hadde skjedd. = She asked what had happened.
Han lurte på hvor vi bodde. = He wondered where we lived.` },
    { h: 'The language of news', p: `*skal* can mean “is said to”: the reporter passes it on without vouching for it.`, ex: `Ifølge politiet er ingen skadet. = According to the police, no one is injured.
Mannen skal ha stjålet tre biler. = The man is said to have stolen three cars.
Ministeren nektet for å ha kjent til saken. = The minister denied having known about the case.
Hun innrømmer at det var en feil. = She admits that it was a mistake.
Selskapet bekrefter ryktene. = The company confirms the rumours.` }],
    q: `? «Jeg var sliten i går.» Hun sa at hun ___ sliten dagen før. => hadde vært || har vært || er
? Jeg vet ikke ___ har gjort det. => hvem som || hvem || som hvem
? Ministeren ___ at det var en feil. (admitted) => innrømmet || nektet || foreslo
e *Han skal ha stjålet bilen* means… => He is said to have stolen the car || He is going to steal the car || He has to steal the car
? “According to the police” => Ifølge politiet || Følgelig politiet || Forutsatt politiet` },

  { id: 'participles', title: 'En krevende sak', en: 'Verbs turned into adjectives',
    w: `krevende|demanding|adj
omfattende|extensive|adj
avgjørende|decisive, crucial|adj
overraskende|surprising|adj
økende|growing, increasing|adj
tilsvarende|corresponding, equivalent|adj
pågående|ongoing|adj
manglende|insufficient, lacking|adj
fraværende|absent|adj
utsatt|vulnerable, exposed; postponed|adj
nedlagt|closed down|adj
forlatt|abandoned|adj
erfaren/erfarent|experienced|adj`,
    t: [{ h: 'The -ende form', p: 'This form never changes. It is an adjective or tells you how something is done. It is **not** an “-ing” tense.', ex: `Det er en krevende jobb. = It's a demanding job.
Et økende antall unge flytter. = A growing number of young people are moving.
Hun kom løpende. = She came running.
Barnet ble sittende. = The child remained seated.` },
    { h: 'Past participles as adjectives', p: 'After “the” and in the plural they take **-e**. Those in **-et** become **-ede** or **-ete**, and strong verbs drop the t: *stjålet* becomes *stjålne*.', tb: `*one|*the, or several|English
en brukt bil|brukte biler|used car
en forlatt gård|den forlatte gården|abandoned farm
en elsket lærer|den elskede læreren|beloved teacher
et stjålet maleri|de stjålne maleriene|stolen painting
et skrevet ord|skrevne ord|written word` },
    { h: 'A clause packed into a phrase', p: 'Written Norwegian can put a whole description in front of the noun.', ex: `Avgjørelsen, som kom overraskende, skapte debatt. = The decision, which came as a surprise, sparked debate.
Den overraskende avgjørelsen skapte debatt. = The surprising decision sparked debate.
De nylig publiserte tallene er oppsiktsvekkende. = The recently published figures are striking.
Den pågående konflikten bekymrer mange. = The ongoing conflict worries many people.` }],
    q: `? “a growing number” => et økende antall || et øker antall || et økt antallet
? de ___ maleriene (stjålet) => stjålne || stjålete || stjålende
? “the abandoned farm” => den forlatte gården || den forlatende gården || den forlatt gården
? Hun kom ___. (running) => løpende || løpte || å løpe
e *en avgjørende kamp* is… => a decisive match || a finished match || a cancelled match` },

  { id: 'society', title: 'Velferdsstaten', en: 'Politics and society',
    w: `velferdsstat|welfare state|m
regjering|government|m
Stortinget|the Norwegian parliament|noun
parti|political party|n
skatt|tax; treasure|m
rettighet|right|m|rett
plikt|duty|f
likestilling|gender equality|m
innvandring|immigration|m
forskning|research|m
næringsliv|business sector|n
fellesskap|community|n
bærekraftig|sustainable|adj
stemme|to vote|v`,
    t: [{ h: 'How the country is run', p: `Norway is a constitutional monarchy. The 169 members of *Stortinget* are elected every four years, and the government answers to them.`, ex: `Stortinget vedtar lovene. = Parliament passes the laws.
Regjeringen la fram statsbudsjettet. = The government presented the national budget.
Norge er ikke medlem av EU. = Norway is not a member of the EU.
Hun stemte ved forrige valg. = She voted in the last election.` },
    { h: 'Give and take', ex: `Vi betaler skatt etter inntekt. = We pay tax according to income.
Sykehusene finansieres av staten. = The hospitals are funded by the state.
Foreldre har rett til betalt permisjon. = Parents have the right to paid leave.
Med rettigheter følger plikter. = With rights come duties.`, tip: `*dugnad* is unpaid work done together for the school, the sports club or the building. Few words are more Norwegian.` },
    { h: 'The debate', ex: `Likestilling står høyt på dagsordenen. = Gender equality is high on the agenda.
Hvordan skal oljepengene brukes? = How should the oil money be spent?
Mange er bekymret for framtiden. = Many people are worried about the future.
Vi må finne bærekraftige løsninger. = We have to find sustainable solutions.` }],
    q: `? Who passes the laws in Norway? => Stortinget || Regjeringen || Kongen
? “Parents have the right to paid leave.” => Foreldre har rett til betalt permisjon. || Foreldre har rett av betalt permisjon. || Foreldre er rett til betalt permisjon.
? Vi må finne ___ løsninger. (sustainable) => bærekraftige || bærekraftig || bærekraft
e *dugnad* is… => unpaid work done together || a public holiday || a kind of tax
t “to vote”: å ___ => stemme` },

  { id: 'infinitives', title: 'Uten å nøle', en: 'Without, by, in order to',
    w: `uten å|without (doing)|conj
for å|in order to|conj
ved å|by (doing)|conj
i stedet for|instead of|prep
late som|to pretend|v
oppnå|to achieve|v
unngå|to avoid|v
klare|to manage|v|greie
hindre|to prevent|v|forhindre
nøle|to hesitate|v
utsette|to postpone; to expose|v
tvinge|to force|v
forsøk|attempt|n`,
    t: [{ h: 'Preposition and å', ex: `Hun svarte uten å nøle. = She answered without hesitating.
Vi sparer strøm ved å slå av lyset. = We save electricity by turning off the lights.
Han ringte for å si takk. = He called to say thank you.
I stedet for å klage, bør vi handle. = Instead of complaining, we should act.`, tip: `Use *for å* only when you mean “in order to”: *Jeg kom for å hjelpe*, but *Det er lett å hjelpe*.` },
    { h: 'Having done: å ha', ex: `Etter å ha spist gikk vi en tur. = After eating, we went for a walk.
Hun angrer på å ha sagt ja. = She regrets having said yes.
Han later som om han sover. = He's pretending to be asleep.` },
    { h: 'Getting someone to do it', p: `*la*, *få* and *be* show who gets whom to act.`, ex: `La meg forklare. = Let me explain.
Jeg fikk ham til å le. = I made him laugh.
Hun ba oss om å vente. = She asked us to wait.
Vi ble tvunget til å utsette møtet. = We were forced to postpone the meeting.` }],
    q: `? “without hesitating” => uten å nøle || uten nøler || uten at nøle
? Man lærer ___ øve. => ved å || ved || for at
? “I made him laugh.” => Jeg fikk ham til å le. || Jeg gjorde ham le. || Jeg lagde ham å le.
? After eating, we went for a walk: => Etter å ha spist gikk vi en tur. || Etter spiste gikk vi en tur. || Etter å spiste vi gikk en tur.
t Hun ringte ___ å takke. (in order to) => for` },

  { id: 'idioms', title: 'Ugler i mosen', en: 'Idioms you will really hear',
    w: `ta det med ro|to take it easy|phr
ha is i magen|to keep your cool|phr
bite i det sure eplet|to bite the bullet|phr
midt i smørøyet|in the perfect spot|phr
svelge kameler|to accept painful compromises|phr
ugler i mosen|something fishy|phr
på bærtur|completely mistaken|phr
gå rett vest|to go badly wrong|phr
helt texas|completely crazy|phr
født bak en brunost|clueless, born yesterday|phr
i grevens tid|in the nick of time|phr
bjørnetjeneste|disservice, unhelpful favour|m
trekke på skuldrene|to shrug|phr`,
    t: [{ h: 'Food and animals', p: 'Picture them word for word once. Then learn what they mean.', tb: `*idiom|word for word|meaning
midt i smørøyet|in the middle of the pool of butter|in the perfect spot
bite i det sure eplet|bite the sour apple|bite the bullet
født bak en brunost|born behind a brown cheese|clueless
svelge kameler|swallow camels|accept painful compromises
ugler i mosen|owls in the moss|something fishy is going on`, ex: `Hytta ligger midt i smørøyet. = The cabin is in the perfect spot.
Jeg er ikke født bak en brunost. = I wasn't born yesterday.` },
    { h: 'Staying calm, or not', ex: `Ta det med ro! = Take it easy!
Vi må ha is i magen. = We have to keep our cool.
Det var helt texas på festen. = It was completely crazy at the party.
Planen gikk rett vest. = The plan went badly wrong.
Du er helt på bærtur. = You're completely mistaken.` },
    { h: 'Two more for the office', ex: `Hjelpen kom i grevens tid. = Help came in the nick of time.
Du gjør ham en bjørnetjeneste. = You're doing him a disservice.`, tip: `A *bjørnetjeneste* is help that harms. In the fable, a bear kills its friend while trying to swat a fly.` }],
    q: `e *Det er ugler i mosen* means… => Something fishy is going on || Nature is beautiful || It's very quiet
? The cabin is in the perfect spot. Hytta ligger midt i ___. => smørøyet || brunosten || mosen
? You want to calm a friend down: => Ta det med ro! || Det gikk rett vest! || Du er på bærtur!
e A *bjørnetjeneste* is… => help that does more harm than good || a hunting trip || work for the forest service
? “I wasn't born yesterday.” => Jeg er ikke født bak en brunost. || Jeg er ikke midt i smørøyet. || Jeg har ikke is i magen.` },

  { id: 'falsefriends', title: 'Falske venner', en: 'False friends and tricky pairs',
    w: `eventuelt|possibly, if necessary|adv
aktuell/aktuelt|current, relevant|adj
rar/rart|strange|adj
full/fullt|drunk; full|adj
sympatisk|likeable|adj
konsekvent|consistent|adj
fart|speed|m|hastighet
fabrikk|factory|m
kjenne|to know (a person); to feel|v
bruke|to use; to spend|v
tilbringe|to spend (time)|v
lure|to trick; to wonder|v
overse|to ignore; to overlook|v
tilbud|offer; special deal|n`,
    t: [{ h: 'Looks English, means something else', tb: `*Norwegian|it means|it does not mean
eventuelt|possibly, if need be|eventually
aktuell|current, relevant|actual
rar|strange|rare
gift|married; poison|gift
sympatisk|likeable|sympathetic
konsekvent|consistent|consequent
fabrikk|factory|fabric
overse|ignore, overlook|oversee` },
    { h: 'To know: vite, kjenne, kunne', p: `*vite* is for facts, *kjenne* for people and places, *kunne* for languages and skills.`, ex: `Jeg vet hvor hun bor. = I know where she lives.
Jeg kjenner henne godt. = I know her well.
Kan du norsk? = Do you know Norwegian?
Kjenner du Oslo? = Do you know Oslo?` },
    { h: 'In use', ex: `Vi bruker mye penger på mat. = We spend a lot of money on food.
Jeg tilbringer helgen på hytta. = I'm spending the weekend at the cabin.
Vi kan eventuelt møtes på fredag. = We could possibly meet on Friday.
Er tilbudet fortsatt aktuelt? = Is the offer still relevant?
Det var en rar fyr. = That was a strange guy.` }],
    q: `e *Vi kan eventuelt ta bussen* means… => We could take the bus if need be || We'll take the bus eventually || We always take the bus
? Jeg ___ broren din. (I've met him) => kjenner || vet || kan
? ___ du norsk? => Kan || Vet || Kjenner
? Someone who is easy to like is… => sympatisk || aktuell || konsekvent
? “eventually, in the end” => til slutt || eventuelt || aktuelt` },

  { id: 'dialects', title: 'Jeg, eg og æ', en: 'Understanding spoken Norwegian',
    w: `dialekt|dialect|m
uttale|pronunciation|m
tonefall|intonation|n
talespråk|spoken language|n
skriftspråk|written language|n
landsdel|region, part of the country|m
bygd|rural village|f
hva slags|what kind of|phr
ikke sant|right?, isn't it?|phr
jaså|oh really, is that so|phr
vanlig|common, usual|adj
kjekk|handsome; nice (in the west)|adj
tydelig|clear, distinct|adj`,
    t: [{ h: 'Many ways to say I', p: 'There is no standard spoken Norwegian. People keep their dialect everywhere, on television and in parliament, so you need an ear for the common variants.', tb: `region|*I|*not|*what
Oslo|jeg|ikke|hva
Bergen|eg|ikkje|ka
Trondheim|æ|itj|ka
Tromsø|æ|ikkje|ka` },
    { h: 'Fast speech', p: 'Endings vanish and words melt together. Learn to recognize these, but do not write them.', tb: `*written|what you hear|English
Har du tid?|ha’ru tid|Do you have time?
Skal vi gå?|ska’vi gå|Shall we go?
Vet du hva?|ve’ru va|You know what?
Hva er det?|va er’e|What is it?` },
    { h: 'Asking people to help you', ex: `Hvor i landet kommer du fra? = Which part of the country are you from?
Jeg er ikke vant til dialekten din. = I'm not used to your dialect.
Kan du si det en gang til? = Can you say that once more?
Kan du snakke litt tydeligere? = Can you speak a little more clearly?
Dialekter er vanlige i hele landet. = Dialects are common all over the country.` }],
    q: `e *Æ veit ikkje* means… => I don't know || He doesn't know || I don't want to
e Someone who says *eg* and *ikkje* could be from… => Bergen || Oslo || Trondheim
? *ka* in a dialect is the same as… => hva || kan || ja
? Ask for a repeat: => Kan du si det en gang til? || Kan du snakke riktig? || Hvorfor sier du det?
e How do most Norwegians speak at work? => In their own dialect || In one fixed standard || In Danish` },

  // ---------------------------------------------------------------- Level 7 · C1
  { id: 'nominal', title: 'Tung og lett stil', en: 'Official style, and plain language',
    w: `gjennomføring|implementation|m
vurdering|assessment|m
beslutning|decision|m|avgjørelse
tiltak|measure, initiative|n
hensikt|purpose, intention|m|formål
konsekvens|consequence|m
økning|increase|m
nedgang|decline|m
omfang|extent, scope|n
iverksette|to put into effect|v
foreta|to carry out, to undertake|v
i henhold til|in accordance with|prep
med hensyn til|with regard to|prep
klarspråk|plain language|n`,
    t: [{ h: 'Turning verbs into nouns', p: 'Official and academic texts pack actions into nouns. You need to read this style with ease.', tb: `*verb|*noun|English
vurdere|en vurdering|assess, assessment
beslutte|en beslutning|decide, decision
øke|en økning|increase
redusere|en reduksjon|reduce, reduction
undersøke|en undersøkelse|investigate, investigation` },
    { h: 'Heavy and light', p: 'The same content twice: first as an office would write it, then as a person would say it.', ex: `Kommunen vil foreta en vurdering av saken. = The municipality will carry out an assessment of the matter.
Kommunen vil vurdere saken. = The municipality will assess the matter.
Det skjedde en kraftig økning i prisene. = There was a sharp increase in prices.
Prisene økte kraftig. = Prices rose sharply.`, tip: `The Language Act asks public bodies to write clearly, in *klarspråk*. When you write yourself, choose the verb.` },
    { h: 'Formal joints', ex: `Tiltakene ble iverksatt i henhold til planen. = The measures were put into effect in accordance with the plan.
Med hensyn til økonomien er situasjonen alvorlig. = With regard to the economy, the situation is serious.
Hensikten med loven er å beskytte barn. = The purpose of the law is to protect children.
Omfanget av skadene er ukjent. = The extent of the damage is unknown.` }],
    q: `? The light version of «foreta en undersøkelse av»: => undersøke || undersøkelse || ha undersøkelser
? “in accordance with the law” => i henhold til loven || med hensyn til loven || i hensikt med loven
? The noun from «beslutte»: => beslutning || beslutthet || besluttskap
? Which sentence is *klarspråk*? => Vi svarer deg innen tre uker. || Besvarelse av henvendelsen vil bli foretatt innen tre uker. || Det vil bli gitt svar på henvendelsen innen en frist på tre uker.
t Prisene ___ kraftig. (increased) => økte` },

  { id: 'syntax', title: 'Hadde jeg visst det', en: 'Advanced word order',
    w: `både|both|conj
enten|either|conj
verken|neither|conj|hverken
med mindre|unless|conj
i og med at|given that, seeing that|conj
hvorvidt|whether (formal)|conj|om
idet|just as, at the moment when|conj
uavhengig av|regardless of|prep|uansett
så lenge|as long as|conj
desto|all the, the (more)|adv
ikke bare|not only|phr
også|also, too|adv
samisk|Sami|adj`,
    t: [{ h: 'If, without hvis', p: `Put the verb first and *hvis* disappears. With *hadde* and *skulle* this is common in good writing.`, ex: `Hadde jeg visst det, ville jeg ha ringt. = Had I known, I would have called.
Skulle det regne, flytter vi festen inn. = Should it rain, we'll move the party inside.
Kommer du for sent, er døra låst. = If you're late, the door will be locked.` },
    { h: 'Where light pronouns go', p: `An unstressed pronoun slips in **before** *ikke*. A noun stays after it. With two verbs, nothing moves.`, tb: `*pronoun|*noun|*two verbs
Jeg så ham ikke.|Jeg så ikke mannen.|Jeg har ikke sett ham.
Hun liker det ikke.|Hun liker ikke kaffe.|Hun vil ikke ha det.` },
    { h: 'Pairs that frame a sentence', ex: `Jo mer du leser, desto bedre skriver du. = The more you read, the better you write.
Hun snakker både norsk og samisk. = She speaks both Norwegian and Sami.
Enten går vi nå, eller så blir vi her. = Either we go now, or we stay here.
Ikke bare er det dyrt, det er også farlig. = Not only is it expensive, it's also dangerous.
Vi starter klokka ni i morgen, med mindre noe skjer. = We start at nine tomorrow, unless something happens.
Verken han eller jeg visste det. = Neither he nor I knew.`, tip: `After *desto* and a comparative, the verb comes before the subject: *desto bedre skriver du*.` }],
    q: `? «Hvis jeg hadde visst det» without *hvis*: => Hadde jeg visst det || Jeg hadde visst det || Visst hadde jeg det
? “I didn't see him.” => Jeg så ham ikke. || Jeg ikke så ham. || Jeg ham så ikke.
? Jo mer du øver, ___. => desto bedre blir du || desto blir du bedre || desto du bedre blir
? “unless something happens” => med mindre noe skjer || uten noe skjer || i og med at noe skjer
t ___ han eller jeg visste det. (Neither) => Verken || Hverken` },

  { id: 'hedging', title: 'Trolig og neppe', en: 'Saying exactly how sure you are',
    w: `trolig|probably, likely|adv|sannsynligvis || antakelig
antakelig|presumably|adv|antagelig || formodentlig
tilsynelatende|seemingly|adv
utvilsomt|undoubtedly|adv|uten tvil
neppe|hardly, unlikely|adv|knapt
etter alt å dømme|in all likelihood|phr
i utgangspunktet|in principle, to begin with|adv
i den grad|to the extent that|conj
tyde på|to indicate|v
tilsi|to suggest, to imply|v
forbehold|reservation, proviso|n
usikkerhet|uncertainty|m
nyansert|nuanced|adj
vesentlig|essential, considerable|adj`,
    t: [{ h: 'A scale of certainty', tb: `how sure|*adverb|English
very sure|utvilsomt|undoubtedly
quite sure|trolig, sannsynligvis|probably
a guess|antakelig|presumably
on the surface|tilsynelatende|seemingly
doubtful|neppe|hardly`, ex: `Prisene vil trolig øke. = Prices will probably rise.
Det blir neppe noen løsning i år. = There will hardly be a solution this year.` },
    { h: 'Let the evidence speak', ex: `Mye tyder på at klimaet endrer seg. = There is much to suggest that the climate is changing.
Tallene kan tolkes på flere måter. = The figures can be interpreted in several ways.
Erfaring tilsier at det tar tid. = Experience suggests that it takes time.
Det er grunn til å tro at behovet øker. = There is reason to believe that the need is growing.` },
    { h: 'Reservations', ex: `I utgangspunktet er jeg positiv, men jeg har ett forbehold. = In principle I'm positive, but I have one reservation.
I den grad det finnes et svar, er det sammensatt. = To the extent that there is an answer, it is complex.
Etter alt å dømme var det en ulykke. = In all likelihood it was an accident.
Vi bør ikke trekke for bastante konklusjoner. = We shouldn't draw overly categorical conclusions.` }],
    q: `? The most cautious claim is: => Tallene kan tyde på en endring. || Tallene beviser en endring. || Tallene viser utvilsomt en endring.
e *Det blir neppe regn* means… => It probably won't rain || It will definitely rain || It never rains
? Mye tyder ___ at prisene vil falle. => på || til || om
e *tilsynelatende* tells you that things… => may not be what they seem || are certain || are late
? “In principle I agree.” => I utgangspunktet er jeg enig. || Etter alt å dømme er jeg enig. || Neppe er jeg enig.` },

  { id: 'academic', title: 'Å drøfte en sak', en: 'Academic Norwegian',
    w: `drøfte|to discuss, to weigh|v|diskutere
redegjøre for|to give an account of|v
belyse|to shed light on|v
påvise|to demonstrate, to establish|v
sammenligne|to compare|v|sammenlikne
årsak|cause|m
virkning|effect|m|effekt
sammenheng|connection; context|m
forutsetning|precondition, assumption|m
motsetning|contrast, opposition|m
utfordring|challenge|m
funn|finding|n
omstridt|controversial|adj|kontroversiell
entydig|unambiguous, clear-cut|adj`,
    t: [{ h: 'What the task word asks for', tb: `*task word|what you do
redegjøre for|explain the facts, neutrally
drøfte|weigh arguments for and against
sammenligne|show similarities and differences
vurdere|judge, and give reasons
belyse|show an issue from several sides` },
    { h: 'Cause, effect and connection', ex: `Årsaken til konflikten er sammensatt. = The cause of the conflict is complex.
Det er en klar sammenheng mellom søvn og helse. = There is a clear connection between sleep and health.
Forskerne påviste en tydelig virkning. = The researchers demonstrated a clear effect.
Funnene er ikke entydige. = The findings are not clear-cut.` },
    { h: 'Moving through an argument', ex: `Denne teksten drøfter fordelene ved fjernarbeid. = This text discusses the advantages of remote work.
Innledningsvis vil jeg redegjøre for bakgrunnen. = To begin with, I will give an account of the background.
I motsetning til Finland har Norge egen valuta. = Unlike Finland, Norway has its own currency.
Avslutningsvis vil jeg peke på én utfordring. = In closing, I will point to one challenge.
Saken er fortsatt omstridt. = The issue is still controversial.` }],
    q: `e *Drøft* in an exam question tells you to… => weigh arguments on both sides || list the facts only || write a story
? Det er en sammenheng ___ søvn og helse. => mellom || med || av
? “the cause of the conflict” => årsaken til konflikten || årsaken av konflikten || årsaken fra konflikten
? “Unlike Finland” => I motsetning til Finland || I sammenheng med Finland || I forskjell av Finland
t Funnene er ikke ___. (clear-cut, plural) => entydige` },

  { id: 'formal', title: 'Med vennlig hilsen', en: 'Formal letters, complaints and appeals',
    w: `vedtak|official decision|n
avslag|rejection, refusal|n
begrunnelse|justification, grounds|m
henvendelse|inquiry|m
søker|applicant|m
saksbehandler|case officer|m
vedlegg|attachment|n
innvilge|to grant|v
klage|to complain; to appeal|v
vedrørende|regarding|prep|angående
herved|hereby|adv
snarest|as soon as possible|adv|snarest mulig
gjeldende|current, in force|adj
med vennlig hilsen|kind regards|phr|vennlig hilsen`,
    t: [{ h: 'The frame of a formal letter', p: `Norwegian letters are polite but short. There is no “Dear Sir”: begin with *Hei* or the name. Public offices write *du*, and so can you.`, ex: `Jeg viser til vedtaket av 3. mars. = I refer to the decision of 3 March.
Jeg skriver til dere vedrørende husleien. = I am writing to you regarding the rent.
Vedlagt følger en kopi av kontrakten. = A copy of the contract is attached.
Jeg ber om svar snarest mulig. = I ask for a reply as soon as possible.` },
    { h: 'Complaining effectively', ex: `Jeg klager herved på vedtaket. = I hereby appeal the decision.
Begrunnelsen er mangelfull. = The grounds given are insufficient.
Jeg ber dere vurdere saken på nytt. = I ask you to reconsider the case.
Jeg forventer at feilen blir rettet. = I expect the error to be corrected.`, tip: `The letter with the decision tells you how to appeal and how long you have. Look for the word *klagefrist*.` },
    { h: 'Reading the answer', ex: `Søknaden din er innvilget. = Your application has been granted.
Vi må dessverre avslå søknaden. = Unfortunately we must reject the application.
Gjeldende regler finner du på nettsiden. = You will find the current rules on the website.
Ta kontakt med saksbehandler ved spørsmål. = Contact the case officer if you have questions.` }],
    q: `? Open by referring to a decision: => Jeg viser til vedtaket av 3. mars. || Jeg ser på vedtaket av 3. mars. || Hva med vedtaket av 3. mars?
e *Søknaden er innvilget*: the application was… => approved || rejected || delayed
? “Kind regards” => Med vennlig hilsen || Med snill hilsen || Kjære hilsen
? Ask politely for a quick reply: => Jeg ber om svar snarest mulig. || Svar nå! || Dere må svare fort.
t “the attachment”: => vedlegget` },

  { id: 'nynorsk', title: 'Les nynorsk', en: 'Reading the other written Norwegian',
    w: `eg|Nynorsk for “jeg”, I|pron
ho|Nynorsk for “hun”, she|pron
dei|Nynorsk for “de”, they|pron
ikkje|Nynorsk for “ikke”, not|adv
kva|Nynorsk for “hva”, what|pron
kven|Nynorsk for “hvem”, who|pron
korleis|Nynorsk for “hvordan”, how|adv
kvifor|Nynorsk for “hvorfor”, why|adv
noko|Nynorsk for “noe”, something|pron
berre|Nynorsk for “bare”, only|adv
mykje|Nynorsk for “mye”, much|adv
frå|Nynorsk for “fra”, from|prep
heim|Nynorsk for “hjem”, home|adv`,
    t: [{ h: 'The other written standard', p: `A little over one pupil in ten has Nynorsk as their main written language. You will meet it on NRK, in letters from the state and in great literature, so learn to read it.`, tb: `*Nynorsk|*Bokmål|English
eg|jeg|I
ho, dei|hun, de|she, they
ikkje|ikke|not
kva, kven|hva, hvem|what, who
korleis, kvifor|hvordan, hvorfor|how, why
noko|noe|something
berre|bare|only` },
    { h: 'Patterns worth knowing', tb: `pattern|*Nynorsk|*Bokmål
kv- for hv-|kvit|hvit
ei, au, øy|veit, aust, heim|vet, øst, hjem
-ar plurals|bilar, bilane|biler, bilene
a-verbs|kastar, kasta|kaster, kastet
-leg for -lig|vanleg|vanlig
other nouns|ein skilnad|en forskjell` },
    { h: 'Read it', ex: `Eg veit ikkje kva dei vil. = I don't know what they want.
Kvifor kjem du ikkje heim? = Why aren't you coming home?
Ho bur på ein gard. = She lives on a farm.
Vi har ikkje sett noko. = We haven't seen anything.
Korleis har du det? = How are you?`, tip: `*ein* is *en*, *bur* is *bor* and *kjem* is *kommer*. Jon Fosse, who won the Nobel Prize in Literature in 2023, writes in Nynorsk.` }],
    q: `? The Bokmål for «ikkje»: => ikke || ingen || også
? The Bokmål for «Kvifor kjem du ikkje?» => Hvorfor kommer du ikke? || Hvordan kommer du ikke? || Hvem kommer ikke?
e *Ho veit det* means… => She knows it || He has seen it || Who knows it?
? The Nynorsk for «hva»: => kva || kven || kvar
t «Eg» in Bokmål: => jeg` },

  { id: 'tone', title: 'Mellom linjene', en: 'Irony, understatement and tone',
    w: `underdrivelse|understatement|m
ironi|irony|m
forbilde|role model|n
virkemiddel|literary device; means|n
antyde|to hint|v
skryte|to brag|v
beskjeden/beskjedent|modest|adj
tvetydig|ambiguous|adj
treffende|apt, well put|adj
nedlatende|condescending|adj
høflig|polite|adj
vemodig|wistful|adj
såkalt|so-called|adj
sta|stubborn|adj`,
    t: [{ h: 'Praise by understatement', p: `Bragging is frowned on, and so is gushing. *Janteloven*, the unwritten rule that you should not think you are somebody, still echoes in how people give and take praise.`, tb: `*you hear|it often means
Ikke verst.|Really good.
Det var ikke dumt.|Good idea.
Interessant.|I'm not sure I agree.
Ja, ja.|Oh well, let's leave it.` },
    { h: 'Softening', ex: `Jeg bare lurte på om du hadde tid. = I was just wondering if you had time.
Kunne det vært en idé å vente? = Might it be an idea to wait?
Jeg er kanskje litt gammeldags, men jeg liker brev. = I may be a bit old-fashioned, but I like letters.
Det er mulig jeg tar feil. = I may be wrong.` },
    { h: 'Reading a tone', p: 'Word choice shows the writer’s attitude. Compare a neutral word with one that judges.', tb: `*neutral|*loaded|the writer…
si|påstå|doubts it
en ekspert|en såkalt ekspert|mocks the title
be om|mase om|is annoyed
bestemt|sta|sees a fault, not a strength`, ex: `Tonen i artikkelen er nedlatende. = The tone of the article is condescending.
Forfatteren antyder mer enn hun sier. = The author hints at more than she says.
Slutten er bevisst tvetydig. = The ending is deliberately ambiguous.` }],
    q: `e A colleague says *Ikke verst!* about your work. They probably think it is… => really good || the worst || a mistake
? The most careful way to disagree: => Det er mulig jeg tar feil, men… || Du tar feil. || Det er bare tull.
? Calling someone «en såkalt ekspert» is… => nedlatende || høflig || beskjedent
? Forfatteren ___ mer enn hun sier. => antyder || skryter || innvilger
e *Janteloven* is about… => not thinking you're better than others || traffic rules || the right to roam` },

  { id: 'exam', title: 'Norskprøven C1', en: 'Summaries and arguments at the top level',
    w: `sammendrag|summary|n
problemstilling|issue, research question|m
innledning|introduction|m
avslutning|conclusion, ending|m
avsnitt|paragraph|n
standpunkt|position, stance|n
motargument|counterargument|n
tilhenger|supporter|m
motstander|opponent|m
påstand|claim|m
hovedpoeng|main point|n
ta stilling til|to take a position on|v
innvende|to object|v
gjengi|to reproduce, to render|v`,
    t: [{ h: 'What the official test asks', p: `The C1 test is built on academic language, and every task is at C1 level.`, tb: `part|what you do
Listening and writing (2 h 30 min)|Summarize a conversation in up to 350 words. Then argue a case in 300 to 400 words.
Reading and speaking (30 min to prepare)|Summarize one text. Compare two others and take a side. Then respond to a claim.`, tip: 'Formats change. Check prove.hkdir.no before you register.' },
    { h: 'Summarizing', p: 'Say whose view it is, use your own words, and leave out your opinion.', ex: `Samtalen dreier seg om hjemmekontor. = The conversation is about working from home.
Mannen er tilhenger av ordningen. = The man is in favour of the arrangement.
Kvinnen innvender at kontakten blir dårligere. = The woman objects that contact gets worse.
De er likevel enige om ett hovedpoeng. = They nevertheless agree on one main point.` },
    { h: 'Arguing a case', ex: `Spørsmålet er om skolen bør forby mobiltelefoner. = The question is whether schools should ban cell phones.
Først vil jeg ta for meg argumentene for et forbud. = First I will consider the arguments for a ban.
Motstanderne hevder at et forbud er umulig. = Opponents claim that a ban is impossible.
Dette argumentet holder imidlertid ikke. = This argument, however, does not hold.
Alt i alt veier fordelene tyngst. = All in all, the advantages weigh heaviest.` }],
    q: `e In a summary you should… => report the views in your own words || give your own opinion || copy the key sentences
? Kvinnen innvender ___ kontakten blir dårligere. => at || som || for
? Først vil jeg ta ___ meg argumentene for. => for || av || om
? The best closing sentence: => Alt i alt veier fordelene tyngst. || Jeg har ikke mer å si. || For det første er det billig.
t The opposite of «tilhenger»: => motstander` },
];

export const MORE_SCENES = [
  { id: 'fastlege', title: 'Hos fastlegen', en: 'At the family doctor', level: 'A2', place: 'Trondheim', decor: '🩺 🤒 💊', after: 'doctor', cast: { A: ['Legen', 'f'], B: ['Jonas', 'm'] },
    lines: `A Hei, kom inn! Hva kan jeg hjelpe deg med? = Hi, come in! What can I help you with?
B Jeg har hatt vondt i halsen i fire dager. = I've had a sore throat for four days.
A Har du hatt feber også? = Have you had a fever too?
B Ja, i går hadde jeg over trettiåtte grader. = Yes, yesterday I had over thirty-eight degrees.
A Jeg tar en titt. Halsen er ganske rød. = I'll take a look. Your throat is quite red.
B Må jeg ta medisin? = Do I have to take medicine?
A Nei, det er sikkert bare et virus. Drikk mye og hvil deg. = No, it's probably just a virus. Drink a lot and rest.
B Kan jeg gå på jobb i morgen? = Can I go to work tomorrow?
A Vent til du har vært uten feber i en hel dag. = Wait until you've been without a fever for a whole day.
B Det skal jeg gjøre. Takk for hjelpen! = I'll do that. Thanks for your help!
A Bare hyggelig. God bedring! = My pleasure. Get well soon!`,
    quiz: [['How long has Jonas been ill?', 'Four days', 'Since yesterday', 'A week'], ['What does the doctor recommend?', 'Rest and plenty to drink', 'A prescription', 'Going to work'], ['When can he go back to work?', 'After a full day without fever', 'Tomorrow', 'In four days']] },
  { id: 'visning', title: 'På visning', en: 'Viewing an apartment', level: 'A2', place: 'Bergen', decor: '🏠 🔑 ☔', after: 'place', cast: { A: ['Hanne', 'f'], B: ['Samir', 'm'] },
    lines: `A Velkommen! Leiligheten ligger i tredje etasje. = Welcome! The apartment is on the third floor.
B Så lyst det er her! Er det heis? = It's so bright in here! Is there an elevator?
A Nei, dessverre. Men trappa er ikke bratt. = No, unfortunately. But the stairs aren't steep.
B Hvor mange soverom er det? = How many bedrooms are there?
A To, og begge vender mot hagen, så det er stille. = Two, and both face the garden, so it's quiet.
B Er det lov å ha hund? = Are dogs allowed?
A Ja, hvis naboene er enige. = Yes, if the neighbours agree.
B Og hva koster det i måneden? = And how much is it a month?
A Fjorten tusen kroner, med strøm. = Fourteen thousand kroner, including electricity.
B Det er litt mer enn jeg hadde tenkt. Kan jeg ringe deg i morgen? = That's a little more than I had planned. Can I call you tomorrow?
A Selvfølgelig, men ikke vent for lenge. Mange er interessert! = Of course, but don't wait too long. Many people are interested!`,
    quiz: [['What does the building not have?', 'An elevator', 'A garden', 'Neighbours'], ['When can Samir have a dog?', 'If the neighbours agree', 'Never', 'Only in the garden'], ['What does Samir think of the rent?', 'A little more than planned', 'Surprisingly cheap', 'He forgets to ask']] },
  { id: 'jobbintervju', title: 'Jobbintervjuet', en: 'The job interview', level: 'B1', place: 'Stavanger', decor: '💼 ⚡ ☕', after: 'work', cast: { A: ['Kristin', 'f'], B: ['Mateo', 'm'] },
    lines: `A Hyggelig å møte deg, Mateo. Fant du fram? = Nice to meet you, Mateo. Did you find your way?
B Ja takk, jeg tok bussen, så det gikk fint. = Yes thanks, I took the bus, so it went fine.
A Fortell litt om deg selv. = Tell me a little about yourself.
B Jeg er utdannet ingeniør og har jobbet med vannkraft i fire år. = I'm trained as an engineer and have worked with hydropower for four years.
A Hvorfor vil du jobbe hos oss? = Why do you want to work with us?
B Fordi dere satser på fornybar energi, og fordi jeg vil lære mer. = Because you invest in renewable energy, and because I want to learn more.
A Hva vil du si er din svakeste side? = What would you say is your weakest point?
B Jeg er nok litt utålmodig. Jeg liker å bli ferdig med ting. = I'm probably a bit impatient. I like to get things finished.
A Det var et ærlig svar! Hvordan går det med norsken på møter? = That was an honest answer! How does your Norwegian hold up in meetings?
B Jeg forstår det meste, og jeg spør når jeg er usikker. = I understand most of it, and I ask when I'm unsure.
A Bra. Når kan du begynne? = Good. When can you start?
B Jeg har tre måneders oppsigelsestid, så fra første mars. = I have three months' notice, so from the first of March.`,
    quiz: [['What has Mateo worked with?', 'Hydropower', 'Oil', 'Teaching'], ['What is his weak point, according to him?', 'He is impatient', 'He is often late', 'He talks too much'], ['Why can’t he start at once?', 'He has three months’ notice', 'He is travelling', 'He has to learn Norwegian first']] },
  { id: 'nabo', title: 'Dugnad på lørdag', en: 'A neighbour who forgot', level: 'B1', place: 'Oslo', decor: '🧹 🏘️ 🧇', after: 'opinion', cast: { A: ['Grete', 'f'], B: ['Tom', 'm'] },
    lines: `A Hei, Tom! Jeg så deg ikke på dugnaden på lørdag. = Hi, Tom! I didn't see you at the work day on Saturday.
B Nei, jeg glemte den helt. Beklager! = No, I completely forgot it. Sorry!
A Det er tredje gang på rad, vet du. = That's the third time in a row, you know.
B Er det virkelig så farlig? Dere fikk jo gjort alt. = Is it really such a big deal? You got everything done, after all.
A Poenget er ikke arbeidet. Poenget er at vi gjør det sammen. = The point isn't the work. The point is that we do it together.
B Du har rett. Hva om jeg maler gjerdet i helgen? = You're right. What if I paint the fence this weekend?
A Det hadde vært fint! Men helst ikke alene. = That would be nice! But preferably not alone.
B Da spør jeg naboen i første etasje også. = Then I'll ask the neighbour on the first floor too.
A Perfekt. Jeg tar med kaffe og vafler. = Perfect. I'll bring coffee and waffles.
B Da kan jeg jo ikke si nei! = Well, then I can't say no!`,
    quiz: [['What is Grete’s main point?', 'Doing things together matters', 'The fence is ugly', 'Tom should pay a fine'], ['What does Tom offer to do?', 'Paint the fence', 'Make waffles', 'Move out'], ['*Er det virkelig så farlig?* here means…', 'Is it such a big deal?', 'Is it really dangerous?', 'Is it far away?']] },
  { id: 'vindkraft', title: 'Vindmøller på fjellet?', en: 'A radio debate about wind power', level: 'B2', place: 'Radiostudio', decor: '🎙️ 💨 ⛰️', after: 'reported', cast: { A: ['Programlederen', 'f'], B: ['Erik', 'm'], C: ['Solveig', 'f'] },
    lines: `A Velkommen til debatt. I dag snakker vi om vindkraft. Erik er ordfører, og Solveig er turguide. = Welcome to the debate. Today we're talking about wind power. Erik is mayor, and Solveig is a hiking guide.
B Kommunen trenger inntekter, og landet trenger fornybar strøm. = The municipality needs income, and the country needs renewable electricity.
C Det er det ingen som benekter. Men hvorfor må akkurat dette fjellet ofres? = No one denies that. But why does this particular mountain have to be sacrificed?
A Erik, ifølge en lokal undersøkelse er flertallet imot planene. = Erik, according to a local survey, the majority is against the plans.
B Riktignok, men mange sier også at de ønsker seg flere arbeidsplasser. = Admittedly, but many also say that they want more jobs.
C Arbeidsplassene kommer mens de bygger. Deretter forsvinner de. = The jobs come while they're building. Then they disappear.
B Det stemmer ikke helt. Vi har blitt lovet faste stillinger. = That's not quite right. We have been promised permanent positions.
C Løfter er bra, men jeg vil gjerne se dem skriftlig. = Promises are good, but I'd like to see them in writing.
A Finnes det et kompromiss? = Is there a compromise?
B Vi kan bygge færre turbiner og la den østlige delen være i fred. = We can build fewer turbines and leave the eastern part alone.
C Det hadde i det minste vært et sted å begynne. = That would at least be a place to start.
A Der må vi gi oss for i dag. Takk til dere begge. = We'll have to stop there for today. Thanks to you both.`,
    quiz: [['What is Erik’s main argument?', 'Income and renewable power', 'The view from the mountain', 'Cheaper hiking trips'], ['Why is Solveig sceptical about the jobs?', 'They disappear after construction', 'They are badly paid', 'They go to hiking guides'], ['How does Solveig react to the compromise?', 'She sees it as a possible start', 'She rejects it completely', 'She accepts all the plans']] },
  { id: 'bokprat', title: 'Hvem eier språket?', en: 'A panel on English and Norwegian', level: 'C1', place: 'Litteraturhuset', decor: '📚 💬 🎤', after: 'academic', cast: { A: ['Amina', 'f'], B: ['Professor Dahl', 'm'], C: ['Liv', 'f'] },
    lines: `A Du skriver at norsk er i ferd med å bli et språk for kjøkkenbordet. Er ikke det å sette det på spissen? = You write that Norwegian is turning into a language for the kitchen table. Isn't that overstating it?
B Jo, og det er meningen. Men se på forskningen: Stadig mer blir publisert på engelsk. = Yes, and that's the intention. But look at research: more and more is published in English.
C Jeg deler bekymringen, men ikke dommedagsstemningen. Språk har alltid lånt av hverandre. = I share the concern, but not the doomsday mood. Languages have always borrowed from each other.
B Lånordene er uproblematiske. Det jeg frykter, er at vi slutter å lage egne ord. = The loanwords are unproblematic. What I fear is that we stop making our own words.
A Kan du gi et eksempel? = Can you give an example?
B Ta fagspråket. I dag sier studentene mine bare «machine learning». = Take technical language. Today my students just say “machine learning”.
C Maskinlæring, mener du? = Maskinlæring, you mean?
B Der tok du meg! Ordet finnes altså, men hvem bruker det? = You got me there! So the word exists, but who uses it?
C Da er vel problemet vanene våre, ikke mangelen på ord. = Then the problem is surely our habits, not the lack of words.
A Og vaner lar seg som kjent endre. Takk for samtalen! = And habits, as we know, can be changed. Thank you for the conversation!`,
    quiz: [['What does Professor Dahl fear most?', 'That people stop making Norwegian words', 'That English words sound ugly', 'That students read too little'], ['What does Liv’s *Maskinlæring, mener du?* show?', 'A Norwegian word already exists', 'She didn’t understand him', 'The word is wrong'], ['What does Liv conclude?', 'The problem is habits, not vocabulary', 'English should be banned', 'There is no problem at all']] },
];

// infinitive|English|present|past|participle
export const VERBS = `snakke|to speak|snakker|snakket|snakket
jobbe|to work|jobber|jobbet|jobbet
bo|to live (reside)|bor|bodde|bodd
lære|to learn|lærer|lærte|lært
spise|to eat|spiser|spiste|spist
drikke|to drink|drikker|drakk|drukket
være|to be|er|var|vært
ha|to have|har|hadde|hatt
gå|to go, to walk|går|gikk|gått
komme|to come|kommer|kom|kommet
se|to see|ser|så|sett
ta|to take|tar|tok|tatt
gjøre|to do|gjør|gjorde|gjort
forstå|to understand|forstår|forstod|forstått
kjøpe|to buy|kjøper|kjøpte|kjøpt
reise|to travel|reiser|reiste|reist
vite|to know (a fact)|vet|visste|visst
stå|to stand|står|stod|stått
få|to get; may|får|fikk|fått
bli|to become; to stay|blir|ble|blitt
gi|to give|gir|ga|gitt
dra|to go, to leave; to pull|drar|dro|dratt
be|to ask (for)|ber|ba|bedt
la|to let|lar|lot|latt
sove|to sleep|sover|sov|sovet
kjøre|to drive|kjører|kjørte|kjørt
løpe|to run|løper|løp|løpt
synge|to sing|synger|sang|sunget
bære|to carry|bærer|bar|båret
le|to laugh|ler|lo|ledd
besøke|to visit|besøker|besøkte|besøkt
finne|to find|finner|fant|funnet
glemme|to forget|glemmer|glemte|glemt
lese|to read|leser|leste|lest
skrive|to write|skriver|skrev|skrevet
møte|to meet|møter|møtte|møtt
ringe|to call, to phone|ringer|ringte|ringt
kunne|can, to be able to|kan|kunne|kunnet
ville|to want to|vil|ville|villet
skulle|shall, to be going to|skal|skulle|skullet
måtte|must, to have to|må|måtte|måttet
burde|should, ought to|bør|burde|burdet
trenge|to need|trenger|trengte|trengt
prøve|to try|prøver|prøvde|prøvd
hjelpe|to help|hjelper|hjalp|hjulpet
vente|to wait|venter|ventet|ventet
låne|to borrow, to lend|låner|lånte|lånt
begynne|to begin|begynner|begynte|begynt
slutte|to stop, to quit|slutter|sluttet|sluttet
flytte|to move|flytter|flyttet|flyttet
ligge|to lie, to be located|ligger|lå|ligget
legge|to put, to lay|legger|la|lagt
sitte|to sit|sitter|satt|sittet
sette|to put, to place|setter|satte|satt
tro|to think, to believe|tror|trodde|trodd
mene|to be of the opinion|mener|mente|ment
håpe|to hope|håper|håpet|håpet
si|to say|sier|sa|sagt
spørre|to ask|spør|spurte|spurt
svare|to answer|svarer|svarte|svart
leke|to play|leker|lekte|lekt
huske|to remember|husker|husket|husket
pleie|to usually do|pleier|pleide|pleid
fortelle|to tell|forteller|fortalte|fortalt
vokse|to grow|vokser|vokste|vokst
anbefale|to recommend|anbefaler|anbefalte|anbefalt
regne|to rain; to calculate|regner|regnet|regnet
fryse|to freeze, to be cold|fryser|frøs|frosset
avlyse|to cancel|avlyser|avlyste|avlyst
velge|to choose|velger|valgte|valgt
angre|to regret|angrer|angret|angret
bestille|to order, to book|bestiller|bestilte|bestilt
spare|to save (money)|sparer|sparte|spart
søke|to apply; to search|søker|søkte|søkt
tjene|to earn|tjener|tjente|tjent
rekke|to make it in time|rekker|rakk|rukket
miste|to lose|mister|mistet|mistet
stjele|to steal|stjeler|stjal|stjålet
oppdage|to discover|oppdager|oppdaget|oppdaget
låse|to lock|låser|låste|låst
forsvinne|to disappear|forsvinner|forsvant|forsvunnet
ønske|to wish|ønsker|ønsket|ønsket
vinne|to win|vinner|vant|vunnet
drømme|to dream|drømmer|drømte|drømt
forandre|to change|forandrer|forandret|forandret
bygge|to build|bygger|bygde|bygd
selge|to sell|selger|solgte|solgt
åpne|to open|åpner|åpnet|åpnet
stenge|to close|stenger|stengte|stengt
lage|to make|lager|lagde|laget
behandle|to treat; to process|behandler|behandlet|behandlet
vedta|to pass (a law)|vedtar|vedtok|vedtatt
tillate|to allow|tillater|tillot|tillatt
forby|to forbid|forbyr|forbød|forbudt
slå|to hit|slår|slo|slått
holde|to hold, to keep|holder|holdt|holdt
kaste|to throw|kaster|kastet|kastet
bestå|to consist; to pass (a test)|består|bestod|bestått
stole|to trust|stoler|stolte|stolt
delta|to take part|deltar|deltok|deltatt
bidra|to contribute|bidrar|bidro|bidratt
påvirke|to influence|påvirker|påvirket|påvirket
øke|to increase|øker|økte|økt
redusere|to reduce|reduserer|reduserte|redusert
støtte|to support|støtter|støttet|støttet
skje|to happen|skjer|skjedde|skjedd
bety|to mean|betyr|betydde|betydd
virke|to seem; to work|virker|virket|virket
ligne|to resemble|ligner|lignet|lignet
mangle|to lack, to be missing|mangler|manglet|manglet
hevde|to claim|hevder|hevdet|hevdet
påstå|to allege|påstår|påstod|påstått
innrømme|to admit|innrømmer|innrømmet|innrømmet
nekte|to deny; to refuse|nekter|nektet|nektet
foreslå|to suggest|foreslår|foreslo|foreslått
understreke|to emphasize|understreker|understreket|understreket
bekrefte|to confirm|bekrefter|bekreftet|bekreftet
anklage|to accuse|anklager|anklaget|anklaget
stemme|to vote|stemmer|stemte|stemt
oppnå|to achieve|oppnår|oppnådde|oppnådd
unngå|to avoid|unngår|unngikk|unngått
klare|to manage|klarer|klarte|klart
hindre|to prevent|hindrer|hindret|hindret
nøle|to hesitate|nøler|nølte|nølt
utsette|to postpone; to expose|utsetter|utsatte|utsatt
tvinge|to force|tvinger|tvang|tvunget
kjenne|to know (a person); to feel|kjenner|kjente|kjent
bruke|to use; to spend|bruker|brukte|brukt
tilbringe|to spend (time)|tilbringer|tilbrakte|tilbrakt
lure|to trick; to wonder|lurer|lurte|lurt
overse|to ignore; to overlook|overser|overså|oversett
iverksette|to put into effect|iverksetter|iverksatte|iverksatt
foreta|to carry out|foretar|foretok|foretatt
tilsi|to suggest, to imply|tilsier|tilsa|tilsagt
drøfte|to discuss, to weigh|drøfter|drøftet|drøftet
belyse|to shed light on|belyser|belyste|belyst
påvise|to demonstrate|påviser|påviste|påvist
sammenligne|to compare|sammenligner|sammenlignet|sammenlignet
innvilge|to grant|innvilger|innvilget|innvilget
klage|to complain; to appeal|klager|klaget|klaget
antyde|to hint|antyder|antydet|antydet
skryte|to brag|skryter|skrøt|skrytt
innvende|to object|innvender|innvendte|innvendt
gjengi|to reproduce, to render|gjengir|gjenga|gjengitt`;
