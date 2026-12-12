// Shortcuts for English speakers: patterns that turn English words you already
// know into French, gender clues from noun endings, and pronunciation tips.

export const PATTERNS = [
  { en: '-tion', fr: '-tion', note: 'Almost identical, and always feminine (la).', pairs: [['nation', 'nation'], ['information', 'information'], ['situation', 'situation'], ['solution', 'solution'], ['attention', 'attention'], ['conversation', 'conversation'], ['motivation', 'motivation'], ['réservation', 'réservation']] },
  { en: '-ty', fr: '-té', note: 'Feminine. Thousands of words.', pairs: [['university', 'université'], ['city', 'cité'], ['liberty', 'liberté'], ['quality', 'qualité'], ['reality', 'réalité'], ['society', 'société'], ['curiosity', 'curiosité'], ['activity', 'activité']] },
  { en: '-ly', fr: '-ment', note: 'Turns adjectives into adverbs: add -ment to the feminine form.', pairs: [['rapidly', 'rapidement'], ['exactly', 'exactement'], ['finally', 'finalement'], ['normally', 'normalement'], ['generally', 'généralement'], ['simply', 'simplement'], ['probably', 'probablement'], ['absolutely', 'absolument']] },
  { en: '-ous', fr: '-eux / -euse', note: 'Masculine -eux, feminine -euse.', pairs: [['famous', 'fameux'], ['delicious', 'délicieux'], ['dangerous', 'dangereux'], ['nervous', 'nerveux'], ['curious', 'curieux'], ['serious', 'sérieux'], ['generous', 'généreux'], ['ambitious', 'ambitieux']] },
  { en: '-ic / -ical', fr: '-ique', note: 'Same form for masculine and feminine.', pairs: [['logical', 'logique'], ['music', 'musique'], ['magic', 'magique'], ['electric', 'électrique'], ['fantastic', 'fantastique'], ['political', 'politique'], ['typical', 'typique'], ['practical', 'pratique']] },
  { en: '-ist / -ism', fr: '-iste / -isme', note: '-iste works for a man or a woman; -isme is masculine.', pairs: [['artist', 'artiste'], ['tourist', 'touriste'], ['journalist', 'journaliste'], ['dentist', 'dentiste'], ['tourism', 'tourisme'], ['optimism', 'optimisme']] },
  { en: '-ary', fr: '-aire', note: 'Watch out: anniversaire means birthday.', pairs: [['dictionary', 'dictionnaire'], ['necessary', 'nécessaire'], ['salary', 'salaire'], ['ordinary', 'ordinaire'], ['vocabulary', 'vocabulaire'], ['secretary', 'secrétaire']] },
  { en: '-or / -er (a person or thing)', fr: '-eur', note: 'Usually masculine. The feminine is often -rice or -euse.', pairs: [['actor', 'acteur'], ['director', 'directeur'], ['professor', 'professeur'], ['colour', 'couleur'], ['error', 'erreur'], ['motor', 'moteur'], ['visitor', 'visiteur']] },
  { en: '-ive', fr: '-if / -ive', note: 'Masculine -if, feminine -ive.', pairs: [['active', 'actif'], ['positive', 'positif'], ['creative', 'créatif'], ['negative', 'négatif'], ['attentive', 'attentif'], ['competitive', 'compétitif']] },
  { en: '-ize', fr: '-iser', note: 'These become regular -er verbs.', pairs: [['organize', 'organiser'], ['realize', 'réaliser'], ['visualize', 'visualiser'], ['utilize', 'utiliser'], ['finalize', 'finaliser']] },
  { en: '-ate (verb)', fr: '-er', note: 'Drop -ate, add -er.', pairs: [['create', 'créer'], ['celebrate', 'célébrer'], ['hesitate', 'hésiter'], ['participate', 'participer'], ['separate', 'séparer'], ['imitate', 'imiter']] },
  { en: '-ence / -ance', fr: '-ence / -ance', note: 'Same spelling, French pronunciation, mostly feminine.', pairs: [['difference', 'différence'], ['patience', 'patience'], ['importance', 'importance'], ['experience', 'expérience'], ['chance', 'chance'], ['confidence', 'confiance']] },
  { en: 'Hidden S', fr: 'ê, î, ô, â, û', note: 'A circumflex often marks an old S that English kept. Put the S back and you often get the English word.', pairs: [['forest', 'forêt'], ['hospital', 'hôpital'], ['feast', 'fête'], ['isle (island)', 'île'], ['cost', 'coûter'], ['beast', 'bête'], ['castle', 'château'], ['interest', 'intérêt'], ['honest', 'honnête']] },
  { en: 'S- at the start', fr: 'é-', note: 'An é- at the start of a word often hides an S.', pairs: [['school', 'école'], ['student', 'étudiant'], ['strange', 'étrange'], ['state', 'état'], ['spice', 'épice'], ['sponge', 'éponge'], ['screen', 'écran']] },
];

// Longest ending is checked first. "Usually" rules, with notable exceptions listed.
export const GENDER_RULES = [
  { end: 'tion', g: 'f', ex: 'la nation, la question', except: '' },
  { end: 'sion', g: 'f', ex: 'la télévision', except: '' },
  { end: 'aison', g: 'f', ex: 'la maison, la raison', except: '' },
  { end: 'té', g: 'f', ex: 'la société, la santé', except: "l'été, le côté, le thé, le café" },
  { end: 'ette', g: 'f', ex: 'la baguette', except: 'le squelette' },
  { end: 'ure', g: 'f', ex: 'la voiture, la culture', except: 'le mercure' },
  { end: 'ance', g: 'f', ex: 'la chance', except: '' },
  { end: 'ence', g: 'f', ex: 'la différence', except: 'le silence' },
  { end: 'ée', g: 'f', ex: "l'idée, l'année", except: 'le musée, le lycée' },
  { end: 'ie', g: 'f', ex: 'la vie, la pharmacie', except: 'le génie, le parapluie' },
  { end: 'ude', g: 'f', ex: "l'habitude", except: '' },
  { end: 'ade', g: 'f', ex: 'la salade', except: 'le stade' },
  { end: 'esse', g: 'f', ex: 'la jeunesse, la vitesse', except: '' },
  { end: 'ise', g: 'f', ex: 'la chemise', except: '' },
  { end: 'elle', g: 'f', ex: 'la vaisselle', except: '' },
  { end: 'enne', g: 'f', ex: 'la parisienne', except: '' },
  { end: 'onne', g: 'f', ex: 'la personne', except: '' },
  { end: 'ière', g: 'f', ex: 'la bière, la lumière', except: '' },
  { end: 'ment', g: 'm', ex: "l'appartement, le moment", except: '' },
  { end: 'age', g: 'm', ex: 'le voyage, le fromage', except: "la page, la plage, l'image, la cage" },
  { end: 'isme', g: 'm', ex: 'le tourisme', except: '' },
  { end: 'eau', g: 'm', ex: 'le bureau, le cadeau', except: "l'eau, la peau" },
  { end: 'oir', g: 'm', ex: 'le soir, le devoir', except: '' },
  { end: 'ier', g: 'm', ex: 'le papier', except: '' },
  { end: 'er', g: 'm', ex: 'le dîner, le cahier', except: 'la mer, la cuiller' },
  { end: 'et', g: 'm', ex: 'le billet, le projet', except: '' },
  { end: 'al', g: 'm', ex: "l'hôpital, le journal", except: '' },
  { end: 'ail', g: 'm', ex: 'le travail', except: '' },
  { end: 'eil', g: 'm', ex: 'le soleil', except: '' },
  { end: 'on', g: 'm', ex: 'le nom, le poisson', except: 'la maison, la chanson, la leçon, la façon, la boisson (and every -tion / -sion)' },
  { end: 'in', g: 'm', ex: 'le matin, le vin, le pain', except: 'la main, la fin' },
  { end: 'at', g: 'm', ex: 'le chat, le résultat', except: '' },
  { end: 'ème', g: 'm', ex: 'le problème, le système', except: 'la crème' },
  { end: 'ège', g: 'm', ex: 'le collège', except: '' },
  { end: 'o', g: 'm', ex: 'le vélo, le métro', except: 'la photo, la radio, la moto' },
  { end: 'ou', g: 'm', ex: 'le genou', except: '' },
];

export function genderHint(word, g) {
  const w = word.toLowerCase();
  const rule = GENDER_RULES.find((r) => w.endsWith(r.end));
  if (!rule) return null;
  const follows = rule.g === g;
  return { ...rule, follows };
}

export const TIPS = [
  {
    title: 'Masculine or feminine? Look at the ending',
    body: [
      'Gender is mostly predictable from the last letters of a noun. These endings are a reliable guide:',
      'Feminine: -tion, -sion, -té, -ette, -ure, -ance, -ence, -ée, -ie, -esse, -ise, -ude, -ade.',
      'Masculine: -ment, -age, -eau, -isme, -oir, -er, -et, -al, -ail, -eil, -in, -on, -at, -ème, -o.',
      'Learn each noun with its article ("la maison", never just "maison"). That is how this app shows them, and why words are coloured: blue for masculine, pink for feminine.',
    ],
  },
  {
    title: 'Most final consonants are silent',
    body: [
      'Drop the last consonant: petit sounds like "puh-tee", trois like "trwa", vous like "voo".',
      'Exception: C, R, F and L are usually pronounced. Remember the English word CaReFuL: parc, bonjour, neuf, avril.',
      'But the R in -er verbs and in -er/-ier nouns is silent: parler, premier, papier.',
      'The -ent at the end of a verb is silent: "ils parlent" sounds exactly like "il parle".',
      'H is always silent: hôpital sounds like "opital".',
    ],
  },
  {
    title: 'Linking words: liaison',
    body: [
      'A normally silent final consonant is pronounced when the next word starts with a vowel: les amis → "lay-zamee", vous avez → "voo-zavay".',
      'S and X link as a Z sound. D links as a T: un grand homme → "grand-tom".',
      'This is why spoken French sounds like one long word. Shadowing scenes, saying them aloud along with the audio, trains your ear for it.',
    ],
  },
  {
    title: 'Sounds that trip up English speakers',
    body: [
      'u (tu, rue): say "ee" with your lips rounded as if for "oo". It is not the same as ou (tout, roue).',
      'Nasal vowels: an/en (temps), on (bon), in/ain (vin, pain). Let the air go through your nose and do not say the N.',
      'oi = "wa" (moi, trois). eau / au = "o" (beau). gn = "ny" (montagne). ch = "sh" (chat). qu = "k" (qui).',
      'The French R comes from the back of the throat, like a soft gargle.',
    ],
  },
  {
    title: 'False friends: words that lie',
    body: [
      'actuellement = currently, not actually (actually = en fait)',
      'librairie = bookstore, not library (library = bibliothèque)',
      'attendre = to wait, not to attend (to attend = assister à)',
      'blesser = to injure, not to bless',
      'sensible = sensitive, not sensible (sensible = raisonnable)',
      'éventuellement = possibly, not eventually (eventually = finalement)',
      'location = rental; monnaie = change (coins); raisin = grape; car = because',
      'passer un examen = to take an exam, not to pass it (to pass = réussir)',
      'collège = middle or high school in France; in Québec, a cégep is the step between high school and university',
    ],
  },
  {
    title: 'Canadian French in 2 minutes',
    body: [
      'Meals: in Québec, le déjeuner is breakfast, le dîner is lunch and le souper is dinner. In France: le petit-déjeuner, le déjeuner, le dîner.',
      'fin de semaine = weekend · magasiner = to shop · dépanneur (dep) = corner store · tuque = winter hat · char = car (informal)',
      'chum = boyfriend or friend · blonde = girlfriend (any hair colour) · bienvenue = you\'re welcome',
      'It\'s cold: "il fait frette !" · Don\'t give up: "lâche pas !" · Cool, all good: "c\'est tiguidou !"',
      'Pronunciation: before i and u, Québécois t and d become "ts" and "dz": tu → "tsu", dur → "dzur".',
      'You can switch the app\'s voice between Canada and France in Settings.',
    ],
  },
  {
    title: 'How this app schedules your reviews',
    body: [
      'Reviews use FSRS, the spaced repetition algorithm that Anki now offers. It predicts when you are about to forget a word and shows it just before that.',
      'Be honest when you rate a card. "Again" is not a failure: it tells the algorithm to show the word sooner. Faking "Good" just means you forget it later.',
      'Words come in order of frequency. The ~1,000 most common words make up about 85–90% of everyday spoken French, so the first months pay off the most.',
      'Spaced review alone is not enough: research on French immersion shows input (listening, reading) and output (speaking, writing) both matter. Mix in a scene and one practice drill each day.',
    ],
  },
];

// Expression of the day, rotated by date.
export const EXPRESSIONS = [
  ["Petit à petit, l'oiseau fait son nid.", 'Little by little, the bird builds its nest.', 'Slow and steady wins.'],
  ['Quand on veut, on peut.', 'When you want to, you can.', "Where there's a will, there's a way."],
  ["C'est en forgeant qu'on devient forgeron.", "It's by forging that you become a blacksmith.", 'Practice makes perfect.'],
  ['Mieux vaut tard que jamais.', 'Better late than never.', ''],
  ['Avoir le cafard.', 'To have the cockroach.', 'To feel down.'],
  ['Poser un lapin à quelqu\'un.', 'To put a rabbit down on someone.', 'To stand someone up.'],
  ['Coûter les yeux de la tête.', 'To cost the eyes from your head.', 'To cost an arm and a leg.'],
  ['Il pleut des cordes.', "It's raining ropes.", "It's pouring."],
  ['Avoir la flemme.', 'To have the laziness.', "To not feel like doing anything."],
  ['Tomber dans les pommes.', 'To fall in the apples.', 'To faint.'],
  ["Ce n'est pas la mer à boire.", "It's not like drinking the sea.", "It's not that hard."],
  ['Avoir un chat dans la gorge.', 'To have a cat in your throat.', 'To have a frog in your throat.'],
  ['Avoir le cœur sur la main.', 'To have your heart on your hand.', 'To be very generous.'],
  ['Lâche pas !', "Don't let go!", "Keep it up! (Québec)"],
  ['Il fait frette !', "It's freezing!", 'Québécois for very cold.'],
  ["C'est tiguidou !", "It's all good!", 'Québécois slang.'],
  ['Les doigts dans le nez.', 'Fingers in the nose.', 'Easily, with no effort.'],
  ['Chaque chose en son temps.', 'Each thing in its time.', 'One thing at a time.'],
  ['Être dans la lune.', 'To be in the moon.', 'To be daydreaming.'],
  ['Mettre son grain de sel.', 'To put in your grain of salt.', 'To add your two cents.'],
  ['Il ne faut pas vendre la peau de l\'ours avant de l\'avoir tué.', "Don't sell the bear's skin before you've killed it.", "Don't count your chickens before they hatch."],
];

// Real videos: free YouTube channels for French learners, by level.
// Links open a YouTube search so they keep working even if channels rename videos.
export const CHANNELS = [
  { name: 'Alice Ayel', level: 'A1–A2', what: 'Slow, simple stories told with drawings. Pure comprehensible input for beginners.', q: 'Alice Ayel French' },
  { name: 'French Mornings with Elisabeth', level: 'A2–B1', what: 'Everyday French explained clearly, with lots of real-life vocabulary.', q: 'French Mornings with Elisabeth' },
  { name: 'Français avec Pierre', level: 'A2–B2', what: 'Grammar and vocabulary lessons taught entirely in French at a learner pace.', q: 'Français avec Pierre' },
  { name: 'Easy French', level: 'A2–B2', what: 'Street interviews with real people, with French and English subtitles.', q: 'Easy French street interviews' },
  { name: 'innerFrench', level: 'B1–B2', what: 'Interesting topics in clear, natural French for intermediate learners.', q: 'innerFrench' },
  { name: 'TV5MONDE Apprendre le français', level: 'A1–B2', what: 'Short news and culture clips made for learners.', q: 'TV5MONDE apprendre le français' },
  { name: 'TFO', level: 'A2–B1', what: "Ontario's French-language public broadcaster: kids' and education shows.", q: 'TFO français' },
  { name: 'Rad (Radio-Canada)', level: 'B2+', what: 'Short journalism videos in Canadian French.', q: 'Rad Radio-Canada' },
  { name: 'HugoDécrypte', level: 'B2+', what: 'Daily news explained for young people in France. Fast, natural speech.', q: 'HugoDécrypte' },
];
