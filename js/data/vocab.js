// Core vocabulary, ordered roughly by how often words appear in everyday spoken French,
// with greetings pulled forward because beginners need them on day one.
// Format per line: french | english | tag | example (fr) | example (en)
// Tags: m / f (noun gender), mf (noun with both forms), mpl / fpl (plural nouns),
// v (verb), adj, adv, prep, pron, conj, det, num, phr (phrase)
const RAW = `
bonjour|hello, good morning|phr|Bonjour, comment allez-vous ?|Hello, how are you?
merci|thank you|phr|Merci pour ton aide.|Thanks for your help.
oui|yes|adv|Oui, bien sûr.|Yes, of course.
non|no|adv|Non, merci.|No, thanks.
être|to be|v|Je suis étudiant.|I'm a student.
avoir|to have|v|Nous avons le temps.|We have time.
le/la/les|the|det|Le chat dort sur la chaise.|The cat is sleeping on the chair.
un/une|a, an; one|det|J'ai un frère et une sœur.|I have a brother and a sister.
de|of, from|prep|Je viens de Toronto.|I'm from Toronto.
et|and|conj|du pain et du fromage|bread and cheese
à|to, at, in|prep|Je vais à Montréal.|I'm going to Montreal.
je|I|pron|Je parle un peu français.|I speak a little French.
tu|you (informal)|pron|Tu as quel âge ?|How old are you?
il|he, it|pron|Il est en retard.|He's late.
elle|she, it|pron|Elle habite près d'ici.|She lives near here.
nous|we, us|pron|Nous sommes prêts.|We're ready.
vous|you (formal or plural)|pron|Vous parlez anglais ?|Do you speak English?
ils/elles|they|pron|Ils arrivent demain.|They're arriving tomorrow.
on|we, one, people|pron|On y va ?|Shall we go?
ce/c'|it, this, that|pron|C'est parfait.|It's perfect.
ne… pas|not|adv|Je ne sais pas.|I don't know.
s'il vous plaît|please (formal)|phr|Un café, s'il vous plaît.|A coffee, please.
s'il te plaît|please (informal)|phr|Passe-moi le sel, s'il te plaît.|Pass me the salt, please.
salut|hi; bye (informal)|phr|Salut, ça va ?|Hi, how's it going?
au revoir|goodbye|phr|Au revoir et à demain !|Goodbye, see you tomorrow!
ça va|how's it going? / I'm fine|phr|Ça va ? Oui, ça va bien.|How's it going? Good, thanks.
faire|to do, to make|v|Qu'est-ce que tu fais ?|What are you doing?
aller|to go|v|Je vais au travail.|I'm going to work.
dire|to say, to tell|v|Qu'est-ce qu'il dit ?|What is he saying?
pouvoir|can, to be able to|v|Je peux t'aider ?|Can I help you?
vouloir|to want|v|Je voudrais un croissant.|I'd like a croissant.
savoir|to know (a fact, how to)|v|Tu sais où il habite ?|Do you know where he lives?
venir|to come|v|Tu viens ce soir ?|Are you coming tonight?
voir|to see|v|On va voir un film.|We're going to see a movie.
prendre|to take; to have (food, drink)|v|Je prends le bus.|I take the bus.
devoir|must, to have to; to owe|v|Je dois partir.|I have to leave.
il y a|there is, there are; ago|phr|Il y a un problème.|There's a problem.
qui|who, which|pron|Qui est là ?|Who's there?
que/qu'|that, than, what|conj|Je pense que c'est vrai.|I think that it's true.
quoi|what|pron|Tu fais quoi ce soir ?|What are you doing tonight?
où|where|adv|Où est la gare ?|Where is the train station?
quand|when|adv|Quand est-ce que tu arrives ?|When are you arriving?
comment|how|adv|Comment tu t'appelles ?|What's your name? (lit. how do you call yourself?)
pourquoi|why|adv|Pourquoi tu ris ?|Why are you laughing?
parce que|because|conj|Je reste ici parce qu'il pleut.|I'm staying here because it's raining.
combien|how much, how many|adv|C'est combien ?|How much is it?
quel/quelle/quels/quelles|which, what|det|Quelle heure est-il ?|What time is it?
dans|in, inside|prep|Les clés sont dans mon sac.|The keys are in my bag.
en|in, by; some (of it)|prep|Je vais au travail en métro.|I go to work by subway.
du/des|some; of the|det|Tu veux du café ?|Do you want some coffee?
au/aux|to the, at the|prep|On se voit au café.|See you at the café.
pour|for, in order to|prep|C'est pour toi.|It's for you.
avec|with|prep|Tu viens avec moi ?|Are you coming with me?
sans|without|prep|un café sans sucre|a coffee without sugar
sur|on, about|prep|Le livre est sur la table.|The book is on the table.
sous|under|prep|Le chat est sous le lit.|The cat is under the bed.
par|by, through, per|prep|Je passe par le parc.|I go through the park.
chez|at (someone's) place|prep|On mange chez moi ?|Shall we eat at my place?
mon/ma/mes|my|det|C'est ma sœur.|That's my sister.
ton/ta/tes|your (informal)|det|C'est ton sac ?|Is that your bag?
son/sa/ses|his, her, its|det|Elle cherche son téléphone.|She's looking for her phone.
notre/nos|our|det|Voici notre appartement.|Here's our apartment.
votre/vos|your (formal or plural)|det|Votre nom, s'il vous plaît ?|Your name, please?
leur/leurs|their; (to) them|det|C'est leur maison.|That's their house.
moi|me|pron|Moi aussi !|Me too!
toi|you (stressed, informal)|pron|Et toi ?|And you?
lui|him; (to) him, (to) her|pron|Je lui ai parlé hier.|I spoke to him yesterday.
me/m'|me, myself|pron|Tu me donnes ton numéro ?|Will you give me your number?
te/t'|you, yourself (informal)|pron|Je te rappelle ce soir.|I'll call you back tonight.
se/s'|oneself, himself, herself|pron|Il se lève à sept heures.|He gets up at seven.
y|there|pron|J'y vais demain.|I'm going there tomorrow.
mais|but|conj|C'est cher, mais c'est bon.|It's expensive, but it's good.
ou|or|conj|Du thé ou du café ?|Tea or coffee?
si|if; so; yes (to a negative question)|conj|Si tu veux, on peut partir.|If you want, we can leave.
comme|like, as|conj|Il parle comme son père.|He talks like his father.
aussi|also, too|adv|Je parle anglais et aussi un peu français.|I speak English and also a little French.
très|very|adv|C'est très bon.|It's very good.
bien|well, good|adv|Tu as bien dormi ?|Did you sleep well?
beaucoup|a lot, much, many|adv|Merci beaucoup !|Thanks a lot!
peu|little, few; a bit (un peu)|adv|J'ai peu de temps.|I have little time.
plus|more; no more (ne… plus)|adv|Je n'ai plus faim.|I'm not hungry anymore.
moins|less, minus|adv|Il fait moins froid aujourd'hui.|It's less cold today.
trop|too, too much|adv|C'est trop cher.|It's too expensive.
encore|again, still, more|adv|Tu es encore là ?|You're still here?
déjà|already|adv|Tu as déjà mangé ?|Have you already eaten?
toujours|always; still|adv|Il est toujours en retard.|He's always late.
jamais|never, ever|adv|Je ne bois jamais de café.|I never drink coffee.
maintenant|now|adv|Je suis occupé maintenant.|I'm busy now.
aujourd'hui|today|adv|Il fait beau aujourd'hui.|The weather is nice today.
demain|tomorrow|adv|À demain !|See you tomorrow!
hier|yesterday|adv|Je l'ai vu hier.|I saw him yesterday.
ici|here|adv|Viens ici !|Come here!
là|there; here|adv|Je suis là !|I'm here!
tout/toute/tous/toutes|all, every; everything|adj|Tout va bien.|Everything's fine.
rien|nothing|pron|Je n'ai rien compris.|I didn't understand anything.
quelque chose|something|pron|Tu veux quelque chose ?|Do you want something?
quelqu'un|someone|pron|Quelqu'un a appelé pour toi.|Someone called for you.
personne|person; nobody (ne… personne)|f|Il n'y a personne.|There's nobody here.
même|same; even|adj|On a le même téléphone.|We have the same phone.
autre|other|adj|Tu as une autre question ?|Do you have another question?
d'accord|okay, agreed|phr|D'accord, à plus tard !|Okay, see you later!
bien sûr|of course|phr|Bien sûr, pas de problème.|Of course, no problem.
voilà|there it is, here you go|phr|Voilà votre monnaie.|Here's your change.
excusez-moi|excuse me|phr|Excusez-moi, où sont les toilettes ?|Excuse me, where are the restrooms?
pardon|sorry, pardon me|phr|Pardon, je ne vous ai pas vu.|Sorry, I didn't see you.
de rien|you're welcome|phr|Merci ! De rien.|Thanks! You're welcome.
bienvenue|welcome; you're welcome (Québec)|phr|Bienvenue à Montréal !|Welcome to Montreal!
enchanté/enchantée|nice to meet you|adj|Enchanté, moi c'est Karim.|Nice to meet you, I'm Karim.
désolé/désolée|sorry|adj|Désolé, je suis en retard.|Sorry, I'm late.
à bientôt|see you soon|phr|Merci pour tout, à bientôt !|Thanks for everything, see you soon!
homme|man|m|Cet homme est mon voisin.|That man is my neighbour.
femme|woman; wife|f|Sa femme est médecin.|His wife is a doctor.
enfant|child|mf|Ils ont deux enfants.|They have two children.
ami/amie|friend|mf|C'est mon meilleur ami.|He's my best friend.
famille|family|f|Ma famille habite à Ottawa.|My family lives in Ottawa.
père|father|m|Mon père travaille dans une banque.|My father works at a bank.
mère|mother|f|Ma mère cuisine très bien.|My mother cooks very well.
frère|brother|m|Mon frère a dix-huit ans.|My brother is eighteen.
sœur|sister|f|Ma sœur habite à Vancouver.|My sister lives in Vancouver.
fils|son|m|Leur fils joue au hockey.|Their son plays hockey.
fille|daughter; girl|f|Ils ont une fille et un fils.|They have a daughter and a son.
parents|parents|mpl|Mes parents viennent ce week-end.|My parents are coming this weekend.
gens|people|mpl|Les gens sont sympas ici.|People are nice here.
jour|day|m|Je travaille cinq jours par semaine.|I work five days a week.
temps|time; weather|m|Quel temps fait-il ?|What's the weather like?
an|year (counting, age)|m|J'ai vingt-deux ans.|I'm twenty-two years old.
année|year (duration)|f|Bonne année !|Happy New Year!
chose|thing|f|J'ai beaucoup de choses à faire.|I have a lot of things to do.
vie|life|f|C'est la vie.|That's life.
fois|time (occurrence)|f|C'est la première fois.|It's the first time.
monde|world; people|m|Il y a du monde ici !|There are a lot of people here!
maison|house, home|f|Je rentre à la maison.|I'm going home.
donner|to give|v|Tu peux me donner ton adresse ?|Can you give me your address?
parler|to speak, to talk|v|Vous parlez trop vite.|You're speaking too fast.
trouver|to find; to think (opinion)|v|Je ne trouve pas mes clés.|I can't find my keys.
passer|to pass; to spend (time); to stop by|v|Je passe chez toi ce soir.|I'll stop by your place tonight.
penser|to think|v|Je pense à toi.|I'm thinking of you.
aimer|to love, to like|v|J'aime beaucoup cette chanson.|I really like this song.
croire|to believe|v|Je crois que oui.|I believe so.
connaître|to know (a person, a place)|v|Tu connais Marie ?|Do you know Marie?
demander|to ask|v|Je vais demander à mon prof.|I'm going to ask my teacher.
sembler|to seem|v|Tu sembles fatigué.|You seem tired.
tenir|to hold|v|Tiens, c'est pour toi.|Here, this is for you.
rester|to stay, to remain|v|Je reste à la maison ce soir.|I'm staying home tonight.
laisser|to leave, to let|v|Laisse-moi tranquille !|Leave me alone!
entendre|to hear|v|Je ne t'entends pas bien.|I can't hear you well.
regarder|to watch, to look at|v|On regarde un film ?|Shall we watch a movie?
attendre|to wait (for)|v|J'attends le bus.|I'm waiting for the bus.
chercher|to look for|v|Je cherche un appartement.|I'm looking for an apartment.
comprendre|to understand|v|Je ne comprends pas.|I don't understand.
partir|to leave|v|Le train part à huit heures.|The train leaves at eight.
sortir|to go out|v|On sort ce soir ?|Are we going out tonight?
arriver|to arrive; to happen|v|Qu'est-ce qui est arrivé ?|What happened?
entrer|to enter, to come in|v|Entrez, je vous en prie.|Come in, please.
vivre|to live|v|Je vis à Toronto depuis deux ans.|I've been living in Toronto for two years.
habiter|to live (reside)|v|J'habite au centre-ville.|I live downtown.
travailler|to work|v|Je travaille dans un bureau.|I work in an office.
appeler|to call|v|Je t'appelle demain.|I'll call you tomorrow.
s'appeler|to be called (name)|v|Comment tu t'appelles ?|What's your name?
commencer|to begin, to start|v|Le cours commence à neuf heures.|Class starts at nine.
finir|to finish|v|J'ai fini mes devoirs.|I finished my homework.
manger|to eat|v|On mange ensemble ?|Shall we eat together?
boire|to drink|v|Qu'est-ce que tu veux boire ?|What do you want to drink?
dormir|to sleep|v|Je n'ai pas bien dormi.|I didn't sleep well.
acheter|to buy|v|Je dois acheter du lait.|I need to buy milk.
payer|to pay|v|Je peux payer par carte ?|Can I pay by card?
apprendre|to learn|v|J'apprends le français.|I'm learning French.
écrire|to write|v|Écris-moi un message.|Write me a message.
lire|to read|v|J'aime lire le soir.|I like reading in the evening.
aider|to help|v|Est-ce que je peux vous aider ?|Can I help you?
jouer|to play|v|Il joue au hockey le samedi.|He plays hockey on Saturdays.
ouvrir|to open|v|Tu peux ouvrir la fenêtre ?|Can you open the window?
fermer|to close|v|Le magasin ferme à 18 h.|The store closes at 6 p.m.
perdre|to lose|v|J'ai perdu mon portefeuille.|I lost my wallet.
mettre|to put, to put on|v|Mets ton manteau, il fait froid.|Put on your coat, it's cold.
falloir|to be necessary (il faut = you must)|v|Il faut partir maintenant.|We have to leave now.
suivre|to follow; to take (a class)|v|Suivez-moi, s'il vous plaît.|Follow me, please.
préférer|to prefer|v|Je préfère le thé.|I prefer tea.
essayer|to try|v|Essaie encore une fois !|Try one more time!
oublier|to forget|v|J'ai oublié son nom.|I forgot his name.
se souvenir|to remember|v|Tu te souviens de moi ?|Do you remember me?
devenir|to become|v|Elle veut devenir ingénieure.|She wants to become an engineer.
revenir|to come back|v|Je reviens tout de suite.|I'll be right back.
recevoir|to receive, to get|v|J'ai reçu ton message.|I got your message.
montrer|to show|v|Montre-moi tes photos.|Show me your photos.
envoyer|to send|v|Je t'envoie le lien.|I'll send you the link.
utiliser|to use|v|Tu utilises quelle application ?|Which app do you use?
changer|to change|v|J'ai changé d'avis.|I changed my mind.
marcher|to walk; to work (function)|v|Mon téléphone ne marche plus.|My phone doesn't work anymore.
courir|to run|v|Je cours tous les matins.|I run every morning.
tomber|to fall|v|Attention, tu vas tomber !|Careful, you're going to fall!
porter|to wear; to carry|v|Elle porte une robe bleue.|She's wearing a blue dress.
se lever|to get up|v|Je me lève tôt.|I get up early.
s'asseoir|to sit down|v|Asseyez-vous, s'il vous plaît.|Please sit down.
répondre|to answer|v|Il ne répond pas au téléphone.|He's not answering the phone.
rencontrer|to meet|v|J'ai rencontré ta sœur hier.|I met your sister yesterday.
expliquer|to explain|v|Tu peux m'expliquer ?|Can you explain it to me?
choisir|to choose|v|Je n'arrive pas à choisir.|I can't decide.
visiter|to visit (a place)|v|On a visité le Vieux-Québec.|We visited Old Quebec.
voyager|to travel|v|J'adore voyager.|I love traveling.
conduire|to drive|v|Tu sais conduire ?|Do you know how to drive?
répéter|to repeat|v|Pouvez-vous répéter, s'il vous plaît ?|Could you repeat that, please?
gagner|to win; to earn|v|Il gagne bien sa vie.|He earns a good living.
vendre|to sell|v|Ils vendent des légumes au marché.|They sell vegetables at the market.
pleuvoir|to rain|v|Il pleut depuis ce matin.|It's been raining since this morning.
neiger|to snow|v|Il neige beaucoup à Montréal.|It snows a lot in Montreal.
cuisiner|to cook|v|J'aime cuisiner pour mes amis.|I like cooking for my friends.
étudier|to study|v|J'étudie à l'université.|I study at university.
adorer|to love, to adore|v|J'adore ce restaurant.|I love this restaurant.
détester|to hate|v|Je déteste attendre.|I hate waiting.
semaine|week|f|À la semaine prochaine !|See you next week!
mois|month|m|Je pars dans un mois.|I'm leaving in a month.
heure|hour; o'clock|f|Il est quelle heure ?|What time is it?
minute|minute|f|J'arrive dans cinq minutes.|I'll be there in five minutes.
moment|moment|m|Un moment, s'il vous plaît.|One moment, please.
matin|morning|m|Je bois du café le matin.|I drink coffee in the morning.
midi|noon|m|On mange à midi.|We eat at noon.
après-midi|afternoon|m|Je travaille l'après-midi.|I work in the afternoon.
soir|evening|m|À ce soir !|See you tonight!
nuit|night|f|Bonne nuit !|Good night!
week-end|weekend|m|Bon week-end !|Have a good weekend!
fin de semaine|weekend (Québec)|f|Qu'est-ce que tu fais en fin de semaine ?|What are you doing this weekend?
lundi|Monday|m|Le cours a lieu le lundi.|The class is on Mondays.
mardi|Tuesday|m|On se voit mardi ?|See you Tuesday?
mercredi|Wednesday|m|Mercredi, je travaille tard.|On Wednesday, I'm working late.
jeudi|Thursday|m|La réunion est jeudi matin.|The meeting is Thursday morning.
vendredi|Friday|m|Enfin vendredi !|Finally Friday!
samedi|Saturday|m|Samedi, on va au marché.|On Saturday, we're going to the market.
dimanche|Sunday|m|Le dimanche, je me repose.|On Sundays, I rest.
travail|work, job|m|Je cherche du travail.|I'm looking for work.
argent|money; silver|m|Je n'ai pas d'argent sur moi.|I don't have any money on me.
école|school|f|Les enfants sont à l'école.|The kids are at school.
livre|book|m|Je lis un bon livre.|I'm reading a good book.
mot|word|m|Que veut dire ce mot ?|What does this word mean?
nom|name; noun|m|Quel est votre nom ?|What's your name?
question|question|f|J'ai une question.|I have a question.
réponse|answer|f|Je n'ai pas la réponse.|I don't have the answer.
problème|problem|m|Pas de problème !|No problem!
idée|idea|f|Bonne idée !|Good idea!
raison|reason|f|Tu as raison.|You're right.
place|seat; square; space|f|Il y a une place libre ?|Is there a free seat?
ville|city, town|f|C'est une belle ville.|It's a beautiful city.
pays|country|m|Quel est ton pays d'origine ?|What's your home country?
rue|street|f|J'habite dans cette rue.|I live on this street.
côté|side|m|La banque est à côté du café.|The bank is next to the café.
fin|end|f|J'ai pleuré à la fin du film.|I cried at the end of the movie.
part|part, share|f|Dis bonjour de ma part.|Say hi for me.
façon|way, manner|f|De toute façon, il est trop tard.|Anyway, it's too late.
exemple|example|m|Par exemple, le mot « chat ».|For example, the word "chat".
histoire|story; history|f|Raconte-moi une histoire.|Tell me a story.
air|air; look, appearance|m|Tu as l'air fatigué.|You look tired.
main|hand|f|Lave-toi les mains.|Wash your hands.
tête|head|f|J'ai mal à la tête.|I have a headache.
œil|eye (pl. yeux)|m|Elle a les yeux bleus.|She has blue eyes.
cœur|heart|m|Il a bon cœur.|He has a good heart.
pied|foot|m|On y va à pied.|Let's walk there.
corps|body|m|Le corps humain est fascinant.|The human body is fascinating.
voix|voice|f|Tu as une belle voix.|You have a beautiful voice.
eau|water|f|Une bouteille d'eau, s'il vous plaît.|A bottle of water, please.
porte|door|f|Ferme la porte, s'il te plaît.|Close the door, please.
voiture|car|f|Ma voiture est en panne.|My car broke down.
chambre|bedroom|f|Ma chambre est au premier étage.|My room is on the second floor.
appartement|apartment|m|Mon appartement est petit mais confortable.|My apartment is small but comfortable.
cuisine|kitchen; cooking|f|La cuisine est à gauche.|The kitchen is on the left.
salle de bain|bathroom|f|La salle de bain est occupée.|The bathroom is occupied.
lit|bed|m|Je vais au lit.|I'm going to bed.
table|table|f|Le dîner est sur la table.|Dinner is on the table.
chaise|chair|f|Prends une chaise.|Grab a chair.
fenêtre|window|f|Ouvre la fenêtre, il fait chaud.|Open the window, it's hot.
clé|key|f|J'ai perdu mes clés.|I lost my keys.
sac|bag|m|Mon sac est lourd.|My bag is heavy.
téléphone|phone|m|Mon téléphone n'a plus de batterie.|My phone is out of battery.
ordinateur|computer|m|Mon ordinateur est lent.|My computer is slow.
message|message|m|Laisse-moi un message.|Leave me a message.
photo|photo|f|On prend une photo ?|Shall we take a picture?
bureau|office; desk|m|Je suis au bureau jusqu'à 17 h.|I'm at the office until 5 p.m.
repas|meal|m|Le repas était délicieux.|The meal was delicious.
pain|bread|m|Une baguette de pain, s'il vous plaît.|A baguette, please.
café|coffee; café|m|On prend un café ?|Shall we grab a coffee?
thé|tea|m|Je bois du thé le soir.|I drink tea in the evening.
lait|milk|m|Un café avec du lait.|A coffee with milk.
fromage|cheese|m|Le Québec fait de très bons fromages.|Quebec makes very good cheeses.
viande|meat|f|Je ne mange pas de viande.|I don't eat meat.
poisson|fish|m|Le poisson est frais aujourd'hui.|The fish is fresh today.
légume|vegetable|m|Mange tes légumes !|Eat your vegetables!
fruit|fruit|m|Je mange un fruit chaque matin.|I eat a piece of fruit every morning.
pomme|apple|f|Une pomme par jour.|An apple a day.
pomme de terre|potato|f|Des frites, c'est des pommes de terre.|Fries are made of potatoes.
sucre|sugar|m|Sans sucre, merci.|No sugar, thanks.
sel|salt|m|Il manque un peu de sel.|It needs a bit of salt.
vin|wine|m|Un verre de vin rouge ?|A glass of red wine?
bière|beer|f|Une bière bien froide.|A nice cold beer.
verre|glass|m|On prend un verre ?|Shall we grab a drink?
restaurant|restaurant|m|On va au restaurant ce soir.|We're going to a restaurant tonight.
addition|bill (at a restaurant)|f|L'addition, s'il vous plaît.|The bill, please.
prix|price; prize|m|Quel est le prix ?|What's the price?
magasin|store, shop|m|Le magasin est fermé le dimanche.|The store is closed on Sundays.
dépanneur|convenience store (Québec)|m|Je vais au dépanneur acheter du lait.|I'm going to the corner store to buy milk.
marché|market|m|J'achète mes légumes au marché.|I buy my vegetables at the market.
gare|train station|f|La gare est loin d'ici ?|Is the station far from here?
aéroport|airport|m|Je dois être à l'aéroport à six heures.|I have to be at the airport at six.
billet|ticket; banknote|m|Un billet aller-retour, s'il vous plaît.|A round-trip ticket, please.
métro|subway, metro|m|Je prends le métro tous les jours.|I take the subway every day.
autobus|bus|m|L'autobus est en retard.|The bus is late.
vélo|bike|m|Je vais au travail à vélo.|I bike to work.
chemin|way, path|m|Je cherche mon chemin.|I'm trying to find my way.
gauche|left|f|Tournez à gauche.|Turn left.
droite|right (direction)|f|C'est la première rue à droite.|It's the first street on the right.
tout droit|straight ahead|phr|Continuez tout droit.|Keep going straight.
loin|far|adv|C'est loin d'ici ?|Is it far from here?
près|near, close|adv|J'habite près du parc.|I live near the park.
devant|in front of|prep|Je t'attends devant le cinéma.|I'll wait for you in front of the movie theatre.
derrière|behind|prep|Le parc est derrière l'école.|The park is behind the school.
entre|between|prep|Entre nous, je n'aime pas ce film.|Between us, I don't like this movie.
avant|before|prep|Appelle-moi avant midi.|Call me before noon.
après|after|prep|On se voit après le cours ?|See you after class?
pendant|during, for|prep|J'ai dormi pendant le film.|I slept during the movie.
depuis|since, for (ongoing)|prep|J'apprends le français depuis un an.|I've been learning French for a year.
jusqu'à|until, up to|prep|Le magasin est ouvert jusqu'à 21 h.|The store is open until 9 p.m.
vers|toward; around (time)|prep|On arrive vers midi.|We'll arrive around noon.
contre|against|prep|Je n'ai rien contre lui.|I have nothing against him.
alors|so, then|adv|Alors, on commence ?|So, shall we start?
donc|so, therefore|conj|Il pleut, donc je reste ici.|It's raining, so I'm staying here.
puis|then, next|adv|On mange, puis on part.|We eat, then we leave.
ensuite|then, next|adv|Ensuite, tournez à droite.|Then, turn right.
enfin|finally; well…|adv|Enfin, tu es là !|Finally, you're here!
peut-être|maybe, perhaps|adv|Peut-être demain.|Maybe tomorrow.
vraiment|really, truly|adv|C'est vraiment bon !|It's really good!
surtout|especially, above all|adv|J'aime surtout le chocolat.|I especially like chocolate.
assez|enough; quite|adv|J'ai assez mangé.|I've eaten enough.
presque|almost|adv|J'ai presque fini.|I'm almost done.
seulement|only|adv|J'ai seulement cinq dollars.|I only have five dollars.
tellement|so much, so|adv|Il fait tellement froid !|It's so cold!
plutôt|rather, fairly|adv|C'est plutôt facile.|It's fairly easy.
bientôt|soon|adv|À bientôt !|See you soon!
souvent|often|adv|On mange souvent ensemble.|We often eat together.
parfois|sometimes|adv|Parfois, je travaille de la maison.|Sometimes I work from home.
tôt|early|adv|Je me lève tôt.|I get up early.
tard|late|adv|Il est tard, je rentre.|It's late, I'm heading home.
vite|fast, quickly|adv|Parle moins vite, s'il te plaît.|Please speak more slowly.
ensemble|together|adv|On travaille ensemble.|We work together.
partout|everywhere|adv|Je t'ai cherché partout !|I looked for you everywhere!
dehors|outside|adv|Les enfants jouent dehors.|The kids are playing outside.
chaque|each, every|det|Chaque matin, je cours.|Every morning, I run.
plusieurs|several|det|J'ai plusieurs questions.|I have several questions.
aucun/aucune|no, none, not any|det|Je n'ai aucune idée.|I have no idea.
grand/grande|big, tall; great|adj|Ils ont une grande maison.|They have a big house.
petit/petite|small, little|adj|Mon appartement est petit.|My apartment is small.
bon/bonne|good|adj|C'est une bonne idée.|That's a good idea.
mauvais/mauvaise|bad|adj|Il fait mauvais aujourd'hui.|The weather is bad today.
nouveau/nouvelle|new|adj|J'ai un nouveau travail.|I have a new job.
vieux/vieille|old|adj|C'est une vieille maison.|It's an old house.
jeune|young|adj|Il est très jeune.|He's very young.
beau/belle|beautiful, handsome|adj|Quelle belle journée !|What a beautiful day!
joli/jolie|pretty|adj|Ta robe est très jolie.|Your dress is very pretty.
long/longue|long|adj|La journée a été longue.|It's been a long day.
court/courte|short|adj|Le film est court.|The movie is short.
vrai/vraie|true, real|adj|C'est vrai ?|Really? (lit. is it true?)
faux/fausse|false, wrong|adj|C'est faux !|That's wrong!
facile|easy|adj|Ce n'est pas facile.|It's not easy.
difficile|difficult|adj|Le français est difficile, mais beau.|French is hard, but beautiful.
possible|possible|adj|Est-ce que c'est possible ?|Is it possible?
important/importante|important|adj|C'est très important.|It's very important.
prêt/prête|ready|adj|Tu es prête ?|Are you ready?
fatigué/fatiguée|tired|adj|Je suis fatigué ce soir.|I'm tired tonight.
content/contente|happy, pleased|adj|Je suis content de te voir.|I'm happy to see you.
heureux/heureuse|happy|adj|Ils sont très heureux ensemble.|They're very happy together.
triste|sad|adj|Pourquoi tu es triste ?|Why are you sad?
malade|sick|adj|Je suis malade aujourd'hui.|I'm sick today.
occupé/occupée|busy|adj|Désolé, je suis occupé.|Sorry, I'm busy.
libre|free (available)|adj|Tu es libre ce soir ?|Are you free tonight?
gratuit/gratuite|free (no cost)|adj|L'entrée est gratuite.|Admission is free.
cher/chère|expensive; dear|adj|Ce restaurant est trop cher.|This restaurant is too expensive.
chaud/chaude|hot, warm|adj|Attention, c'est chaud !|Careful, it's hot!
froid/froide|cold|adj|L'eau est froide.|The water is cold.
premier/première|first|adj|Le premier jour, j'étais perdu.|On the first day, I was lost.
dernier/dernière|last|adj|C'est la dernière fois.|It's the last time.
prochain/prochaine|next|adj|On descend au prochain arrêt.|We get off at the next stop.
seul/seule|alone; only|adj|J'habite seul.|I live alone.
gentil/gentille|kind, nice|adj|Merci, c'est gentil.|Thanks, that's kind.
sympa|nice, friendly (informal)|adj|Ton ami est très sympa.|Your friend is really nice.
drôle|funny|adj|Ce film est vraiment drôle.|This movie is really funny.
intéressant/intéressante|interesting|adj|C'est un livre intéressant.|It's an interesting book.
ennuyeux/ennuyeuse|boring|adj|La réunion était ennuyeuse.|The meeting was boring.
plein/pleine|full|adj|Le métro est plein.|The subway is packed.
vide|empty|adj|Le frigo est vide.|The fridge is empty.
propre|clean; own|adj|La cuisine est propre.|The kitchen is clean.
sale|dirty|adj|Mes chaussures sont sales.|My shoes are dirty.
rapide|fast, quick|adj|Le train est rapide.|The train is fast.
lent/lente|slow|adj|Internet est lent ici.|The internet is slow here.
fort/forte|strong; loud|adj|Le café est trop fort.|The coffee is too strong.
simple|simple|adj|C'est simple comme bonjour.|It's as easy as pie.
différent/différente|different|adj|C'est très différent ici.|It's very different here.
meilleur/meilleure|better, best|adj|C'est le meilleur café de la ville.|It's the best coffee in town.
sûr/sûre|sure; safe|adj|Tu es sûr ?|Are you sure?
blanc/blanche|white|adj|Tout est blanc après la neige.|Everything is white after the snow.
noir/noire|black|adj|Un café noir, s'il vous plaît.|A black coffee, please.
rouge|red|adj|Un verre de vin rouge.|A glass of red wine.
bleu/bleue|blue|adj|Le ciel est bleu.|The sky is blue.
vert/verte|green|adj|J'aime le thé vert.|I like green tea.
jaune|yellow|adj|Le taxi jaune est là.|The yellow taxi is here.
deux|two|num|Deux cafés, s'il vous plaît.|Two coffees, please.
trois|three|num|J'ai trois cours aujourd'hui.|I have three classes today.
quatre|four|num|Une table pour quatre ?|A table for four?
cinq|five|num|Il est cinq heures.|It's five o'clock.
six|six|num|Le magasin ouvre à six heures.|The store opens at six.
sept|seven|num|Je me lève à sept heures.|I get up at seven.
huit|eight|num|Le film commence à huit heures.|The movie starts at eight.
neuf|nine; new (adj)|num|Le cours est à neuf heures.|The class is at nine.
dix|ten|num|Attends dix minutes.|Wait ten minutes.
vingt|twenty|num|Ça coûte vingt dollars.|It costs twenty dollars.
cent|one hundred|num|Il y a cent personnes.|There are a hundred people.
mille|one thousand|num|Mille mercis !|A thousand thanks!
emploi|job, employment|m|Je cherche un emploi à temps plein.|I'm looking for a full-time job.
entreprise|company, business|f|Elle travaille pour une grande entreprise.|She works for a big company.
réunion|meeting|f|J'ai une réunion à 10 h.|I have a meeting at 10.
patron/patronne|boss|mf|Mon patron est sympa.|My boss is nice.
collègue|colleague, coworker|mf|Je déjeune avec mes collègues.|I have lunch with my coworkers.
entrevue|job interview (Québec)|f|J'ai une entrevue demain matin.|I have an interview tomorrow morning.
entretien|interview (France); maintenance|m|L'entretien s'est bien passé.|The interview went well.
CV|résumé, CV|m|J'ai envoyé mon CV.|I sent my résumé.
salaire|salary|m|Le salaire est intéressant.|The salary is attractive.
expérience|experience|f|J'ai deux ans d'expérience.|I have two years of experience.
compétence|skill|f|Quelles sont vos compétences ?|What are your skills?
projet|project; plan|m|C'est un projet intéressant.|It's an interesting project.
équipe|team|f|J'aime travailler en équipe.|I like working in a team.
client/cliente|client, customer|mf|Le client a toujours raison.|The customer is always right.
poste|position (job)|m|Le poste est à Toronto.|The position is in Toronto.
stage|internship|m|J'ai fait un stage cet été.|I did an internship this summer.
cours|class, course|m|Le cours commence à neuf heures.|The class starts at nine.
examen|exam|m|J'ai un examen lundi.|I have an exam on Monday.
devoirs|homework|mpl|Tu as fini tes devoirs ?|Did you finish your homework?
université|university|f|Elle étudie à l'université.|She studies at university.
professeur|teacher, professor|mf|Mon professeur est patient.|My teacher is patient.
étudiant/étudiante|student|mf|Je suis étudiant en informatique.|I'm a computer science student.
langue|language; tongue|f|Tu parles combien de langues ?|How many languages do you speak?
français|French (language)|m|Le français est une belle langue.|French is a beautiful language.
anglais|English (language)|m|Tu parles anglais ?|Do you speak English?
musique|music|f|J'écoute de la musique.|I'm listening to music.
film|movie, film|m|C'était un bon film.|It was a good movie.
chanson|song|f|Je connais cette chanson !|I know this song!
jeu|game|m|C'est un jeu amusant.|It's a fun game.
sport|sport|m|Tu fais du sport ?|Do you play sports?
fête|party; holiday|f|Tu viens à la fête samedi ?|Are you coming to the party on Saturday?
cadeau|gift|m|C'est un cadeau pour toi.|It's a gift for you.
anniversaire|birthday; anniversary|m|Joyeux anniversaire !|Happy birthday!
vacances|vacation, holidays|fpl|Bonnes vacances !|Have a good vacation!
voyage|trip, journey|m|Bon voyage !|Have a good trip!
hiver|winter|m|L'hiver est long au Canada.|Winter is long in Canada.
été|summer|m|En été, on va au lac.|In summer, we go to the lake.
printemps|spring|m|Au printemps, il pleut beaucoup.|In spring, it rains a lot.
automne|fall, autumn|m|J'adore les couleurs de l'automne.|I love the colours of fall.
neige|snow|f|Il y a beaucoup de neige ce matin.|There's a lot of snow this morning.
pluie|rain|f|Je n'aime pas la pluie.|I don't like the rain.
soleil|sun|m|Il y a du soleil aujourd'hui.|It's sunny today.
froid|cold (noun)|m|J'ai froid !|I'm cold!
chaleur|heat|f|Quelle chaleur aujourd'hui !|It's so hot today!
tuque|winter hat, toque (Québec)|f|Mets ta tuque, il fait froid !|Put on your toque, it's cold!
manteau|coat|m|J'ai besoin d'un manteau d'hiver.|I need a winter coat.
vêtement|piece of clothing|m|J'ai acheté des vêtements.|I bought some clothes.
chaussure|shoe|f|Enlève tes chaussures, s'il te plaît.|Take off your shoes, please.
botte|boot|f|Il faut des bottes pour la neige.|You need boots for the snow.
chien|dog|m|Mon chien s'appelle Max.|My dog's name is Max.
chat|cat|m|Le chat dort toute la journée.|The cat sleeps all day.
arbre|tree|m|Il y a un grand arbre dans le jardin.|There's a big tree in the yard.
fleur|flower|f|Ces fleurs sont pour toi.|These flowers are for you.
mer|sea|f|J'aimerais voir la mer.|I'd like to see the sea.
lac|lake|m|On a un chalet au bord du lac.|We have a cottage by the lake.
montagne|mountain|f|On fait du ski à la montagne.|We go skiing in the mountains.
parc|park|m|On se promène dans le parc.|We're walking in the park.
médecin|doctor|m|Je dois aller chez le médecin.|I need to go to the doctor.
hôpital|hospital|m|Il travaille à l'hôpital.|He works at the hospital.
pharmacie|pharmacy, drugstore|f|Il y a une pharmacie au coin de la rue.|There's a drugstore at the corner.
santé|health|f|Santé !|Cheers! (lit. health!)
mal|pain, ache; badly|m|J'ai mal au dos.|My back hurts.
besoin|need|m|J'ai besoin d'aide.|I need help.
envie|desire, urge (avoir envie de = to feel like)|f|J'ai envie d'une pizza.|I feel like having pizza.
faim|hunger (avoir faim = to be hungry)|f|J'ai faim !|I'm hungry!
soif|thirst (avoir soif = to be thirsty)|f|Tu as soif ?|Are you thirsty?
peur|fear (avoir peur = to be afraid)|f|J'ai peur des araignées.|I'm afraid of spiders.
plaisir|pleasure|m|Avec plaisir !|With pleasure!
amour|love|m|L'amour, c'est compliqué.|Love is complicated.
bonsoir|good evening|phr|Bonsoir, une table pour deux ?|Good evening, a table for two?
bonne journée|have a good day|phr|Merci, bonne journée !|Thanks, have a good day!
garçon|boy|m|Le garçon joue dans le parc.|The boy is playing in the park.
canadien/canadienne|Canadian|adj|Elle est canadienne.|She's Canadian.
écouter|to listen (to)|v|J'écoute de la musique.|I'm listening to music.
cinéma|movie theatre, cinema|m|On va au cinéma ce soir ?|Shall we go to the movies tonight?
plage|beach|f|On va à la plage ?|Shall we go to the beach?
quinze|fifteen|num|Le bus passe toutes les quinze minutes.|The bus comes every fifteen minutes.
trente|thirty|num|J'ai trente minutes de pause.|I have a thirty-minute break.
soixante|sixty|num|Une heure, c'est soixante minutes.|An hour is sixty minutes.
téléphoner|to phone, to call|v|Je téléphone à ma mère.|I'm calling my mother.
réserver|to book, to reserve|v|J'aimerais réserver une table.|I'd like to book a table.
se coucher|to go to bed|v|Je me couche à onze heures.|I go to bed at eleven.
s'habiller|to get dressed|v|Je m'habille vite le matin.|I get dressed quickly in the morning.
tourner|to turn|v|Tournez à gauche au feu.|Turn left at the light.
continuer|to continue, to keep going|v|Continuez tout droit.|Keep going straight.
s'inquiéter|to worry|v|Ne t'inquiète pas, ça va aller.|Don't worry, it'll be fine.
lequel/laquelle|which one|pron|Laquelle préfères-tu ?|Which one do you prefer?
mieux|better (adverb)|adv|Je me sens mieux.|I feel better.
pire|worse|adj|C'est pire qu'hier.|It's worse than yesterday.
lentement|slowly|adv|Parlez plus lentement, s'il vous plaît.|Please speak more slowly.
dont|of which, whose|pron|Le livre dont je parle est ici.|The book I'm talking about is here.
celui/celle|the one|pron|Je préfère celui-ci.|I prefer this one.
venir de|to have just (done)|phr|Je viens de manger.|I just ate.
en train de|in the middle of (doing)|phr|Je suis en train de cuisiner.|I'm busy cooking.
chacun/chacune|each one, everyone|pron|Chacun a son avis.|Everyone has their own opinion.
quelques|a few, some|det|J'ai quelques questions.|I have a few questions.
pourtant|yet, however|adv|Il est riche, et pourtant il n'est pas heureux.|He's rich, and yet he isn't happy.
cependant|however|adv|Cependant, il faut rester prudent.|However, we must stay careful.
d'abord|first, at first|adv|D'abord, on mange.|First, we eat.
puisque|since (because)|conj|Puisque tu es là, aide-moi.|Since you're here, help me.
grâce à|thanks to|prep|J'ai réussi grâce à toi.|I succeeded thanks to you.
à cause de|because of|prep|Le vol est annulé à cause de la neige.|The flight is cancelled because of the snow.
avis|opinion|m|À mon avis, c'est une bonne idée.|In my opinion, it's a good idea.
regretter|to regret, to be sorry|v|Je regrette, je ne peux pas venir.|I'm sorry, I can't come.
dès que|as soon as|conj|Appelle-moi dès que tu arrives.|Call me as soon as you arrive.
lorsque|when (formal)|conj|Lorsque vous aurez terminé, vous pourrez partir.|When you've finished, you may leave.
pour que|so that (+ subjonctif)|conj|Je parle lentement pour que tu comprennes.|I speak slowly so that you understand.
bien que|although (+ subjonctif)|conj|Bien qu'il soit tard, je continue.|Although it's late, I'm carrying on.
avant que|before (+ subjonctif)|conj|Pars avant qu'il pleuve.|Leave before it rains.
à condition que|provided that (+ subjonctif)|conj|Je viens, à condition que tu conduises.|I'll come, provided that you drive.
sans que|without (+ subjonctif)|conj|Il est parti sans que je le voie.|He left without my seeing him.
construire|to build|v|Ils construisent une maison.|They're building a house.
réparer|to repair, to fix|v|Je dois faire réparer mon vélo.|I need to get my bike repaired.
madame|madam, Mrs.|f|Bonjour, madame !|Hello, madam!
monsieur|sir, Mr.|m|Merci, monsieur.|Thank you, sir.
cordialement|kind regards (emails)|adv|Cordialement, Alex|Kind regards, Alex
augmenter|to increase, to rise|v|Les prix augmentent.|Prices are rising.
diminuer|to decrease, to go down|v|Le chômage diminue.|Unemployment is going down.
développer|to develop|v|Il faut développer les transports en commun.|We need to develop public transit.
effectuer|to carry out, to make|v|Le paiement a été effectué.|The payment has been made.
affirmer|to state, to assert|v|Il affirme que c'est vrai.|He states that it's true.
posséder|to own, to possess|v|Elle possède deux voitures.|She owns two cars.
souligner|to stress, to underline|v|Je tiens à souligner ce point.|I want to stress this point.
constater|to notice, to observe|v|On constate une hausse des prix.|We can see a rise in prices.
permettre|to allow, to make possible|v|Ce projet permet de réduire la pollution.|This project makes it possible to reduce pollution.
ainsi|thus, in this way|adv|C'est ainsi que j'ai appris.|That's how I learned.
néanmoins|nevertheless|adv|C'est cher ; néanmoins, ça vaut la peine.|It's expensive; nevertheless, it's worth it.
toutefois|however|adv|Toutefois, il faut être prudent.|However, one must be careful.
en revanche|on the other hand|adv|En revanche, la campagne est calme.|On the other hand, the countryside is quiet.
d'ailleurs|besides, moreover|adv|D'ailleurs, il ne m'a jamais rappelé.|Besides, he never called me back.
par conséquent|as a result, therefore|adv|Par conséquent, les prix augmentent.|As a result, prices are rising.
certes|admittedly, certainly|adv|Certes, c'est difficile, mais c'est possible.|Admittedly, it's hard, but it's possible.
roi|king|m|Il était une fois un roi.|Once upon a time there was a king.
actuellement|currently, at the moment|adv|Actuellement, je travaille à Toronto.|Currently, I work in Toronto.
librairie|bookshop|f|J'ai acheté ce livre à la librairie.|I bought this book at the bookshop.
bibliothèque|library|f|J'emprunte des livres à la bibliothèque.|I borrow books at the library.
assister à|to attend (an event)|phr|J'ai assisté à la réunion.|I attended the meeting.
`;

export const VOCAB = RAW.trim().split('\n').map((line, i) => {
  const [fr, en, tag, exFr, exEn] = line.split('|');
  return { id: i, fr, en, tag, exFr, exEn };
});
