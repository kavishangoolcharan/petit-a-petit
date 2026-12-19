// Practice prompts in the style of the TCF Canada speaking and writing tasks.
// Timings and word ranges follow "The Complete French Guide: A1 to C1 for TCF Canada"
// (p. 83 and p. 94); check the official format before your test.

export const TCF_TASKS = {
  oral1: { mode: 'oral', n: 1, fr: "Entretien dirigé", en: "The examiner asks about you", prep: 0, time: 120 },
  oral2: { mode: 'oral', n: 2, fr: "Exercice en interaction", en: "Role-play: you ask the questions", prep: 120, time: 330 },
  oral3: { mode: 'oral', n: 3, fr: "Expression d'un point de vue", en: "Give and defend your opinion", prep: 0, time: 270 },
  ecrit1: { mode: 'ecrit', n: 1, fr: "Message", en: "A short message: invite, inform or ask", words: [60, 120], time: 720 },
  ecrit2: { mode: 'ecrit', n: 2, fr: "Récit d'expérience", en: "An article or blog post about an experience", words: [120, 150], time: 1200 },
  ecrit3: { mode: 'ecrit', n: 3, fr: "Texte argumentatif", en: "Compare two opinions, then give yours", words: [120, 180], time: 1800 },
};

// Phrases worth using in each task (from the lessons on connectors, opinion and the TCF).
export const TCF_PHRASES = {
  oral1: ["Je m'appelle… et je viens de…", "J'habite à… depuis…", "Avant, je… ; maintenant, je…", "Ce qui me plaît dans mon travail, c'est…", "Pendant mon temps libre, j'aime…", "Dans cinq ans, j'aimerais…"],
  oral2: ["Excusez-moi, j'aurais quelques questions.", "Pourriez-vous me dire… ?", "Est-ce qu'il faut… ?", "Combien est-ce que ça coûte ?", "Quels sont les horaires ?", "Et si jamais… ?", "Merci beaucoup pour ces informations."],
  oral3: ["C'est une question intéressante.", "D'un côté… ; de l'autre…", "Personnellement, je suis plutôt pour / contre, parce que…", "Prenons l'exemple de…", "Certes…, mais…", "Pour conclure, je dirais que…"],
  ecrit1: ["Salut… ! J'espère que tu vas bien.", "Je t'écris pour…", "Est-ce que tu serais libre… ?", "N'oublie pas d'apporter…", "Réponds-moi avant… !", "Madame, Monsieur, je me permets de vous écrire au sujet de…"],
  ecrit2: ["L'été dernier, j'ai eu l'occasion de…", "Au début, j'étais un peu…", "Ce qui m'a le plus marqué, c'est…", "Je ne m'attendais pas à…", "Finalement, je garde un excellent souvenir de…", "Je le recommande à tous ceux qui…"],
  ecrit3: ["Aujourd'hui, de plus en plus de gens…", "Selon le premier document, …", "Le second document estime au contraire que…", "Pour ma part, je considère que…", "En effet, … Par exemple, …", "En conclusion, bien que…, je reste convaincu que…"],
};

export const TCF_PROMPTS = [
  // Speaking task 1: questions the examiner might ask
  { task: 'oral1', fr: "Présentez-vous : votre nom, d'où vous venez, votre famille.", en: "Introduce yourself: your name, where you're from, your family." },
  { task: 'oral1', fr: "Parlez-moi de votre travail ou de vos études. Qu'est-ce qui vous plaît ?", en: "Tell me about your work or studies. What do you like about it?" },
  { task: 'oral1', fr: "Décrivez la ville ou le quartier où vous habitez.", en: "Describe the city or neighbourhood where you live." },
  { task: 'oral1', fr: "Que faites-vous pendant votre temps libre ?", en: "What do you do in your free time?" },
  { task: 'oral1', fr: "Pourquoi voulez-vous vivre au Canada ? Quels sont vos projets ?", en: "Why do you want to live in Canada? What are your plans?" },
  { task: 'oral1', fr: "Racontez une journée typique de votre semaine.", en: "Describe a typical day in your week." },
  { task: 'oral1', fr: "Parlez d'une personne qui compte beaucoup pour vous.", en: "Talk about a person who matters a lot to you." },
  // Speaking task 2: you ask the examiner
  { task: 'oral2', fr: "Vous voulez vous inscrire à un cours de natation pour adultes. Posez des questions à l'employé du centre sportif : horaires, prix, niveau, matériel…", en: "You want to sign up for an adult swimming class. Ask the sports centre employee about schedule, price, level, equipment…" },
  { task: 'oral2', fr: "Vous cherchez un appartement. Vous téléphonez au propriétaire pour avoir des informations : loyer, quartier, chauffage, animaux…", en: "You're looking for an apartment. You call the landlord for information: rent, neighbourhood, heating, pets…" },
  { task: 'oral2', fr: "Vous voulez faire du bénévolat dans une banque alimentaire. Posez des questions à la responsable.", en: "You want to volunteer at a food bank. Ask the coordinator questions." },
  { task: 'oral2', fr: "Vous organisez une fête d'anniversaire dans un restaurant. Posez des questions au gérant : salle, menu, prix, réservation…", en: "You're organizing a birthday party at a restaurant. Ask the manager about the room, menu, price, booking…" },
  { task: 'oral2', fr: "Un ami vous propose de partir en camping avec lui. Posez-lui des questions sur le voyage.", en: "A friend suggests going camping together. Ask him questions about the trip." },
  { task: 'oral2', fr: "Vous voulez acheter un vélo d'occasion vu sur Internet. Posez des questions au vendeur.", en: "You want to buy a used bike you saw online. Ask the seller questions." },
  { task: 'oral2', fr: "Vous voulez suivre un cours de français du soir. Posez des questions à la secrétaire de l'école.", en: "You want to take an evening French class. Ask the school's secretary questions." },
  // Speaking task 3: your opinion
  { task: 'oral3', fr: "Selon vous, les enfants devraient-ils avoir un téléphone avant douze ans ?", en: "Should children have a phone before age twelve?" },
  { task: 'oral3', fr: "Le télétravail est-il une bonne chose pour la société ?", en: "Is remote work good for society?" },
  { task: 'oral3', fr: "Faut-il rendre les transports en commun gratuits ?", en: "Should public transit be free?" },
  { task: 'oral3', fr: "Vaut-il mieux vivre en ville ou à la campagne ?", en: "Is it better to live in the city or the countryside?" },
  { task: 'oral3', fr: "Les réseaux sociaux rapprochent-ils ou éloignent-ils les gens ?", en: "Do social networks bring people together or drive them apart?" },
  { task: 'oral3', fr: "Faut-il apprendre une deuxième langue dès l'école primaire ?", en: "Should children learn a second language from primary school?" },
  { task: 'oral3', fr: "Le tourisme est-il une chance ou un problème pour une région ?", en: "Is tourism an opportunity or a problem for a region?" },
  { task: 'oral3', fr: "Devrait-on interdire la publicité destinée aux enfants ?", en: "Should advertising aimed at children be banned?" },
  // Writing task 1: a short message
  { task: 'ecrit1', fr: "Écrivez un message à un ami pour l'inviter à un pique-nique samedi. Donnez l'heure et le lieu, et dites ce qu'il faut apporter.", en: "Write to a friend inviting them to a picnic on Saturday. Give the time and place, and say what to bring." },
  { task: 'ecrit1', fr: "Vous ne pouvez pas aller au travail demain. Écrivez un courriel à votre responsable pour expliquer pourquoi et proposer une solution.", en: "You can't go to work tomorrow. Email your manager to explain why and suggest a solution." },
  { task: 'ecrit1', fr: "Votre voisin fait beaucoup de bruit le soir. Écrivez-lui un message poli pour lui en parler.", en: "Your neighbour is very noisy in the evenings. Write them a polite note about it." },
  { task: 'ecrit1', fr: "Écrivez à la bibliothèque de votre quartier pour demander des informations sur ses ateliers de conversation en français.", en: "Write to your local library asking about its French conversation workshops." },
  { task: 'ecrit1', fr: "Vous avez trouvé un chat dans votre rue. Écrivez une annonce pour retrouver son propriétaire.", en: "You found a cat in your street. Write a notice to find its owner." },
  // Writing task 2: recount an experience
  { task: 'ecrit2', fr: "Racontez votre premier jour dans un nouveau pays ou une nouvelle ville. Qu'avez-vous ressenti ?", en: "Tell about your first day in a new country or city. How did you feel?" },
  { task: 'ecrit2', fr: "Vous avez participé à un festival. Écrivez un article de blog pour raconter votre expérience et donner vos impressions.", en: "You went to a festival. Write a blog post about your experience and impressions." },
  { task: 'ecrit2', fr: "Racontez un voyage qui vous a marqué, pour le journal de votre école de langue.", en: "Tell about a trip that left a mark on you, for your language school's newsletter." },
  { task: 'ecrit2', fr: "Racontez une rencontre qui a changé votre vie.", en: "Tell about a meeting that changed your life." },
  { task: 'ecrit2', fr: "Vous avez essayé une nouvelle activité sportive. Racontez comment ça s'est passé.", en: "You tried a new sport. Tell how it went." },
  // Writing task 3: two documents, then your opinion
  { task: 'ecrit3', fr: "Document 1 : « Les voitures électriques sont l'avenir : elles ne polluent pas en ville. » Document 2 : « Les voitures électriques coûtent trop cher et leurs batteries posent problème. » Présentez les deux points de vue, puis donnez votre opinion.", en: "Doc 1: electric cars are the future, no city pollution. Doc 2: they cost too much and batteries are a problem. Present both views, then give yours." },
  { task: 'ecrit3', fr: "Document 1 : « Les devoirs à la maison aident les élèves à progresser. » Document 2 : « Les devoirs créent du stress et des inégalités entre les familles. » Présentez les deux points de vue, puis donnez votre opinion.", en: "Doc 1: homework helps students progress. Doc 2: homework creates stress and inequality between families. Present both, then give yours." },
  { task: 'ecrit3', fr: "Document 1 : « La semaine de quatre jours rend les employés plus heureux et plus efficaces. » Document 2 : « La semaine de quatre jours est impossible dans beaucoup de métiers. » Présentez les deux points de vue, puis donnez votre opinion.", en: "Doc 1: a four-day week makes employees happier and more efficient. Doc 2: it's impossible in many jobs. Present both, then give yours." },
  { task: 'ecrit3', fr: "Document 1 : « Les jeux vidéo développent la réflexion et la créativité. » Document 2 : « Les jeux vidéo isolent les jeunes et nuisent à leurs études. » Présentez les deux points de vue, puis donnez votre opinion.", en: "Doc 1: video games develop thinking and creativity. Doc 2: they isolate young people and hurt their studies. Present both, then give yours." },
  { task: 'ecrit3', fr: "Document 1 : « Vivre à l'étranger est la meilleure façon d'apprendre une langue. » Document 2 : « Avec Internet, on peut apprendre une langue sans quitter son pays. » Présentez les deux points de vue, puis donnez votre opinion.", en: "Doc 1: living abroad is the best way to learn a language. Doc 2: with the Internet, you can learn without leaving home. Present both, then give yours." },
];
