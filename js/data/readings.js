// Graded reading: short texts from A1 to C1 in the formats the TCF Canada uses
// (posters, messages, emails, announcements, articles, opinion pieces, fiction).
// Each sentence comes with its translation; tapping a word shows its meaning.
// paras: [[[french, english], …], …]   gloss: extra word meanings for this text
// quiz: { c: question, o: [right answer first, …], why }   (options are shuffled on screen)

export const READINGS = [
  // ------------------------------------------------------------------ A1
  {
    id: "sofia", level: "A1", kind: "Présentation", title: "Je m'appelle Sofia", en: "Sofia introduces herself", after: "er",
    paras: [
      [["Bonjour ! Je m'appelle Sofia.", "Hello! My name is Sofia."], ["J'ai vingt-cinq ans et je suis étudiante.", "I'm twenty-five and I'm a student."], ["J'habite à Toronto, dans un petit appartement.", "I live in Toronto, in a small apartment."]],
      [["J'aime la musique, le cinéma et le café.", "I like music, movies and coffee."], ["Je n'aime pas le froid !", "I don't like the cold!"], ["J'ai un frère, Marco. Il habite à Montréal.", "I have a brother, Marco. He lives in Montreal."], ["Il parle français et anglais.", "He speaks French and English."]],
    ],
    quiz: [
      { c: "Sofia habite…", o: ["à Toronto", "à Montréal", "à Québec"] },
      { c: "Quel âge a Sofia ?", o: ["25 ans", "20 ans", "35 ans"] },
      { c: "Qu'est-ce que Sofia n'aime pas ?", o: ["le froid", "le café", "la musique"] },
      { c: "Marco, c'est…", o: ["son frère", "son ami", "son professeur"] },
    ],
  },
  {
    id: "marche", level: "A1", kind: "Affiche", title: "Le marché du samedi", en: "A poster for a farmers' market", after: "nombres",
    gloss: { "fermier": "farm (adj.), farmer", "miel": "honey", "gratuite": "free (of charge)", "stationnement": "parking (Québec)", "derrière": "behind", "église": "church" },
    paras: [
      [["Marché fermier de Saint-Laurent", "Saint-Laurent farmers' market"]],
      [["Tous les samedis, de 8 h à 14 h.", "Every Saturday, from 8 a.m. to 2 p.m."], ["Fruits, légumes, pain, fromage et miel.", "Fruit, vegetables, bread, cheese and honey."], ["Entrée gratuite.", "Free admission."], ["Le café est à 2 $.", "Coffee is $2."], ["Stationnement derrière l'église.", "Parking behind the church."]],
    ],
    quiz: [
      { c: "Le marché est ouvert…", o: ["le samedi", "le dimanche", "tous les jours"] },
      { c: "Il ferme à…", o: ["14 h", "8 h", "16 h"] },
      { c: "Combien coûte l'entrée ?", o: ["Rien : c'est gratuit.", "2 $", "8 $"], why: "« Entrée gratuite »: the coffee is what costs $2." },
      { c: "Où est le stationnement ?", o: ["derrière l'église", "devant le marché", "dans la rue Saint-Laurent"] },
    ],
  },
  {
    id: "texto", level: "A1", kind: "Texto", title: "Un message de Léa", en: "A text from a friend", after: "aller",
    gloss: { "libre": "free (not busy)", "sous-titres": "subtitles", "poutine": "poutine (fries, cheese curds, gravy)", "réponds-moi": "answer me", "bisous": "kisses, love (to friends)" },
    paras: [
      [["Salut ! Tu es libre ce soir ?", "Hi! Are you free tonight?"], ["On va au cinéma avec Hugo à 19 h.", "We're going to the movies with Hugo at 7 p.m."], ["Le film est en français, avec des sous-titres.", "The film is in French, with subtitles."], ["Après, on va manger une poutine.", "After that, we're going to eat poutine."], ["Tu viens ? Réponds-moi vite !", "Are you coming? Answer me quickly!"], ["Bisous, Léa", "Love, Léa"]],
    ],
    quiz: [
      { c: "Léa propose…", o: ["un film et un repas", "un match de hockey", "un cours de français"] },
      { c: "Le film commence à…", o: ["19 h", "17 h", "21 h"] },
      { c: "Après le film, ils vont…", o: ["manger", "danser", "dormir"] },
    ],
  },
  {
    id: "karim", level: "A1", kind: "Récit", title: "La journée de Karim", en: "A day in Karim's life", after: "temps",
    gloss: { "demie": "half (et demie = half past)", "centre-ville": "downtown", "collègues": "colleagues", "soccer": "soccer (in Canada)" },
    paras: [
      [["Karim commence sa journée à six heures et demie.", "Karim starts his day at half past six."], ["Il prend le métro à sept heures.", "He takes the subway at seven."], ["Il travaille dans une banque, au centre-ville.", "He works in a bank, downtown."], ["À midi, il mange avec ses collègues.", "At noon, he eats with his colleagues."]],
      [["Le soir, il fait du sport ou il regarde la télé.", "In the evening, he does sport or watches TV."], ["Le samedi, il ne travaille pas : il joue au soccer avec ses amis.", "On Saturdays, he doesn't work: he plays soccer with his friends."]],
    ],
    quiz: [
      { c: "Karim travaille…", o: ["dans une banque", "dans une école", "dans un restaurant"] },
      { c: "Comment va-t-il au travail ?", o: ["en métro", "à pied", "en voiture"] },
      { c: "Que fait Karim le samedi ?", o: ["Il joue au soccer.", "Il travaille.", "Il regarde la télé toute la journée."] },
    ],
  },

  // ------------------------------------------------------------------ A2
  {
    id: "chauffage", level: "A2", kind: "Courriel", title: "Le chauffage ne marche pas", en: "An email to the landlord", after: "pc-avoir",
    gloss: { "chauffage": "heating", "marche": "works (machines)", "surtout": "especially", "d'avance": "in advance" },
    paras: [
      [["Bonjour monsieur Tremblay,", "Hello Mr. Tremblay,"]],
      [["Je vous écris parce que le chauffage ne marche pas dans mon appartement depuis hier soir.", "I'm writing because the heating hasn't worked in my apartment since last night."], ["Il fait très froid, surtout dans la chambre.", "It's very cold, especially in the bedroom."], ["J'ai essayé de vous appeler ce matin, mais vous n'avez pas répondu.", "I tried to call you this morning, but you didn't answer."]],
      [["Est-ce que quelqu'un peut venir aujourd'hui ou demain ?", "Can someone come today or tomorrow?"], ["Je suis à la maison après 16 h.", "I'm home after 4 p.m."]],
      [["Merci d'avance,", "Thanks in advance,"], ["Amina Diallo, appartement 4B", "Amina Diallo, apartment 4B"]],
    ],
    quiz: [
      { c: "Pourquoi Amina écrit-elle ?", o: ["Le chauffage est en panne.", "Elle veut déménager.", "Elle a perdu ses clés."], why: "« en panne » means broken down: it paraphrases « ne marche pas »." },
      { c: "Le problème a commencé…", o: ["hier soir", "ce matin", "il y a une semaine"] },
      { c: "Qu'est-ce qu'Amina a fait ce matin ?", o: ["Elle a essayé de téléphoner au propriétaire.", "Elle a réparé le chauffage.", "Elle est allée au travail."] },
      { c: "Quand est-elle disponible ?", o: ["après 16 h", "le matin", "seulement demain"] },
    ],
  },
  {
    id: "hiver", level: "A2", kind: "Blog", title: "Mon premier hiver", en: "A newcomer's first Canadian winter", after: "imparfait",
    gloss: { "prêté": "lent", "patiner": "to skate", "gelé": "frozen", "riait": "laughed, was laughing", "tombais": "fell, kept falling" },
    paras: [
      [["Je suis arrivée au Canada en décembre, il y a trois ans.", "I arrived in Canada in December, three years ago."], ["Le premier matin, j'ai ouvert la fenêtre et tout était blanc.", "The first morning, I opened the window and everything was white."], ["Il faisait moins vingt ! Je ne savais pas qu'il pouvait faire si froid.", "It was minus twenty! I didn't know it could be so cold."]],
      [["Je n'avais pas de vrai manteau, alors ma voisine m'a prêté le sien.", "I didn't have a real coat, so my neighbour lent me hers."], ["Ensuite, elle m'a appris à patiner sur le lac gelé.", "Then she taught me to skate on the frozen lake."], ["Je tombais tout le temps, mais on riait beaucoup.", "I kept falling, but we laughed a lot."]],
      [["Aujourd'hui, j'adore l'hiver.", "Today, I love winter."], ["Et ma voisine est devenue ma meilleure amie.", "And my neighbour became my best friend."]],
    ],
    quiz: [
      { c: "Quand l'autrice est-elle arrivée au Canada ?", o: ["il y a trois ans", "l'année dernière", "il y a vingt ans"] },
      { c: "Qu'est-ce que la voisine lui a prêté ?", o: ["un manteau", "des patins", "de l'argent"] },
      { c: "Que pense-t-elle de l'hiver maintenant ?", o: ["Elle l'adore.", "Elle le déteste.", "Elle a toujours peur du froid."] },
      { c: "Qui est sa meilleure amie aujourd'hui ?", o: ["sa voisine", "sa sœur", "sa collègue"] },
    ],
  },
  {
    id: "gare", level: "A2", kind: "Annonce", title: "Annonce à la gare", en: "A station announcement (TCF listening style)", after: "futur",
    gloss: { "retard": "delay", "environ": "about, around", "voie": "track", "prévu": "scheduled, planned", "en raison de": "due to", "travaux": "construction work", "wagon-restaurant": "dining car", "trajet": "trip, journey", "kiosque": "kiosk, stand", "remercions": "thank" },
    paras: [
      [["Mesdames et messieurs, votre attention, s'il vous plaît.", "Ladies and gentlemen, your attention, please."], ["Le train 64 à destination de Québec partira avec un retard d'environ vingt minutes.", "Train 64 to Quebec City will leave about twenty minutes late."], ["Le départ est maintenant prévu à 15 h 40, voie 6.", "Departure is now scheduled for 3:40 p.m., track 6."]],
      [["En raison de travaux, le wagon-restaurant sera fermé pendant tout le trajet.", "Due to repairs, the dining car will be closed for the whole trip."], ["Des boissons et des sandwichs sont en vente au kiosque, près de l'entrée principale.", "Drinks and sandwiches are on sale at the kiosk, near the main entrance."], ["Nous vous remercions de votre patience.", "Thank you for your patience."]],
    ],
    quiz: [
      { c: "Le train va…", o: ["à Québec", "à Montréal", "à Ottawa"] },
      { c: "À quelle heure le train part-il maintenant ?", o: ["15 h 40", "15 h 20", "16 h"] },
      { c: "Pendant le voyage, on ne pourra pas…", o: ["manger au wagon-restaurant", "s'asseoir", "acheter un billet"] },
      { c: "Où peut-on acheter à manger ?", o: ["au kiosque, près de l'entrée", "dans le train", "sur la voie 6"] },
    ],
  },
  {
    id: "soupe", level: "A2", kind: "Recette", title: "La soupe aux pois", en: "A traditional Québec recipe", after: "imperatif",
    gloss: { "pois": "peas", "oignon": "onion", "morceau": "piece", "jambon": "ham", "la veille": "the day before", "lendemain": "next day", "casserole": "pot, saucepan", "cuire": "to cook", "feu doux": "low heat", "ajoutez": "add", "poivre": "pepper", "servez": "serve", "plat": "dish" },
    paras: [
      [["Pour quatre personnes, il faut : un sac de pois jaunes, un oignon, deux carottes, un morceau de jambon et deux litres d'eau.", "For four people, you need: a bag of yellow peas, an onion, two carrots, a piece of ham and two litres of water."]],
      [["La veille, mettez les pois dans l'eau froide.", "The day before, put the peas in cold water."], ["Le lendemain, coupez l'oignon et les carottes en petits morceaux.", "The next day, cut the onion and the carrots into small pieces."], ["Mettez tout dans une grande casserole avec le jambon.", "Put everything in a big pot with the ham."], ["Faites cuire à feu doux pendant trois heures.", "Cook over low heat for three hours."], ["Ajoutez du sel et du poivre, et servez avec du pain chaud.", "Add salt and pepper, and serve with warm bread."]],
      [["C'est un plat traditionnel du Québec, parfait quand il fait froid.", "It's a traditional Québec dish, perfect when it's cold."]],
    ],
    quiz: [
      { c: "Qu'est-ce qu'on fait la veille ?", o: ["On met les pois dans l'eau.", "On coupe les carottes.", "On fait cuire la soupe."] },
      { c: "La soupe cuit pendant…", o: ["trois heures", "deux heures", "trente minutes"] },
      { c: "On sert la soupe avec…", o: ["du pain chaud", "du riz", "du fromage"] },
    ],
  },

  // ------------------------------------------------------------------ B1
  {
    id: "teletravail", level: "B1", kind: "Forum", title: "Le télétravail : pour ou contre ?", en: "Two opinions on a forum", after: "opinion",
    gloss: { "télétravail": "remote work", "gagne": "gain, save (time)", "autoroute": "highway", "davantage": "more", "seule": "alone, lonely", "manquaient": "were missed (ils me manquaient = I missed them)", "compromis": "compromise" },
    paras: [
      [["Question du jour : le télétravail, c'est une bonne idée ?", "Question of the day: is remote work a good idea?"]],
      [["Julien, Laval : Pour moi, c'est génial.", "Julien, Laval: For me, it's great."], ["Je gagne deux heures par jour parce que je ne prends plus l'autoroute.", "I save two hours a day because I don't take the highway anymore."], ["En plus, je suis moins stressé et je vois davantage mes enfants.", "Plus, I'm less stressed and I see my kids more."]],
      [["Nadia, Sherbrooke : Je ne suis pas tout à fait d'accord.", "Nadia, Sherbrooke: I don't completely agree."], ["Au début, j'aimais travailler de chez moi, mais après quelques mois, je me sentais seule.", "At first, I liked working from home, but after a few months, I felt lonely."], ["Mes collègues me manquaient, et c'était difficile de séparer le travail et la vie privée.", "I missed my colleagues, and it was hard to separate work and private life."], ["Maintenant, je vais au bureau trois jours par semaine : c'est le meilleur compromis.", "Now I go to the office three days a week: it's the best compromise."]],
    ],
    quiz: [
      { c: "Selon Julien, le principal avantage du télétravail, c'est…", o: ["le temps gagné", "le salaire", "les collègues"] },
      { c: "Quel problème Nadia a-t-elle eu ?", o: ["Elle se sentait isolée.", "Elle passait trop de temps sur la route.", "Son patron était fâché."], why: "« isolée » paraphrases « seule »: the TCF often tests this way." },
      { c: "Que fait Nadia aujourd'hui ?", o: ["Elle partage son temps entre le bureau et la maison.", "Elle travaille seulement à la maison.", "Elle a quitté son emploi."] },
      { c: "Nadia est…", o: ["en partie d'accord avec Julien", "complètement d'accord avec Julien", "contre tout travail à la maison"] },
    ],
  },
  {
    id: "benevoles", level: "B1", kind: "Annonce", title: "La bibliothèque cherche des bénévoles", en: "A call for volunteers", after: "relatifs",
    gloss: { "bénévoles": "volunteers", "s'adresse": "is aimed at", "lecture": "reading", "aucune": "no, not any", "formation": "training", "offerte": "offered", "maternelle": "native (langue maternelle = first language)", "bienvenues": "welcome", "inscrire": "sign up, register" },
    paras: [
      [["La bibliothèque de Verdun cherche des bénévoles pour son nouveau programme « Lire ensemble ».", "The Verdun library is looking for volunteers for its new program « Lire ensemble » (Reading together)."], ["Le programme s'adresse aux enfants de 6 à 10 ans qui ont des difficultés en lecture.", "The program is for children aged 6 to 10 who have trouble reading."]],
      [["Chaque bénévole lit avec le même enfant une heure par semaine, le mardi ou le jeudi après l'école.", "Each volunteer reads with the same child one hour a week, on Tuesday or Thursday after school."], ["Aucune expérience n'est nécessaire : une formation de deux heures est offerte en septembre.", "No experience is needed: a two-hour training session is offered in September."], ["Les personnes dont le français n'est pas la langue maternelle sont aussi les bienvenues.", "People whose first language isn't French are also welcome."]],
      [["Pour vous inscrire, écrivez à la bibliothèque avant le 15 août.", "To sign up, write to the library before August 15."]],
    ],
    quiz: [
      { c: "Le programme aide…", o: ["des enfants qui lisent difficilement", "des adultes qui apprennent le français", "les employés de la bibliothèque"] },
      { c: "Combien de temps faut-il donner ?", o: ["une heure par semaine", "deux heures par jour", "tout l'été"] },
      { c: "Pour devenir bénévole, il faut…", o: ["s'inscrire avant le 15 août", "avoir déjà de l'expérience", "parler français depuis l'enfance"], why: "The text says no experience is needed and non-native speakers are welcome." },
    ],
  },
  {
    id: "gaspesie", level: "B1", kind: "Blog", title: "Notre voyage en Gaspésie", en: "A road trip blog post", after: "pqp",
    gloss: { "gaspésie": "the Gaspé Peninsula (Québec)", "tour": "tour, trip around", "complet": "full, booked up", "rocher": "rock", "impressionnant": "impressive", "fous de bassan": "northern gannets (sea birds)", "milliers": "thousands", "malgré": "despite" },
    paras: [
      [["L'été dernier, nous avons fait le tour de la Gaspésie en voiture.", "Last summer, we drove around the Gaspé Peninsula."], ["Nous avions réservé tous nos hôtels à l'avance, ce qui était une bonne idée : en juillet, tout est complet.", "We had booked all our hotels in advance, which was a good idea: in July, everything is full."]],
      [["Le troisième jour, nous sommes arrivés à Percé.", "On the third day, we arrived in Percé."], ["Le rocher était encore plus impressionnant que sur les photos que j'avais vues.", "The rock was even more impressive than in the photos I had seen."], ["Nous avons pris le bateau jusqu'à l'île Bonaventure, où vivent des milliers de fous de Bassan.", "We took the boat to Bonaventure Island, where thousands of gannets live."]],
      [["Le seul problème : il a plu pendant quatre jours sur sept !", "The only problem: it rained four days out of seven!"], ["Malgré la pluie, c'est le plus beau voyage que nous ayons fait.", "Despite the rain, it's the most beautiful trip we've ever taken."]],
    ],
    quiz: [
      { c: "Pourquoi avaient-ils réservé à l'avance ?", o: ["Les hôtels sont pleins en été.", "C'était moins cher.", "Ils voyageaient en hiver."] },
      { c: "Le rocher Percé était…", o: ["encore plus beau que sur les photos", "décevant", "fermé aux touristes"] },
      { c: "Quel a été le point négatif du voyage ?", o: ["le mauvais temps", "les hôtels", "le bateau"] },
    ],
  },
  {
    id: "velo", level: "B1", kind: "Article", title: "Plus de pistes cyclables à Montréal", en: "A local news article", after: "connecteurs",
    gloss: { "pistes cyclables": "bike lanes", "d'ici": "by (a date)", "mairesse": "mayor (woman)", "circulation": "traffic", "environ": "about", "cyclistes": "cyclists", "ravis": "delighted", "commerçants": "shopkeepers", "craignent": "fear", "stationnement": "parking", "travaux": "construction work", "prévu": "planned" },
    paras: [
      [["La Ville de Montréal a annoncé hier la construction de 50 kilomètres de nouvelles pistes cyclables d'ici 2028.", "The City of Montreal announced yesterday that 50 kilometres of new bike lanes will be built by 2028."], ["Selon la mairesse, l'objectif est de réduire la circulation et la pollution au centre-ville.", "According to the mayor, the goal is to reduce traffic and pollution downtown."], ["Le projet coûtera environ 40 millions de dollars.", "The project will cost about 40 million dollars."]],
      [["Les cyclistes sont évidemment ravis.", "Cyclists are obviously delighted."], ["Cependant, certains commerçants s'inquiètent : ils craignent de perdre des places de stationnement, et donc des clients.", "However, some shopkeepers are worried: they fear losing parking spaces, and therefore customers."], ["La Ville promet de consulter les résidents avant le début des travaux, prévu au printemps.", "The City promises to consult residents before work begins, planned for the spring."]],
    ],
    quiz: [
      { c: "Quel est le but du projet ?", o: ["diminuer la circulation et la pollution", "construire des stationnements", "attirer des touristes"] },
      { c: "Qui n'est pas content ?", o: ["certains commerçants", "les cyclistes", "la mairesse"] },
      { c: "Pourquoi ?", o: ["Ils ont peur de perdre des clients.", "Le projet est trop lent.", "Ils n'aiment pas le vélo."] },
      { c: "Quand les travaux commenceront-ils ?", o: ["au printemps", "en 2028", "demain"] },
    ],
  },

  // ------------------------------------------------------------------ B2
  {
    id: "logement", level: "B2", kind: "Article", title: "La crise du logement", en: "A news analysis", after: "subj2",
    gloss: { "loyer": "rent", "hausse": "rise, increase", "touche": "affects", "arrivants": "arrivals (nouveaux arrivants = newcomers)", "consacrent": "devote, spend", "logement": "housing", "disponibles": "available", "délivrance": "issuing", "permis": "permits", "sociaux": "social", "location": "rental", "court terme": "short term", "unanimité": "unanimous agreement", "propriétaires": "landlords, owners", "notamment": "notably, in particular", "taux d'intérêt": "interest rates" },
    paras: [
      [["En cinq ans, le loyer moyen à Toronto a augmenté de près de 40 %.", "In five years, the average rent in Toronto has risen by nearly 40%."], ["Cette hausse touche surtout les jeunes et les nouveaux arrivants, qui consacrent parfois plus de la moitié de leur salaire au logement.", "This rise mainly affects young people and newcomers, who sometimes spend more than half their salary on housing."]],
      [["Pour les experts, la cause principale est claire : on ne construit pas assez.", "For experts, the main cause is clear: not enough is being built."], ["La population augmente plus vite que le nombre de logements disponibles.", "The population is growing faster than the number of available homes."]],
      [["Plusieurs solutions ont été proposées : accélérer la délivrance des permis, construire des logements sociaux ou encore limiter les locations touristiques à court terme.", "Several solutions have been proposed: issuing permits faster, building social housing, or limiting short-term tourist rentals."], ["Toutefois, aucune ne fait l'unanimité.", "However, none of them has everyone's support."], ["Les propriétaires, eux, rappellent que leurs coûts ont aussi augmenté, notamment les taxes et les taux d'intérêt.", "Landlords, for their part, point out that their costs have also gone up, notably taxes and interest rates."]],
    ],
    quiz: [
      { c: "Qui est le plus touché par la hausse des loyers ?", o: ["les jeunes et les nouveaux arrivants", "les propriétaires", "les experts"] },
      { c: "Selon les experts, la cause principale est…", o: ["le manque de construction", "les taux d'intérêt", "le tourisme"] },
      { c: "« Aucune ne fait l'unanimité » signifie que…", o: ["les solutions ne mettent pas tout le monde d'accord", "personne ne propose de solution", "toutes les solutions sont acceptées"] },
      { c: "Les propriétaires soulignent que…", o: ["leurs dépenses ont augmenté aussi", "les loyers sont trop bas", "il faut construire plus vite"] },
    ],
  },
  {
    id: "ia-ecole", level: "B2", kind: "Deux opinions", title: "L'intelligence artificielle à l'école", en: "Two short opinion pieces (TCF writing task 3 style)", after: "subj2",
    gloss: { "interdire": "to ban", "servir": "to use (se servir de)", "notion": "concept", "autrement": "differently", "rythme": "pace", "crains": "fear", "réfléchissent": "think, reflect", "confier": "to entrust", "outil": "tool", "maîtrisent": "master", "raisonner": "to reason" },
    paras: [
      [["Document 1, une enseignante : Interdire l'intelligence artificielle en classe serait une erreur.", "Document 1, a teacher: Banning artificial intelligence in class would be a mistake."], ["Nos élèves l'utiliseront toute leur vie ; il vaut mieux qu'ils apprennent à s'en servir de façon critique.", "Our students will use it all their lives; it's better that they learn to use it critically."], ["Bien utilisée, elle peut expliquer une notion autrement, pour que chacun avance à son rythme.", "Used well, it can explain a concept differently, so that everyone moves forward at their own pace."]],
      [["Document 2, un parent : Je crains que mes enfants ne réfléchissent plus par eux-mêmes.", "Document 2, a parent: I'm afraid my children will no longer think for themselves."], ["Pourquoi chercher une réponse quand une machine la donne en deux secondes ?", "Why look for an answer when a machine gives it in two seconds?"], ["Avant de leur confier un tel outil, il faudrait qu'ils maîtrisent les bases : lire, écrire, raisonner.", "Before giving them such a tool, they should master the basics: reading, writing, reasoning."]],
    ],
    quiz: [
      { c: "L'enseignante pense que…", o: ["les élèves doivent apprendre à bien utiliser l'IA", "l'IA doit être interdite", "l'IA remplacera les enseignants"] },
      { c: "Le parent a peur que ses enfants…", o: ["ne pensent plus par eux-mêmes", "n'aiment plus l'école", "passent trop de temps dehors"] },
      { c: "Sur quoi le parent insiste-t-il ?", o: ["Il faut d'abord maîtriser les bases.", "L'IA coûte trop cher.", "Les enseignants manquent de formation."] },
      { c: "Les deux documents…", o: ["ont des avis opposés", "sont du même avis", "parlent de l'université"] },
    ],
  },
  {
    id: "cheffe", level: "B2", kind: "Entrevue", title: "Entrevue avec une cheffe", en: "A radio interview (TCF listening style)", after: "discours",
    gloss: { "cheffe": "chef (woman)", "comptabilité": "accounting", "équipe": "team", "entièrement": "entirely", "évidemment": "obviously", "conserves": "preserves, canned food", "conseil": "piece of advice", "failli": "almost (j'ai failli = I almost)", "abandonner": "to give up" },
    paras: [
      [["Mélanie, vous avez ouvert votre restaurant il y a dix ans. Qu'est-ce qui a changé depuis ?", "Mélanie, you opened your restaurant ten years ago. What has changed since?"], ["Beaucoup de choses ! Au début, je faisais tout moi-même : la cuisine, le service, la comptabilité.", "Lots of things! At first, I did everything myself: cooking, serving, accounting."], ["Aujourd'hui, j'ai une équipe de douze personnes.", "Today, I have a team of twelve."]],
      [["Votre cuisine est entièrement locale. Pourquoi ce choix ?", "Your cooking is entirely local. Why this choice?"], ["Parce que je crois qu'on a tout ce qu'il faut au Québec : des légumes extraordinaires, des fromages, des poissons.", "Because I believe we have everything we need in Québec: amazing vegetables, cheeses, fish."], ["Évidemment, en hiver, c'est plus compliqué ; on fait beaucoup de conserves pendant l'été.", "Of course, in winter it's more complicated; we do a lot of preserving during the summer."]],
      [["Un conseil pour les jeunes qui veulent ouvrir un restaurant ?", "Any advice for young people who want to open a restaurant?"], ["Soyez patients. Les deux premières années ont été très dures, et j'ai failli abandonner plusieurs fois.", "Be patient. The first two years were very hard, and I almost gave up several times."]],
    ],
    quiz: [
      { c: "Au début, Mélanie…", o: ["travaillait seule", "avait douze employés", "ne cuisinait pas"] },
      { c: "Comment s'adapte-t-elle à l'hiver ?", o: ["Elle prépare des conserves en été.", "Elle ferme le restaurant.", "Elle importe des légumes."] },
      { c: "« J'ai failli abandonner » signifie…", o: ["J'ai presque abandonné.", "J'ai abandonné.", "Je n'ai jamais pensé à abandonner."] },
      { c: "Son principal conseil :", o: ["être patient", "travailler seul", "acheter local"] },
    ],
  },
  {
    id: "sommeil", level: "B2", kind: "Article", title: "Pourquoi dormons-nous mal ?", en: "A popular-science article", after: "gerondif",
    gloss: { "enquête": "survey", "sommeil": "sleep", "or": "yet, now (introduces a contrast)", "écrans": "screens", "retarde": "delays", "endormir": "to fall asleep (s'endormir)", "éteignant": "turning off (gérondif of éteindre)", "moyenne": "average", "manque": "lack", "affaiblit": "weakens", "immunitaire": "immune" },
    paras: [
      [["Selon une enquête récente, un Canadien sur trois ne dort pas assez.", "According to a recent survey, one in three Canadians doesn't sleep enough."], ["Les spécialistes recommandent entre sept et neuf heures de sommeil par nuit pour un adulte.", "Specialists recommend between seven and nine hours of sleep a night for an adult."], ["Or, nous passons de plus en plus de temps devant des écrans, même au lit.", "Yet we spend more and more time in front of screens, even in bed."]],
      [["La lumière bleue retarde la production de mélatonine, l'hormone qui nous aide à nous endormir.", "Blue light delays the production of melatonin, the hormone that helps us fall asleep."], ["En éteignant son téléphone une heure avant de se coucher, on s'endort en moyenne plus vite.", "By turning off your phone an hour before bed, you fall asleep faster on average."], ["Le manque de sommeil n'est pas sans conséquences : il augmente le risque d'accidents et affaiblit le système immunitaire.", "Lack of sleep is not without consequences: it increases the risk of accidents and weakens the immune system."]],
    ],
    quiz: [
      { c: "Combien de Canadiens manquent de sommeil ?", o: ["environ un tiers", "la moitié", "presque tous"] },
      { c: "Dans la phrase 3, « Or » introduit…", o: ["une opposition", "un exemple", "une conclusion"] },
      { c: "Quel conseil le texte donne-t-il ?", o: ["éteindre son téléphone une heure avant de dormir", "dormir moins de sept heures", "prendre de la mélatonine"], why: "Mélatonine is mentioned, but as the hormone our body makes: a classic word trap." },
      { c: "« N'est pas sans conséquences » signifie…", o: ["a des conséquences", "n'a aucune conséquence", "a peu de conséquences"] },
    ],
  },

  // ------------------------------------------------------------------ C1
  {
    id: "langue-vivante", level: "C1", kind: "Chronique", title: "Le français, langue vivante", en: "An opinion column on language", after: "nuance-c1",
    gloss: { "se perd": "is getting lost, is dying out", "anglicismes": "anglicisms", "envahissent": "invade", "discours": "talk, rhetoric", "plaignaient": "complained", "emprunte": "borrows", "légitime": "legitimate", "minoritaire": "in the minority", "encore faut-il": "but one still has to", "crispation": "tensing up, rigidity", "courriel": "email (Québec word)", "clavardage": "online chat (Québec word)", "renoncer": "to give up" },
    paras: [
      [["On entend souvent dire que le français « se perd », que les jeunes le parlent mal et que les anglicismes l'envahissent.", "We often hear that French is « getting lost », that young people speak it badly and that anglicisms are invading it."], ["Ce discours n'a pourtant rien de nouveau : au XVIIe siècle déjà, certains se plaignaient des mots venus d'Italie.", "Yet this kind of talk is nothing new: back in the 17th century, some people were already complaining about words from Italy."], ["Une langue qui emprunte n'est pas une langue qui meurt ; c'est, au contraire, une langue bien vivante.", "A language that borrows is not a dying language; on the contrary, it is very much alive."]],
      [["Certes, il est légitime de vouloir protéger le français, surtout en Amérique du Nord, où il est minoritaire.", "Admittedly, it is legitimate to want to protect French, especially in North America, where it is a minority language."], ["Encore faut-il distinguer la protection de la crispation.", "But one must still tell protection apart from rigidity."], ["Les mots québécois comme « courriel » ou « clavardage », inventés pour remplacer l'anglais, montrent qu'on peut innover sans renoncer à son identité.", "Québec words like « courriel » or « clavardage », invented to replace English, show that you can innovate without giving up your identity."]],
    ],
    quiz: [
      { c: "Selon l'auteur, la peur que le français « se perde »…", o: ["existe depuis des siècles", "est récente", "est confirmée par les chiffres"] },
      { c: "Pour l'auteur, emprunter des mots…", o: ["montre qu'une langue est vivante", "menace la langue", "devrait être interdit"] },
      { c: "« Encore faut-il distinguer la protection de la crispation » signifie…", o: ["Il faut quand même faire la différence entre protéger et se fermer.", "Il ne faut pas protéger la langue.", "La protection de la langue est inutile."] },
      { c: "Les exemples « courriel » et « clavardage » montrent…", o: ["qu'on peut créer des mots français modernes", "que l'anglais a gagné", "que les jeunes parlent mal"] },
    ],
  },
  {
    id: "dernier-train", level: "C1", kind: "Nouvelle", title: "Le dernier train", en: "The opening of a short story (passé simple)", after: "passe-simple",
    gloss: { "quai": "platform", "désert": "deserted", "lampadaires": "streetlights", "consulta": "checked (passé simple of consulter)", "s'approcha": "came closer (passé simple)", "tendit": "held out, handed (passé simple of tendre)", "reconnut": "recognized (passé simple of reconnaître)", "écriture": "handwriting", "portait": "bore, carried", "releva": "raised (passé simple of relever)", "disparu": "disappeared" },
    paras: [
      [["Il était presque minuit lorsque Claire arriva à la gare.", "It was almost midnight when Claire arrived at the station."], ["Le quai était désert, et la neige tombait en silence sous les lampadaires.", "The platform was deserted, and the snow was falling silently under the streetlights."], ["Elle consulta sa montre : le dernier train devait partir dans trois minutes.", "She checked her watch: the last train was due to leave in three minutes."]],
      [["Soudain, un vieil homme s'approcha d'elle et lui tendit une enveloppe.", "Suddenly, an old man came up to her and handed her an envelope."], ["« Vous l'avez laissée tomber », dit-il simplement.", "« You dropped this », he said simply."], ["Claire ne reconnut pas l'écriture, mais l'enveloppe portait bien son nom.", "Claire didn't recognize the handwriting, but the envelope did bear her name."], ["Lorsqu'elle releva la tête, l'homme avait disparu, et le train entrait en gare.", "When she looked up, the man had vanished, and the train was pulling into the station."]],
    ],
    quiz: [
      { c: "Quel temps faisait-il ?", o: ["Il neigeait.", "Il pleuvait.", "Il faisait chaud."] },
      { c: "Qu'a fait le vieil homme ?", o: ["Il lui a donné une enveloppe.", "Il a pris le train.", "Il lui a demandé l'heure."] },
      { c: "« Reconnut » vient du verbe…", o: ["reconnaître", "recevoir", "revenir"] },
      { c: "À la fin…", o: ["l'homme n'était plus là", "Claire avait raté le train", "Claire avait ouvert l'enveloppe"] },
    ],
  },
  {
    id: "voitures", level: "C1", kind: "Éditorial", title: "Faut-il bannir les voitures du centre-ville ?", en: "A newspaper editorial", after: "verbes-precis",
    gloss: { "bannir": "to ban", "spectaculaires": "spectacular", "proximité": "local (commerces de proximité = local shops)", "prospèrent": "thrive", "retrouvent": "regain", "pour autant": "for all that, therefore", "rudes": "harsh", "insuffisants": "inadequate", "reviendrait à": "would amount to", "pénaliser": "to penalize", "aisées": "well-off", "massivement": "massively, heavily", "collectif": "public (transport collectif = public transit)" },
    paras: [
      [["De plus en plus de villes européennes ferment leur centre aux voitures.", "More and more European cities are closing their centres to cars."], ["Les résultats sont souvent spectaculaires : la pollution diminue, les commerces de proximité prospèrent et les rues retrouvent une vie de quartier.", "The results are often spectacular: pollution falls, local shops thrive and the streets regain a neighbourhood life."]],
      [["Faut-il pour autant appliquer ce modèle à nos villes canadiennes ?", "Should we therefore apply this model to our Canadian cities?"], ["Rien n'est moins sûr.", "Nothing could be less certain."], ["Nos distances sont plus grandes, nos hivers plus rudes et nos transports en commun, dans bien des cas, insuffisants.", "Our distances are greater, our winters harsher and our public transit, in many cases, inadequate."], ["Bannir la voiture sans offrir d'alternative crédible reviendrait à pénaliser ceux qui habitent loin, souvent les familles les moins aisées.", "Banning cars without offering a credible alternative would amount to penalizing those who live far away, often the least well-off families."]],
      [["La priorité devrait donc être d'investir massivement dans le transport collectif ; la réduction de la place de la voiture suivra naturellement.", "The priority should therefore be to invest heavily in public transit; cars will then take up less room naturally."]],
    ],
    quiz: [
      { c: "Quelle est la position de l'auteur ?", o: ["Il faut d'abord améliorer les transports en commun.", "Il faut interdire les voitures tout de suite.", "Les voitures ne posent aucun problème."] },
      { c: "« Rien n'est moins sûr » signifie…", o: ["C'est très incertain.", "C'est certain.", "C'est sans importance."] },
      { c: "Selon l'auteur, une interdiction immédiate pénaliserait…", o: ["les familles modestes qui habitent loin", "les commerçants du centre", "les touristes"] },
      { c: "Des hivers « rudes » sont des hivers…", o: ["durs", "courts", "doux"] },
    ],
  },
  {
    id: "reclamation", level: "C1", kind: "Lettre formelle", title: "Réclamation à une compagnie aérienne", en: "A formal complaint letter", after: "participes",
    gloss: { "réclamation": "complaint, claim", "aussitôt": "immediately", "déclaration de perte": "lost-luggage report", "comptoir": "counter", "endommagée": "damaged", "entre-temps": "in the meantime", "première nécessité": "basic necessities", "factures": "receipts, invoices", "ci-jointes": "attached", "reconnaissant": "grateful", "rembourser": "to reimburse", "frais": "costs, expenses", "abîmée": "damaged", "agréer": "to accept (formal closing)" },
    paras: [
      [["Madame, Monsieur,", "Dear Sir or Madam,"]],
      [["Le 12 mars dernier, j'ai voyagé sur votre vol AC 842 entre Toronto et Paris.", "On March 12, I travelled on your flight AC 842 from Toronto to Paris."], ["N'ayant pas retrouvé ma valise à l'arrivée, j'ai aussitôt rempli une déclaration de perte au comptoir de l'aéroport.", "As my suitcase did not arrive, I immediately filled out a lost-luggage report at the airport counter."], ["Ma valise ne m'a été rendue que cinq jours plus tard, endommagée.", "My suitcase was only returned to me five days later, damaged."]],
      [["Entre-temps, j'ai dû acheter des vêtements et des produits de première nécessité, dont vous trouverez les factures ci-jointes.", "In the meantime, I had to buy clothes and basic necessities; you will find the receipts attached."], ["Je vous serais reconnaissant de bien vouloir me rembourser ces frais, ainsi que la valise abîmée.", "I would be grateful if you would kindly reimburse these costs, as well as the damaged suitcase."]],
      [["Dans l'attente de votre réponse, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.", "I look forward to your reply. Yours faithfully,"]],
    ],
    quiz: [
      { c: "Quel est le but de la lettre ?", o: ["obtenir un remboursement", "réserver un vol", "se plaindre du repas à bord"] },
      { c: "« Ma valise ne m'a été rendue que cinq jours plus tard » signifie…", o: ["On m'a rendu ma valise seulement après cinq jours.", "On ne m'a jamais rendu ma valise.", "On m'a rendu ma valise en moins de cinq jours."], why: "ne… que = only. It isn't a negative." },
      { c: "Que joint l'auteur à sa lettre ?", o: ["les factures de ses achats", "sa valise", "son billet d'avion"] },
      { c: "Quel est le registre de cette lettre ?", o: ["formel", "familier", "standard, entre amis"] },
    ],
  },
];

export const READING_LEVELS = {
  A1: "First texts: names, numbers, everyday places",
  A2: "Messages, announcements and short stories",
  B1: "Forums, blogs and local news",
  B2: "Articles, interviews and opinions",
  C1: "Columns, editorials, fiction and formal letters",
};
