// Norwegian reading texts (A1 to C1) and timed speaking and writing tasks.
// text: one sentence per line, "norsk = English"; an empty line starts a new paragraph.
// q: one question per line, "question => right || wrong || wrong ## why"
export const READINGS = [
  // ------------------------------------------------------------------ A1
  { id: 'ingrid', level: 'A1', kind: 'Introduction', title: 'Jeg heter Ingrid', en: 'Ingrid introduces herself', after: 'verbs',
    gloss: { nord: 'north' },
    text: `Hei! Jeg heter Ingrid. = Hi! My name is Ingrid.
Jeg er tjueseks år gammel og bor i Trondheim. = I'm twenty-six years old and live in Trondheim.
Jeg kommer fra en liten by i nord. = I come from a small town in the north.
Jeg jobber på en skole, og jeg er også student. = I work at a school, and I'm also a student.

Jeg har en bror og en søster. = I have a brother and a sister.
Broren min heter Sindre, og han bor i Oslo. = My brother is called Sindre, and he lives in Oslo.
Jeg liker kaffe, bøker og snø. = I like coffee, books and snow.
Jeg liker ikke fisk! = I don't like fish!`,
    q: `Hvor bor Ingrid? => i Trondheim || i Oslo || i nord
Hvor gammel er hun? => 26 år || 20 år || 62 år
Hva liker hun ikke? => fisk || snø || kaffe
Hvem er Sindre? => broren til Ingrid || sønnen til Ingrid || en venn` },
  { id: 'loppemarked', level: 'A1', kind: 'Poster', title: 'Loppemarked på lørdag', en: 'A flea market at the school', after: 'time',
    gloss: { loppemarked: 'flea market', leker: 'toys', poser: 'bags', gratis: 'free (of charge)', inngang: 'entrance, admission', møbler: 'furniture', vafler: 'waffles', ved: 'by, at' },
    text: `Loppemarked på Solvang skole = Flea market at Solvang School

Lørdag 12. mai fra klokka 10 til klokka 15. = Saturday 12 May from 10 a.m. to 3 p.m.
Vi selger bøker, klær, møbler og leker. = We're selling books, clothes, furniture and toys.
Kaffe og vafler koster 30 kroner. = Coffee and waffles cost 30 kroner.
Gratis inngang! = Free admission!
Ta med poser. = Bring bags.
Bussen stopper rett ved skolen. = The bus stops right by the school.`,
    q: `Når er loppemarkedet? => på lørdag || på søndag || hver dag
Når slutter det? => klokka 15 || klokka 10 || klokka 12
Hva koster 30 kroner? => kaffe og vafler || inngangen || bøkene ## *Gratis inngang*: getting in is free.
Hva bør du ta med? => poser || møbler || vafler` },
  // ------------------------------------------------------------------ A2
  { id: 'lofoten', level: 'A2', kind: 'Email', title: 'Hilsen fra Lofoten', en: 'A friend writes from her vacation', after: 'perfect',
    gloss: { kort: 'cards; short', kakao: 'hot chocolate', midnattssola: 'the midnight sun', klem: 'hug', fiske: 'to fish', bildene: 'the pictures', lyst: 'desire (ha lyst til: to feel like)', hilsen: 'greeting', sko: 'shoe', spilte: 'played', vise: 'to show' },
    text: `Hei, Nora! = Hi, Nora!
Nå har jeg vært i Lofoten i fire dager, og det er helt nydelig her. = I've been in Lofoten for four days now, and it's absolutely lovely here.
Vi bor i en rød hytte rett ved sjøen. = We're staying in a red cabin right by the sea.
Den første dagen regnet det hele tiden, så vi spilte kort og drakk kakao. = The first day it rained the whole time, so we played cards and drank hot chocolate.
Men i går gikk vi opp på et fjell og så midnattssola! = But yesterday we hiked up a mountain and saw the midnight sun!

Jeg har også prøvd å fiske. = I've also tried fishing.
Amir fikk tre fisker, men jeg fikk bare en gammel sko. = Amir caught three fish, but I only caught an old shoe.
Vi reiser hjem på søndag. = We're travelling home on Sunday.
Har du lyst til å spise middag hos meg neste uke? = Do you feel like having dinner at my place next week?
Da kan jeg vise deg bildene. = Then I can show you the pictures.
Klem fra Selma = Hugs from Selma`,
    q: `Hvor lenge har Selma vært i Lofoten? => fire dager || tre dager || en uke
Hva gjorde de den første dagen? => De spilte kort. || De gikk på fjellet. || De fisket.
Hva fikk Selma da hun fisket? => en gammel sko || tre fisker || en stor laks
Hvorfor skriver hun om middag? => Hun vil invitere Nora. || Hun er sulten. || Hun har laget fisk.` },
  { id: 'leie', level: 'A2', kind: 'Ad', title: 'Leilighet til leie', en: 'An apartment for rent in Oslo', after: 'place',
    gloss: { leie: 'rent', leien: 'the rent', kvadratmeter: 'square metres', balkong: 'balcony', bakgård: 'courtyard', rolig: 'quiet, calm', røyker: 'smokes', dyr: 'animal, pet; expensive', visning: 'viewing', strøm: 'electricity', inkludert: 'included', mot: 'towards, facing', åpent: 'open' },
    text: `Lys leilighet på Grünerløkka = Bright apartment in Grünerløkka

Koselig leilighet på 45 kvadratmeter i fjerde etasje. = Cosy 45-square-metre apartment on the fourth floor.
Stue med åpent kjøkken, ett soverom og nytt bad. = Living room with open kitchen, one bedroom and a new bathroom.
Stor balkong mot en stille bakgård. = Large balcony facing a quiet courtyard.

Leien er 14 500 kroner i måneden, og internett er inkludert. = The rent is 14,500 kroner a month, and internet is included.
Strøm betaler du selv. = You pay for electricity yourself.
Leiligheten er ledig fra 1. august. = The apartment is available from 1 August.
Vi ser etter en rolig person som ikke røyker. = We're looking for a quiet person who doesn't smoke.
Dyr er dessverre ikke tillatt. = Unfortunately, pets are not allowed.
Ring Kari etter klokka 16 for å avtale visning. = Call Kari after 4 p.m. to arrange a viewing.`,
    q: `Hva er inkludert i leien? => internett || strøm || frokost
Hvem passer leiligheten for? => en rolig person uten dyr || en familie med hund || en som røyker
Når kan man flytte inn? => i august || i april || i dag
Hva må du gjøre for å se leiligheten? => ringe Kari || skrive et brev || betale 14 500 kroner` },
  { id: 'dugnad', level: 'A2', kind: 'Notice', title: 'Dugnad i bakgården', en: 'A notice to the neighbours', after: 'duration',
    gloss: { dugnad: 'unpaid work done together', bakgården: 'the courtyard', rake: 'to rake', løv: 'leaves', male: 'to paint', benkene: 'the benches', rydde: 'to tidy', kjelleren: 'the basement', hansker: 'gloves', styret: 'the board (of the building)', brus: 'soda', postkassene: 'the mailboxes', lista: 'the list', innen: 'by, within', gjerne: 'gladly (ta gjerne med: feel free to bring)', trappa: 'the stairs', kjære: 'dear', hilsen: 'greetings from' },
    text: `Kjære naboer! = Dear neighbours!
Nå er våren her, og det er tid for dugnad. = Spring is here now, and it's time for a work day.
Vi møtes i bakgården onsdag klokka 17.30. = We'll meet in the courtyard on Wednesday at 5:30 p.m.
Vi skal rake løv, male benkene og rydde i kjelleren. = We're going to rake leaves, paint the benches and tidy the basement.
Alle kan hjelpe til med noe, også barna. = Everyone can help with something, including the children.

Ta gjerne med hansker. = Feel free to bring gloves.
Styret kjøper pizza og brus til alle som kommer. = The board will buy pizza and soda for everyone who comes.
Kan du ikke komme? = Can't you come?
Da kan du vaske trappa en annen dag. = Then you can wash the stairs another day.
Skriv deg på lista ved postkassene innen mandag. = Put your name on the list by the mailboxes by Monday.
Hilsen styret = Regards, the board`,
    q: `Hva er en dugnad? => Naboene arbeider sammen uten lønn. || Naboene har fest. || Naboene betaler mer i leie.
Hva skal de male? => benkene || trappa || kjelleren
Hva får alle som kommer? => pizza og brus || hansker || penger
Du kan ikke komme på onsdag. Hva kan du gjøre? => vaske trappa en annen dag || kjøpe pizza || ingenting` },
  { id: 'bestemor', level: 'A2', kind: 'Story', title: 'Somrene hos bestemor', en: 'A childhood memory with a horse', after: 'when',
    gloss: { hest: 'horse', egg: 'egg, eggs', mørkt: 'dark', gråt: 'cried', bak: 'behind', foran: 'in front of', sakte: 'slowly', hentet: 'fetched', het: 'was called', bort: 'away (gå seg bort: to get lost)', frokost: 'breakfast', fjord: 'fjord' },
    text: `Da jeg var liten, var jeg hos bestemor hver sommer. = When I was little, I stayed with Grandma every summer.
Hun bodde på en liten gård ved en fjord. = She lived on a small farm by a fjord.
Hver morgen hentet vi egg, og etterpå spiste vi frokost ute. = Every morning we fetched eggs, and afterwards we ate breakfast outside.
Bestemor hadde en gammel hest som het Balder. = Grandma had an old horse called Balder.
Jeg var litt redd for ham fordi han var så stor. = I was a little afraid of him because he was so big.

En dag gikk jeg meg bort i skogen. = One day I got lost in the forest.
Det begynte å bli mørkt, og jeg gråt. = It was starting to get dark, and I cried.
Plutselig hørte jeg noe bak meg. = Suddenly I heard something behind me.
Det var Balder! = It was Balder!
Han gikk sakte foran meg helt hjem til gården. = He walked slowly in front of me all the way home to the farm.
Etter den dagen var jeg aldri redd for ham igjen. = After that day I was never afraid of him again.`,
    q: `Hvor bodde bestemor? => på en gård ved en fjord || i en by || i skogen
Hvorfor var barnet redd for Balder? => Han var så stor. || Han var sint. || Han var ute om natten.
Hva skjedde i skogen? => Barnet fant ikke veien hjem. || Balder forsvant. || Bestemor ble syk.
Hvem hjalp barnet hjem? => hesten || bestemor || en nabo` },
  // ------------------------------------------------------------------ B1
  { id: 'hjemmekontor', level: 'B1', kind: 'Blog', title: 'Tre dager hjemme', en: 'A year of working from home', after: 'work',
    gloss: { hjemmefra: 'from home', fornøyd: 'satisfied, happy', slapp: 'didn’t have to (å slippe)', kø: 'line; traffic jam', merket: 'noticed', manglet: 'was missing', skjermen: 'the screen', enkle: 'simple', hjemmekontor: 'home office, working from home', balanse: 'balance', kjøkkenbordet: 'the kitchen table', lunsj: 'lunch', lunsjen: 'lunch', pris: 'price; sette pris på: to appreciate', kontoret: 'the office', enn: 'than' },
    text: `For et år siden begynte jeg å jobbe hjemmefra tre dager i uken. = A year ago I started working from home three days a week.
Først var jeg veldig fornøyd. = At first I was very happy.
Jeg slapp å stå i kø, og jeg kunne sove en time lenger. = I didn't have to sit in traffic, and I could sleep an hour longer.
Jeg rakk til og med å gå en tur før det første møtet. = I even had time for a walk before the first meeting.

Men etter noen måneder merket jeg at noe manglet. = But after a few months I noticed that something was missing.
Jeg snakket nesten ikke med noen, og lunsjen spiste jeg foran skjermen. = I hardly talked to anyone, and I ate lunch in front of the screen.
Det var også vanskelig å slutte å jobbe, fordi PC-en alltid sto på kjøkkenbordet. = It was also hard to stop working, because the computer was always on the kitchen table.

Nå har jeg laget noen enkle regler. = Now I have made some simple rules.
Jeg slår av maskinen klokka fire, og jeg spiser lunsj med en nabo som også jobber hjemme. = I turn off the machine at four, and I eat lunch with a neighbour who also works at home.
På tirsdager og torsdager drar jeg på kontoret, og da setter jeg mer pris på kollegaene mine enn før. = On Tuesdays and Thursdays I go to the office, and then I appreciate my colleagues more than before.
For meg er ikke hjemmekontor bare bra eller bare dårlig. = For me, working from home isn't just good or just bad.
Det handler om å finne en balanse. = It's about finding a balance.`,
    q: `Hva likte forfatteren i begynnelsen? => å slippe køen og sove lenger || å spise foran skjermen || å møte kollegaene oftere
Hva var problemet etter noen måneder? => Det ble ensomt og vanskelig å ta fri. || Sjefen var misfornøyd. || PC-en ble ødelagt.
Hvilken regel har forfatteren laget? => Maskinen slås av klokka fire. || Ingen møter før lunsj. || Alltid lunsj på kontoret.
Hva er konklusjonen? => Man må finne en balanse. || Hjemmekontor bør forbys. || Alle bør jobbe hjemme hver dag.` },
  { id: 'pusur', level: 'B1', kind: 'Local news', title: 'Katten kom hjem etter tre år', en: 'A cat comes home after three years', after: 'pluperfect',
    gloss: { håpet: 'the hope', lengst: 'longest (for lengst: long ago)', spøk: 'joke', lette: 'searched (å lete)', hang: 'hung', plakater: 'posters', bonde: 'farmer', mager: 'thin, skinny', låven: 'the barn', unna: 'away', dyrlegen: 'the vet', chip: 'chip', eieren: 'the owner', plassen: 'the spot, the place', sofaen: 'the couch', borte: 'gone, away', nesten: 'almost', vinterkveld: 'winter evening' },
    text: `Familien Berg på Hamar hadde for lengst gitt opp håpet da telefonen ringte på mandag. = The Berg family in Hamar had long since given up hope when the phone rang on Monday.
«Jeg trodde det var en spøk», sier Anne Berg. = “I thought it was a joke,” says Anne Berg.
Katten Pusur forsvant en vinterkveld for tre år siden. = Pusur the cat disappeared one winter evening three years ago.
Familien lette i flere uker og hang opp plakater over hele byen. = The family searched for several weeks and put up posters all over town.

Forrige uke fant en bonde en mager katt i låven sin, nesten førti kilometer unna. = Last week a farmer found a skinny cat in his barn, almost forty kilometres away.
Han tok den med til dyrlegen, som oppdaget at katten hadde en chip. = He took it to the vet, who discovered that the cat had a chip.
Dermed fant de både navnet og telefonnummeret til eieren. = That's how they found both the name and the phone number of the owner.
«Pusur gikk rett til den gamle plassen sin i sofaen, som om han aldri hadde vært borte», forteller Anne. = “Pusur went straight to his old spot on the couch, as if he had never been away,” says Anne.
Hvor katten har vært i tre år, får de nok aldri vite. = Where the cat has been for three years, they will probably never know.`,
    q: `Hva trodde Anne da telefonen ringte? => at noen tullet med henne || at katten var død || at det var dyrlegen
Hvor ble katten funnet? => hos en bonde langt unna || i nabohuset || i sofaen
Hvordan fant de eieren? => Katten hadde en chip. || De så en plakat. || Bonden kjente Anne.
Hva gjorde Pusur da han kom hjem? => Han la seg på den gamle plassen sin. || Han stakk av igjen. || Han gjemte seg i låven.` },
  { id: 'mobil', level: 'B1', kind: 'Discussion forum', title: 'Bør mobilen ut av skolen?', en: 'Three views on cell phones at school', after: 'opinion',
    gloss: { forbud: 'ban', mobilen: 'the cell phone', mobilene: 'the cell phones', samlet: 'collected (samle inn)', roligere: 'calmer', timene: 'the classes', elevene: 'the pupils', pausene: 'the breaks', tak: 'hold (få tak i: to get hold of); roof', samarbeide: 'to cooperate, to work together', riktig: 'correctly', forbudt: 'forbidden', tillatt: 'allowed', begge: 'both' },
    text: `Mina, 16 år: Jeg er imot et forbud. = Mina, 16: I'm against a ban.
Vi bruker mobilen til å slå opp ord og til å samarbeide. = We use our phones to look up words and to work together.
I stedet for å forby den, bør skolen lære oss å bruke den riktig. = Instead of banning it, the school should teach us to use it properly.

Henrik, lærer: Jeg er uenig. = Henrik, teacher: I disagree.
Etter at vi samlet inn mobilene, har det blitt roligere i timene. = Since we collected the phones, it has become calmer in class.
Elevene snakker mer sammen i pausene, og flere spiller fotball. = The pupils talk more during breaks, and more of them play soccer.
En ulempe er at noen foreldre blir usikre når de ikke får tak i barna sine. = One disadvantage is that some parents get worried when they can't reach their children.

Samira, mor: Jeg ser fordeler med begge løsningene. = Samira, mother: I see advantages to both solutions.
Kanskje kan mobilen være forbudt i timene, men tillatt i lunsjen? = Maybe phones can be forbidden in class, but allowed at lunch?
Det viktigste er at elevene får være med på å lage reglene. = The most important thing is that the pupils get to help make the rules.`,
    q: `Hva mener Mina? => Skolen bør lære elevene å bruke mobilen riktig. || Mobilen bør forbys helt. || Mobilen er bare til bråk.
Hva har skjedd på skolen til Henrik? => Det er roligere i timene. || Foreldrene har klaget på fotballen. || Elevene snakker mindre sammen.
Hvem foreslår et kompromiss? => Samira || Henrik || Mina
Hva er viktigst for Samira? => at elevene er med på å bestemme || at reglene er strenge || at barna alltid svarer` },
  { id: 'tur', level: 'B1', kind: 'Article', title: 'Søndag på tur', en: 'Why Norwegians go hiking, and the right to roam', after: 'fixedpreps',
    gloss: { nordmann: 'Norwegian (person)', halvtime: 'half an hour', allemannsretten: 'the right to roam', ferdes: 'to move about, to travel', fritt: 'freely', naturen: 'nature', utmark: 'uncultivated land', privat: 'private', grunn: 'ground, land; reason', plukke: 'to pick', bær: 'berry, berries', telt: 'tent', teltet: 'the tent', hovedregel: 'general rule', tenne: 'to light', bål: 'campfire', sekken: 'the backpack', appelsin: 'orange', termos: 'thermos', stien: 'the trail', hverandre: 'each other', minst: 'at least', nærmeste: 'nearest', midten: 'the middle' },
    text: `Spør du en nordmann hva hun skal gjøre på søndag, er svaret ofte «gå på tur». = If you ask a Norwegian what she's doing on Sunday, the answer is often “going for a hike”.
En tur kan være alt fra en halvtime i skogen til en hel dag på fjellet. = A hike can be anything from half an hour in the forest to a whole day in the mountains.
Det trenger ikke å være vanskelig, og det koster nesten ingenting. = It doesn't have to be difficult, and it costs almost nothing.

En av grunnene til at så mange går på tur, er allemannsretten. = One of the reasons so many people go hiking is the right to roam.
Den gir alle rett til å ferdes fritt i naturen, også på privat grunn i utmark. = It gives everyone the right to move freely in nature, even on private uncultivated land.
Du kan plukke bær og sove i telt, så lenge du viser hensyn og rydder etter deg. = You can pick berries and sleep in a tent, as long as you show consideration and clean up after yourself.
Teltet må stå minst 150 meter fra nærmeste hus. = The tent must be at least 150 metres from the nearest house.
Fra midten av april til midten av september er det som hovedregel forbudt å tenne bål i skogen. = From mid-April to mid-September it is, as a general rule, forbidden to light a campfire in the forest.

I sekken har mange med seg appelsin, sjokolade og kaffe på termos. = Many people carry an orange, chocolate and a thermos of coffee in their backpack.
Når du møter andre på stien, er det vanlig å si hei, selv om dere ikke kjenner hverandre. = When you meet others on the trail, it's usual to say hi, even if you don't know each other.`,
    q: `Hva er allemannsretten? => retten til å bruke naturen fritt || retten til å eie skog || retten til å ta fri på søndag
Hvor kan du sette opp telt? => minst 150 meter fra nærmeste hus || i hagen til naboen || bare på campingplasser
Når er det vanligvis forbudt å tenne bål i skogen? => om sommeren || om vinteren || hele året
Hva er vanlig når man møter fremmede på tur? => å hilse || å se ned || å dele maten` },
  // ------------------------------------------------------------------ B2
  { id: 'matsvinn', level: 'B2', kind: 'Article', title: 'Maten vi kaster', en: 'Why good food ends up in the garbage', after: 'connectors',
    gloss: { havner: 'ends up', mengder: 'quantities', spiselig: 'edible', søpla: 'the garbage', husholdninger: 'households', henger: 'hangs (henge sammen: to fit together, to be explained)', frister: 'tempts; deadlines', datomerkingen: 'the date labelling', forbruksdag: 'day of use (siste forbruksdag: use-by date)', varer: 'goods; lasts', produsenter: 'producers', pakkene: 'the packages', redusert: 'reduced', kjøleskapet: 'the fridge', vaner: 'habits', måltider: 'meals', fryseren: 'the freezer', sanser: 'senses', lukt: 'smell', smak: 'taste', galt: 'wrong', side: 'side (på sin side: for their part)' },
    text: `De fleste er enige om at det er galt å kaste mat. = Most people agree that it is wrong to throw away food.
Likevel havner store mengder spiselig mat i søpla hvert år, og mye av den kommer fra vanlige husholdninger. = Even so, large amounts of edible food end up in the garbage every year, and much of it comes from ordinary households.
Hvordan henger det sammen? = How can that be?

En forklaring er at vi handler uten plan. = One explanation is that we shop without a plan.
Tilbud som «tre for to» frister oss til å kjøpe mer enn vi trenger. = Offers such as “three for two” tempt us to buy more than we need.
Dessuten misforstår mange datomerkingen. = Besides, many people misunderstand the date labels.
«Best før» betyr ikke at maten er dårlig etter denne datoen. = “Best before” does not mean that the food is bad after this date.
«Siste forbruksdag» gjelder derimot varer som faktisk kan bli farlige å spise. = “Use by”, on the other hand, applies to goods that can actually become dangerous to eat.
Derfor skriver flere produsenter nå «best før, men ikke dårlig etter» på pakkene. = That is why several producers now write “best before, but not bad after” on their packages.

Butikkene har på sin side begynt å selge varer som snart går ut på dato, til redusert pris. = Stores, for their part, have begun to sell goods that will soon expire at a reduced price.
Riktignok løser ikke dette hele problemet, ettersom maten fortsatt kan bli liggende i kjøleskapet hjemme. = Admittedly, this does not solve the whole problem, since the food can still be left lying in the fridge at home.
Det er de små vanene som betyr mest: å planlegge måltider, bruke fryseren og stole på egne sanser. = It is the small habits that matter most: planning meals, using the freezer and trusting your own senses.
Se, lukt og smak før du kaster. = Look, smell and taste before you throw it away.`,
    q: `Hva er hovedpoenget i teksten? => Små vaner hjemme kan redusere matsvinnet. || Butikkene har hele ansvaret. || Datomerkingen bør fjernes.
Hva er forskjellen på de to datomerkingene? => Bare «siste forbruksdag» handler om fare. || «Best før» er strengest. || De betyr det samme.
Hvorfor er ikke nedsatte priser nok? => Maten kan fortsatt bli liggende hjemme. || Butikkene taper penger. || Ingen vil kjøpe varene.
«Riktignok» brukes her for å… => innrømme en begrensning || gi en ordre || avslutte teksten` },
  { id: 'leila', level: 'B2', kind: 'Interview', title: 'Hun ville ikke bli lege', en: 'From medical school to a bakery', after: 'reported',
    gloss: { driver: 'runs (a business); drives', bakeri: 'bakery', medisinstudiet: 'medical school', oppskrifter: 'recipes', forelesningene: 'the lectures', nøye: 'carefully', gjennom: 'through', feil: 'mistake (ta feil: to be wrong)', pasientene: 'the patients', pinlig: 'embarrassing', nittenåring: 'nineteen-year-old', bortkastet: 'wasted', ombestemme: 'ombestemme seg: to change one’s mind', disiplin: 'discipline', studiet: 'the degree, the studies', vekkerklokka: 'the alarm clock', selv: 'herself; self; even' },
    text: `Alle i familien til Leila Haddad er leger. = Everyone in Leila Haddad's family is a doctor.
Selv driver hun et bakeri i Drammen. = She herself runs a bakery in Drammen.
Vi spurte henne hvordan det gikk til. = We asked her how it came about.

«Jeg begynte faktisk på medisinstudiet», forteller hun. = “I actually started medical school,” she says.
«Men jeg satt og leste oppskrifter under forelesningene.» = “But I sat reading recipes during the lectures.”
Etter to år sa hun til foreldrene at hun ville slutte. = After two years she told her parents that she wanted to quit.
Faren spurte om hun hadde tenkt nøye gjennom det, og moren sa ingenting på en uke. = Her father asked if she had thought it through carefully, and her mother said nothing for a week.

I dag innrømmer faren at han tok feil. = Today her father admits that he was wrong.
Han skal til og med ha fortalt pasientene sine hvor de kan kjøpe byens beste brød. = He is even said to have told his patients where they can buy the best bread in town.
«Det er litt pinlig, men jeg er stolt av ham også», ler Leila. = “It's a little embarrassing, but I'm proud of him too,” laughs Leila.
Hva ville hun ha sagt til seg selv som nittenåring? = What would she have said to herself at nineteen?
«At det ikke er bortkastet å ombestemme seg», svarer hun etter en liten pause. = “That it isn't a waste to change your mind,” she answers after a short pause.
«Jeg lærte mye om disiplin på studiet, og den trenger jeg når vekkerklokka ringer klokka tre.» = “I learned a lot about discipline at university, and I need it when the alarm clock rings at three.”`,
    q: `Hvorfor sluttet Leila på medisinstudiet? => Hun var mer interessert i baking. || Hun fikk dårlige karakterer. || Foreldrene ba henne om det.
Hvordan reagerte moren? => Hun var taus i en uke. || Hun ble glad. || Hun stilte mange spørsmål.
«Han skal ha fortalt pasientene sine» betyr at… => noen sier at han har gjort det || han har planer om å gjøre det || han må gjøre det
Hva mener Leila om årene på studiet? => De var ikke bortkastet. || De var en stor feil. || De var de beste i livet hennes.` },
  { id: 'talemal', level: 'B2', kind: 'Article', title: 'Snakk som du er', en: 'Why dialects are everywhere in Norway', after: 'dialects',
    gloss: { omvendt: 'the other way round', talemål: 'spoken language', bestemte: 'decided', undervisningen: 'the teaching', foregå: 'to take place', vidt: 'widely (så vidt mulig: as far as possible)', talerstolen: 'the rostrum', statsråd: 'cabinet minister', alvor: 'seriousness (ta på alvor: to take seriously)', status: 'status', forbindes: 'is associated', makt: 'power', knote: 'to mix dialects in an artificial way', blande: 'to mix', kunstig: 'artificial', mangfoldet: 'the diversity', frustrerende: 'frustrating', skamme: 'skamme seg: to be ashamed', gjenta: 'to repeat', itj: 'not (Trøndelag dialect)', æ: 'I (dialect)', veit: 'know(s) (dialect, Nynorsk)', lytte: 'to listen', rådet: 'the advice', legge: 'legge om: to change, to switch' },
    text: `I mange land lærer barn å legge om språket når de begynner på skolen. = In many countries, children learn to change the way they speak when they start school.
I Norge er det nærmest omvendt. = In Norway it is almost the other way round.
Allerede i 1878 bestemte Stortinget at undervisningen så vidt mulig skulle foregå på barnas eget talemål. = As early as 1878, Parliament decided that teaching should, as far as possible, take place in the children's own spoken language.

Derfor hører du dialekter overalt, også i nyhetene og fra talerstolen på Stortinget. = That is why you hear dialects everywhere, including on the news and from the rostrum in Parliament.
En statsråd fra Finnmark trenger ikke å snakke som en fra Oslo for å bli tatt på alvor. = A cabinet minister from Finnmark doesn't need to speak like someone from Oslo to be taken seriously.

Det betyr ikke at alle dialekter har samme status. = That does not mean that all dialects have the same status.
Noen forbindes med humor, andre med makt, og mange innrømmer at de endrer språket litt når de flytter. = Some are associated with humour, others with power, and many people admit that they change their language a little when they move.
Å «knote», altså å blande dialekten sin med en annen på en kunstig måte, blir likevel ofte ledd av. = Still, people often laugh at “knoting”, that is, mixing your dialect with another in an artificial way.

For dem som lærer norsk, kan mangfoldet være frustrerende. = For those learning Norwegian, the diversity can be frustrating.
Man har lært «jeg vet ikke» på kurs, og så svarer kollegaen «æ veit itj». = You have learned “jeg vet ikke” in class, and then your colleague answers “æ veit itj”.
Det beste rådet er å lytte mye og spørre uten å skamme seg. = The best advice is to listen a lot and to ask without feeling ashamed.
Også nordmenn må av og til be hverandre om å gjenta. = Norwegians, too, sometimes have to ask each other to repeat.`,
    q: `Hva bestemte Stortinget i 1878? => at barn skulle undervises på sitt eget talemål || at alle skulle lære Oslo-dialekt || at dialekter var forbudt på skolen
Hva betyr det å «knote»? => å blande dialekter på en kunstig måte || å snakke for fort || å glemme et ord
Hva sier teksten om statusen til dialektene? => Den er ikke lik for alle. || Den er helt lik. || Den er bestemt av loven.
Hvilket råd får de som lærer norsk? => Lytt mye og spør. || Lær én dialekt utenat. || Unngå kollegaer med dialekt.` },
  { id: 'oljefondet', level: 'B2', kind: 'Article', title: 'Sparepengene til et helt land', en: 'How Norway saves its oil money', after: 'society',
    gloss: { nordsjøen: 'the North Sea', olje: 'oil', overfor: 'faced with', luksusproblem: 'luxury problem', formue: 'fortune, wealth', formuen: 'the fortune', ødelegge: 'to destroy', økonomien: 'the economy', fond: 'fund', fondet: 'the fund', opprettet: 'established', investeres: 'is invested', investere: 'to invest', utelukkende: 'exclusively', overopphetet: 'overheated', handlingsregelen: 'the fiscal rule', avkastningen: 'the return (on investment)', forventede: 'expected', generasjoner: 'generations', kritikere: 'critics', jernbane: 'railway', etisk: 'ethically', selskaper: 'companies', retningslinjer: 'guidelines', sparepengene: 'the savings', utland: 'abroad, foreign countries', del: 'share, part', tanken: 'the idea' },
    text: `I 1969 ble det funnet olje i Nordsjøen, og Norge endret seg for alltid. = In 1969 oil was found in the North Sea, and Norway changed forever.
Politikerne sto etter hvert overfor et luksusproblem: Hvordan bruker man en formue uten å ødelegge økonomien? = In time, politicians faced a luxury problem: how do you use a fortune without ruining the economy?

Svaret ble et fond. = The answer was a fund.
Statens pensjonsfond utland, som de fleste bare kaller oljefondet, ble opprettet i 1990. = The Government Pension Fund Global, which most people just call the oil fund, was established in 1990.
De første pengene ble satt inn i 1996. = The first money was deposited in 1996.
Pengene investeres utelukkende utenfor Norge, blant annet for å unngå at den norske økonomien blir overopphetet. = The money is invested exclusively outside Norway, partly to keep the Norwegian economy from overheating.
Ifølge den såkalte handlingsregelen skal staten over tid bare bruke den forventede avkastningen, ikke selve formuen. = According to the so-called fiscal rule, the state should over time spend only the expected return, not the fortune itself.
Tanken er at også framtidige generasjoner skal få sin del. = The idea is that future generations should get their share too.

Fondet er imidlertid ikke uten kritikere. = The fund, however, is not without critics.
Noen mener at staten burde bruke mer på skoler og jernbane nå. = Some think the state should spend more on schools and railways now.
Andre spør om det er etisk riktig å tjene penger på bestemte selskaper. = Others ask whether it is ethically right to make money from certain companies.
Fondet har derfor egne retningslinjer for hva det ikke kan investere i. = The fund therefore has its own guidelines for what it cannot invest in.`,
    q: `Hvorfor investeres pengene utenfor Norge? => for at økonomien ikke skal bli overopphetet || fordi norske selskaper er for små || fordi loven om olje krever det
Hva sier handlingsregelen? => Staten skal bare bruke den forventede avkastningen. || Staten skal bruke hele fondet innen 2050. || Staten skal ikke bruke noe.
Når kom de første pengene inn i fondet? => i 1996 || i 1990 || i 1969 ## The fund was set up in 1990, but the first deposit came six years later.
Hva er én av innvendingene mot fondet? => Mer bør brukes på skoler og jernbane nå. || Fondet er for lite. || Det burde investere mer i Norge og olje.` },
  // ------------------------------------------------------------------ C1
  { id: 'klagebrev', level: 'C1', kind: 'Formal letter', title: 'Klage på avslag', en: 'An appeal about a daycare place', after: 'formal',
    gloss: { barnehageplass: 'a place in daycare', avslått: 'rejected', levert: 'submitted', medfører: 'entails (medføre riktighet: to be correct)', riktighet: 'correctness', framgår: 'is evident', kvittering: 'receipt', registrert: 'registered', saksbehandlingen: 'the handling of the case', omsorgen: 'the care, custody', forhindret: 'prevented', praksis: 'practice', bakgrunn: 'background (på denne bakgrunn: on these grounds)', omgjøres: 'is reversed', subsidiært: 'alternatively (legal: if the first claim fails)', opprettholder: 'uphold', dersom: 'if', skriftlig: 'written, in writing', snarlig: 'prompt, early', begrunnet: 'justified, based', grunn: 'ground; reason (legge til grunn: to assume)', videre: 'furthermore', vedlagte: 'attached' },
    text: `Klage på avslag om barnehageplass = Appeal against the rejection of a daycare place

Jeg viser til vedtaket av 14. april, der søknaden min om barnehageplass for datteren min ble avslått. = I refer to the decision of 14 April, in which my application for a daycare place for my daughter was rejected.
Jeg klager herved på vedtaket. = I hereby appeal the decision.

Avslaget er begrunnet med at søknaden ble levert etter fristen. = The rejection is based on the application having been submitted after the deadline.
Dette medfører ikke riktighet. = This is not correct.
Som det framgår av vedlagte kvittering, ble søknaden registrert to dager før fristen gikk ut. = As is evident from the attached receipt, the application was registered two days before the deadline expired.
Jeg legger til grunn at det har skjedd en feil i saksbehandlingen. = I assume that an error has occurred in the handling of the case.

Videre vil jeg understreke at vedtaket har store konsekvenser for familien. = Furthermore, I would like to emphasize that the decision has serious consequences for the family.
Jeg er alene om omsorgen og skal etter planen tilbake i full stilling i august. = I am a single parent and am due to return to full-time work in August.
Uten barnehageplass vil jeg i praksis være forhindret fra å arbeide. = Without a daycare place, I will in practice be prevented from working.

Jeg ber på denne bakgrunn om at vedtaket omgjøres, subsidiært at søknaden behandles på nytt. = On these grounds I ask that the decision be reversed or, alternatively, that the application be processed again.
Dersom dere opprettholder avslaget, ber jeg om en skriftlig begrunnelse. = If you uphold the rejection, I request written grounds.
Jeg ser fram til et snarlig svar. = I look forward to a prompt reply.
Med vennlig hilsen Ana Pereira = Kind regards, Ana Pereira`,
    q: `Hva er hovedargumentet i klagen? => Søknaden kom inn i tide. || Fristen var for kort. || Datteren trives ikke hjemme.
«Dette medfører ikke riktighet» betyr… => Det stemmer ikke. || Det får ingen følger. || Det er ikke rettferdig.
Hva ber Ana om «subsidiært»? => at søknaden behandles på nytt || at vedtaket omgjøres || at hun får erstatning ## *subsidiært* introduces the second-best demand, in case the first is refused.
Hvordan er tonen i brevet? => saklig og bestemt || sint og personlig || ydmyk og usikker` },
  { id: 'hastverk', level: 'C1', kind: 'Essay', title: 'Hastverkets pris', en: 'Why saving time leaves us with less of it', after: 'hedging',
    gloss: { hastverkets: 'of haste', hastverk: 'haste', hjelpemidler: 'aids, tools', oppvaskmaskinen: 'the dishwasher', nettbanken: 'online banking', straks: 'immediately', nærliggende: 'obvious, close at hand', ubesvart: 'unanswered', likegyldighet: 'indifference', tynger: 'weighs on us', tilgjengelig: 'available', varsom: 'careful', idealisere: 'to idealize', fortiden: 'the past', langsomhet: 'slowness', ensbetydende: 'tantamount, synonymous', slit: 'toil', vettet: 'one’s wits (med vettet i behold: in one’s right mind)', behold: 'i behold: intact', lengter: 'longs', vaskebrettet: 'the washboard', forvekslet: 'confused, mixed up', verdifulle: 'valuable', krangel: 'quarrel', strikker: 'knits', surdeigsbrød: 'sourdough bread', dekning: 'coverage, signal', smilebåndet: 'trekke på smilebåndet: to smile a little', vitner: 'testifies, bears witness', reelt: 'real', behov: 'need', måltid: 'meal', sjelden: 'rarely', nødvendigvis: 'necessarily', mengden: 'the amount', forventer: 'expect' },
    text: `Vi har aldri hatt flere hjelpemidler som sparer tid, og vi har neppe noen gang følt at vi har hatt mindre av den. = We have never had more tools that save time, and we have hardly ever felt that we had less of it.
Oppvaskmaskinen, e-posten og nettbanken skulle gi oss fri. = The dishwasher, email and online banking were supposed to set us free.
I stedet ser det ut til at hver sparte time straks blir fylt med noe nytt. = Instead, every hour saved seems to be filled at once with something new.

En nærliggende forklaring er at teknologien ikke bare gjør oss raskere, men også endrer hva vi forventer av hverandre. = An obvious explanation is that technology not only makes us faster, but also changes what we expect of each other.
Da et brev brukte tre dager, var det ingen som ventet svar samme kveld. = When a letter took three days, no one expected an answer the same evening.
I dag kan en ubesvart melding etter to timer tolkes som likegyldighet. = Today, a message left unanswered for two hours can be interpreted as indifference.
Det er altså ikke nødvendigvis mengden arbeid som tynger, men følelsen av alltid å være tilgjengelig. = So it is not necessarily the amount of work that weighs on us, but the feeling of always being available.

Nå skal man være varsom med å idealisere fortiden. = Now, one should be careful not to idealize the past.
For mange var langsomhet ensbetydende med slit, og ingen med vettet i behold lengter tilbake til vaskebrettet. = For many, slowness was synonymous with toil, and no one in their right mind longs to go back to the washboard.
Likevel er det grunn til å spørre om vi har forvekslet det effektive med det verdifulle. = Still, there is reason to ask whether we have confused the efficient with the valuable.
En samtale blir sjelden bedre av å gå fortere. = A conversation is rarely improved by going faster.
Det blir heller ikke en god bok, et måltid eller en vennskapelig krangel. = Nor is a good book, a meal or a friendly quarrel.

Kanskje er det derfor så mange nå strikker, baker surdeigsbrød og går i fjellet uten dekning. = Perhaps that is why so many people now knit, bake sourdough bread and hike in the mountains without a signal.
Man kan trekke på smilebåndet av slike trender, men de vitner trolig om et reelt behov. = One may smile at such trends, but they probably testify to a real need.
Vi vil få lov til å bruke lang tid på noe, uten at noen spør hvorfor. = We want to be allowed to spend a long time on something without anyone asking why.`,
    q: `Hva er det ifølge forfatteren som tynger mest? => følelsen av alltid å være tilgjengelig || at vi har for mange maskiner || at brev tar for lang tid
Hvorfor nevner forfatteren vaskebrettet? => for å vise at fortiden ikke var ideell || for å anbefale gammel teknologi || for å gjøre narr av eldre mennesker
Hva betyr det å «forveksle det effektive med det verdifulle»? => å tro at det som går fort, også er det beste || å kjøpe for dyre ting || å arbeide uten lønn
Hvordan ser forfatteren på strikking og surdeig? => med et smil, men også med forståelse || med forakt || som løsningen på alle problemer` },
  { id: 'nokkelen', level: 'C1', kind: 'Short story', title: 'Nøkkelen', en: 'A key in the pocket of an old coat', after: 'tone',
    gloss: { lommen: 'the pocket', kåpe: 'coat (women’s)', kåpen: 'the coat', messing: 'brass', eide: 'owned', fremmed: 'foreign, strange', skapet: 'the cupboard', gangen: 'the hallway', skrivebordet: 'the desk', skrinet: 'the small box', ulåst: 'unlocked', gled: 'slid', skuret: 'the shed', skjeve: 'crooked', jord: 'soil, earth', puttet: 'put', måke: 'to shovel', pusten: 'the breath', trakk: 'drew, pulled', lukket: 'closed', tynn: 'thin', årstiden: 'the season', slipper: 'don’t have to', eller: 'or', blitt: 'become (var blitt: had become)' },
    text: `Hun fant nøkkelen i lommen på en kåpe hun ikke hadde brukt på elleve år. = She found the key in the pocket of a coat she had not worn in eleven years.
Den var liten, av messing, og passet ikke til noe hun eide. = It was small, made of brass, and did not fit anything she owned.
Likevel la hun den ikke fra seg. = Even so, she did not put it down.

Hun gikk fra rom til rom som om leiligheten var fremmed for henne. = She went from room to room as if the apartment were strange to her.
Skapet i gangen. = The cupboard in the hallway.
Skrivebordet. = The desk.
Det blå skrinet etter moren, som alltid hadde stått ulåst fordi det ikke var noe i det. = The blue box from her mother, which had always stood unlocked because there was nothing in it.
Nøkkelen passet verken her eller der. = The key fit neither here nor there.

Først da kaffen var blitt kald, husket hun hagen. = Only when the coffee had gone cold did she remember the garden.
Ikke denne hagen, men den andre, med skuret og den skjeve døra. = Not this garden, but the other one, with the shed and the crooked door.
Og ham som sto der med jord på hendene og sa at hun kunne komme når hun ville. = And him, standing there with soil on his hands, saying that she could come whenever she wanted.
«Ta den med deg», hadde han sagt. = “Take it with you,” he had said.
«Så slipper du å ringe på.» = “Then you won't have to ring the bell.”
Hun hadde ledd og puttet den i lommen. = She had laughed and put it in her pocket.
Så var det blitt høst. = Then it had turned to autumn.

Utenfor begynte noen å måke snø. = Outside, someone began to shovel snow.
Hun åpnet vinduet, trakk pusten og lukket det igjen. = She opened the window, took a breath and closed it again.
Deretter tok hun på seg kåpen, selv om den var for tynn for årstiden. = Then she put on the coat, even though it was too thin for the season.`,
    q: `Hvor kommer nøkkelen fra? => fra en mann med hage og skur || fra moren hennes || fra et skrivebord
Hva antyder «Så var det blitt høst»? => at tiden gikk uten at hun dro tilbake || at hagen ble solgt || at hun flyttet den høsten
Hva legger slutten opp til? => at hun kanskje skal oppsøke stedet || at hun skal kaste nøkkelen || at hun skal måke snø
Stemningen i teksten er først og fremst… => vemodig || humoristisk || truende` },
  { id: 'bussen', level: 'C1', kind: 'Column in Nynorsk', title: 'Bussen som aldri kom', en: 'Country life, written in Nynorsk', after: 'nynorsk',
    gloss: { heile: 'hele: whole', kjennest: 'kjennes: feels', ein: 'en: a; one (people in general)', eine: 'ene: one (of two)', gonger: 'ganger: times', gongen: 'gangen: the time', stad: 'sted: place', sein: 'sen: late', kjem: 'kommer: comes', då: 'da: then', ringje: 'ringe: to call', ho: 'hun: she', køyrer: 'kjører: drives', snakkar: 'snakker: talks', veit: 'vet: knows', treng: 'trenger: needs', veke: 'uke: week', finst: 'finnes: there are', seier: 'sier: says', tilbodet: 'tilbudet: the services on offer', tilbod: 'tilbud: offer, service', skjønar: 'skjønner: understand', meiner: 'mener: mean', trur: 'tror: think', gløymer: 'glemmer: forget', òg: 'også: also', eit: 'et: a', hovudlykt: 'hodelykt: headlamp', ventar: 'venter: wait', kome: 'komme: to come', ei: 'en/ei: a', venta: 'ventet: waited', himmelen: 'the sky', dit: 'to where', matpakke: 'packed lunch', halvtime: 'half an hour', lokalavisa: 'the local paper', fort: 'fast', går: 'goes (gå på: to get on)' },
    text: `Eg har venta på bussen heile livet. = I have been waiting for the bus my whole life.
Det er i alle fall slik det kjennest når ein bur på ein stad der han går to gonger om dagen. = At least that's how it feels when you live in a place where it runs twice a day.
Og den eine gongen er du på jobb. = And one of those times you're at work.

I byen ser folk på klokka når bussen er tre minutt for sein. = In the city, people look at their watches when the bus is three minutes late.
Her ser vi på himmelen. = Here we look at the sky.
Kjem det snø, kjem det kanskje ikkje buss, og då er det berre å ringje naboen. = If snow comes, maybe the bus won't, and then you just have to call the neighbour.
Ho køyrer fort, snakkar mykje og veit alt om alle. = She drives fast, talks a lot and knows everything about everyone.
Etter ein halvtime med henne treng du ikkje lese lokalavisa på ei veke. = After half an hour with her, you don't need to read the local paper for a week.

Det finst folk som seier at vi må flytte dit tilbodet er. = There are people who say we have to move to where the services are.
Eg skjønar godt kva dei meiner. = I understand very well what they mean.
Men eg trur dei gløymer at det òg er eit tilbod å kjenne alle på butikken. = But I think they forget that knowing everyone at the store is a service too.
Så eg står her, med matpakke og hovudlykt, og ventar. = So I stand here, with a packed lunch and a headlamp, and wait.
Skulle bussen kome ein dag, er eg ikkje sikker på om eg går på. = Should the bus come one day, I'm not sure I'll get on.`,
    q: `Hvor ofte går bussen? => to ganger om dagen || hvert tredje minutt || en gang i uka
Hva gjør folk når bussen ikke kommer? => De ringer naboen. || De klager til avisa. || De flytter til byen.
Nynorsk «gløymer» er på bokmål… => glemmer || gjemmer || drømmer
Hva er budskapet i teksten? => Å kjenne hverandre er også noe verdt. || Alle bør flytte til byen. || Bussen må gå oftere, ellers flytter de.` },
  { id: 'fagsprak', level: 'C1', kind: 'Feature article', title: 'Engelsk i forelesningssalen', en: 'Should Norwegian universities teach in English?', after: 'academic',
    gloss: { forelesningssalen: 'the lecture hall', undervisningen: 'the teaching', masternivå: 'master’s level', særlig: 'especially', fagspråket: 'the technical language of the field', fagspråk: 'technical language', disipliner: 'disciplines', utestengt: 'shut out', domenetap: 'domain loss', gradvis: 'gradually', fungere: 'to function', fagområder: 'fields of study', forskningsmiljø: 'research community', kandidatene: 'the graduates', kunder: 'customers', termene: 'the terms', rustet: 'equipped', vedlikeholde: 'to maintain', videreutvikle: 'to develop further', varierer: 'varies', mellomløsning: 'compromise', parallellspråklighet: 'using two languages side by side', beherske: 'to master', terminologien: 'the terminology', forutsetter: 'presupposes', skape: 'to create', bevisst: 'deliberately, consciously', kraft: 'force', seg: 'oneself (ha noe for seg: to have some merit)', følges: 'is followed (følges opp: is followed up)' },
    text: `Ved norske universiteter holdes en stor del av undervisningen på engelsk, særlig på masternivå. = At Norwegian universities, a large share of the teaching is in English, especially at master's level.
Tilhengerne peker på at fagspråket i mange disipliner allerede er engelsk, og at internasjonale studenter ellers ville ha vært utestengt. = Supporters point out that the technical language of many disciplines is already English, and that international students would otherwise have been shut out.
Motstanderne frykter et såkalt domenetap, det vil si at norsk gradvis slutter å fungere som språk på hele fagområder. = Opponents fear so-called domain loss, that is, that Norwegian gradually ceases to function as a language in entire fields.

Begge argumentene har noe for seg. = Both arguments have some merit.
Det er vanskelig å se for seg et moderne forskningsmiljø uten engelsk. = It is hard to imagine a modern research community without English.
Samtidig skal de fleste kandidatene arbeide i Norge, der de må kunne forklare faget sitt til pasienter, elever og kunder. = At the same time, most graduates will work in Norway, where they must be able to explain their field to patients, pupils and customers.
En ingeniør som bare kan de engelske termene, er dårligere rustet til dette enn man skulle tro. = An engineer who knows only the English terms is less well equipped for this than one might think.

Etter loven har universitetene ansvar for å vedlikeholde og videreutvikle norsk fagspråk. = By law, universities are responsible for maintaining and further developing Norwegian technical language.
Hvorvidt dette følges opp i praksis, varierer imidlertid. = Whether this is followed up in practice, however, varies.
En mulig mellomløsning er parallellspråklighet, der begge språkene brukes bevisst. = One possible compromise is parallel language use, where both languages are used deliberately.
Studentene forventes da å beherske terminologien på norsk så vel som på engelsk. = Students are then expected to master the terminology in Norwegian as well as in English.
Dette forutsetter at noen faktisk tar seg tid til å skape de norske ordene. = This presupposes that someone actually takes the time to create the Norwegian words.`,
    q: `Hva menes med «domenetap»? => at norsk går ut av bruk på hele fagområder || at studenter mister studieplassen || at engelske ord blir forbudt
Hvorfor trenger kandidatene norske fagord? => De skal forklare faget til folk i Norge. || Eksamen er alltid på norsk. || Engelsk er for vanskelig.
Hvordan stiller forfatteren seg til de to sidene? => De har begge gode poenger. || Tilhengerne har helt rett. || Motstanderne overdriver.
Hva forutsetter parallellspråklighet? => at noen lager de norske ordene || at all undervisning blir på norsk || at internasjonale studenter reiser hjem` },
];

// Speaking and writing practice. The two C1 tasks follow the official C1 test (prove.hkdir.no);
// the others are general practice at the level shown.
export const EXAM = {
  name: 'Speak and write', en: 'Timed tasks from A2 to C1', why: 'Speak or write against the clock, with phrases worth using and a word counter.', after: 'when',
  spoken: 'How did it go? Did you give reasons, use a few linking words and keep the verb in second place? Try the same prompt again tomorrow: it gets easier fast.',
  written: 'Now reread: is the verb in second place, do the adjectives agree, and are æ, ø and å right?',
  tasks: {
    oral1: { mode: 'oral', n: 1, fr: 'Fortell', en: 'Talk about everyday life (A2 to B1)', prep: 0, time: 120 },
    oral2: { mode: 'oral', n: 2, fr: 'Si hva du mener', en: 'Give an opinion with reasons (B1 to B2)', prep: 60, time: 180 },
    oral3: { mode: 'oral', n: 3, fr: 'Ta stilling til en påstand', en: 'Agree or disagree with a claim (C1)', prep: 0, time: 240 },
    ecrit1: { mode: 'ecrit', n: 1, fr: 'En melding', en: 'A message or an email (A2 to B1)', words: [60, 120], time: 900 },
    ecrit2: { mode: 'ecrit', n: 2, fr: 'En tekst om et tema', en: 'Discuss a topic you know (B2)', words: [150, 250], time: 2700 },
    ecrit3: { mode: 'ecrit', n: 3, fr: 'Drøft en sak', en: 'Present an issue and argue your view (C1)', words: [300, 400], time: 4500 },
  },
  phrases: {
    oral1: ['Jeg kommer fra…, men nå bor jeg i…', 'Jeg har bodd her i…', 'Til vanlig pleier jeg å…', 'Da jeg var liten, …', 'Det beste med… er at…', 'I framtiden har jeg lyst til å…'],
    oral2: ['Etter min mening…', 'Det er flere grunner til det.', 'En fordel er at…, men en ulempe er at…', 'For eksempel…', 'Jeg forstår dem som mener at…, men…', 'Alt i alt synes jeg at…'],
    oral3: ['Jeg er bare delvis enig i denne påstanden.', 'Det kommer an på hva man legger i…', 'Mye tyder på at…', 'Man kan innvende at…', 'Like fullt mener jeg at…', 'Konklusjonen min er derfor at…'],
    ecrit1: ['Hei, …! Takk for sist!', 'Jeg skriver til deg fordi…', 'Jeg lurer på om du kan…', 'Dessverre kan jeg ikke…', 'Gi meg beskjed innen…', 'Hilsen…'],
    ecrit2: ['I dag er det mange som…', 'På den ene siden…, på den andre siden…', 'Dessuten…', 'Dette fører til at…', 'Selv om…, er det viktig å…', 'For å oppsummere…'],
    ecrit3: ['I denne teksten vil jeg drøfte hvorvidt…', 'Tilhengerne hevder at…, mens motstanderne frykter at…', 'Dette argumentet er imidlertid ikke uproblematisk, ettersom…', 'I den grad…, bør…', 'Med mindre…, vil…', 'På bakgrunn av dette mener jeg at…'],
  },
  prompts: [
    { task: 'oral1', fr: 'Fortell om stedet der du bor. Hva liker du, og hva liker du ikke?', en: 'Talk about the place where you live. What do you like, and what don’t you like?' },
    { task: 'oral1', fr: 'Hva gjør du på en vanlig dag?', en: 'What do you do on an ordinary day?' },
    { task: 'oral1', fr: 'Fortell om en person som betyr mye for deg.', en: 'Talk about a person who means a lot to you.' },
    { task: 'oral1', fr: 'Fortell om en ferie du husker godt.', en: 'Talk about a vacation you remember well.' },
    { task: 'oral1', fr: 'Hvorfor lærer du norsk, og hvordan gjør du det?', en: 'Why are you learning Norwegian, and how do you go about it?' },
    { task: 'oral1', fr: 'Hva liker du å spise? Forklar hvordan du lager en rett.', en: 'What do you like to eat? Explain how you make a dish.' },
    { task: 'oral2', fr: 'Bør alle barn lære å lage mat på skolen?', en: 'Should all children learn to cook at school?' },
    { task: 'oral2', fr: 'Er det best å bo i byen eller på landet?', en: 'Is it better to live in the city or in the country?' },
    { task: 'oral2', fr: 'Bør kollektivtransport være gratis?', en: 'Should public transit be free?' },
    { task: 'oral2', fr: 'Er det bra at stadig flere jobber hjemmefra?', en: 'Is it good that more and more people work from home?' },
    { task: 'oral2', fr: 'Bør det finnes en aldersgrense for sosiale medier?', en: 'Should there be an age limit for social media?' },
    { task: 'oral2', fr: 'Hva er viktigst i en jobb: lønna, kollegaene eller oppgavene?', en: 'What matters most in a job: the pay, the colleagues or the tasks?' },
    { task: 'oral3', fr: 'Påstand: «Teknologi gjør oss mer ensomme.»', en: 'Claim: “Technology makes us lonelier.”' },
    { task: 'oral3', fr: 'Påstand: «Et samfunn uten kontanter er et bedre samfunn.»', en: 'Claim: “A society without cash is a better society.”' },
    { task: 'oral3', fr: 'Påstand: «Alle burde gjøre et år med samfunnstjeneste.»', en: 'Claim: “Everyone should do a year of community service.”' },
    { task: 'oral3', fr: 'Påstand: «Kunst bør ikke finansieres av staten.»', en: 'Claim: “Art should not be funded by the state.”' },
    { task: 'oral3', fr: 'Påstand: «Vi lærer mer av å mislykkes enn av å lykkes.»', en: 'Claim: “We learn more from failing than from succeeding.”' },
    { task: 'oral3', fr: 'Påstand: «Små språk vil forsvinne, og det er ikke så farlig.»', en: 'Claim: “Small languages will disappear, and that doesn’t matter much.”' },
    { task: 'ecrit1', fr: 'Du kan ikke komme på jobb i morgen. Skriv en e-post til sjefen din. Forklar hvorfor, og si når du er tilbake.', en: 'You can’t come to work tomorrow. Write an email to your boss. Explain why, and say when you’ll be back.' },
    { task: 'ecrit1', fr: 'Inviter en venn på besøk i helgen. Fortell hva dere kan gjøre, og hvordan man kommer seg dit.', en: 'Invite a friend to visit this weekend. Say what you can do together and how to get there.' },
    { task: 'ecrit1', fr: 'Naboen din spiller høy musikk om natten. Skriv en høflig melding.', en: 'Your neighbour plays loud music at night. Write a polite message.' },
    { task: 'ecrit1', fr: 'Du har glemt sekken din på bussen. Skriv til busselskapet og beskriv den.', en: 'You left your backpack on the bus. Write to the bus company and describe it.' },
    { task: 'ecrit1', fr: 'Skriv til en venn om den nye jobben eller skolen din.', en: 'Write to a friend about your new job or school.' },
    { task: 'ecrit1', fr: 'Du vil leie en leilighet du har sett i en annonse. Presenter deg selv, og still to spørsmål.', en: 'You want to rent an apartment you saw in an ad. Introduce yourself and ask two questions.' },
    { task: 'ecrit2', fr: 'Hvordan kan vi redusere matsvinn? Beskriv problemet og foreslå tiltak.', en: 'How can we reduce food waste? Describe the problem and suggest measures.' },
    { task: 'ecrit2', fr: 'Bør elever få lekser? Drøft fordeler og ulemper.', en: 'Should pupils get homework? Discuss pros and cons.' },
    { task: 'ecrit2', fr: 'Hva er de største utfordringene ved å flytte til et nytt land?', en: 'What are the biggest challenges of moving to a new country?' },
    { task: 'ecrit2', fr: 'Mange unge leser færre bøker enn før. Hva kan årsakene være, og gjør det noe?', en: 'Many young people read fewer books than before. What could the causes be, and does it matter?' },
    { task: 'ecrit2', fr: 'Bør private biler forbys i sentrum av store byer?', en: 'Should private cars be banned from the centre of big cities?' },
    { task: 'ecrit2', fr: 'Hva betyr frivillig arbeid for et lokalsamfunn?', en: 'What does volunteer work mean to a local community?' },
    { task: 'ecrit3', fr: 'Stadig mer undervisning foregår på engelsk. Drøft om dette er en trussel mot norsk som fagspråk.', en: 'More and more teaching is in English. Discuss whether this threatens Norwegian as an academic language.' },
    { task: 'ecrit3', fr: 'Bør kunstig intelligens tillates i skriftlige eksamener? Presenter saken, og argumenter for ditt syn.', en: 'Should artificial intelligence be allowed in written exams? Present the issue and argue for your view.' },
    { task: 'ecrit3', fr: 'Forskning bør først og fremst være nyttig for samfunnet. Ta stilling til denne påstanden.', en: 'Research should first and foremost be useful to society. Take a position on this claim.' },
    { task: 'ecrit3', fr: 'Drøft om velferdsstaten styrker eller svekker ansvaret vi føler for hverandre.', en: 'Discuss whether the welfare state strengthens or weakens the responsibility we feel for each other.' },
    { task: 'ecrit3', fr: 'Bør turister betale for å besøke sårbare naturområder?', en: 'Should tourists pay to visit vulnerable natural areas?' },
    { task: 'ecrit3', fr: 'Ytringsfrihet på nett: Hvem bør bestemme hva som er lov å si?', en: 'Freedom of speech online: who should decide what may be said?' },
  ],
};
