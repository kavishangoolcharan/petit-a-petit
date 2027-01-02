// Which language you're learning. Each language has its own course, cards and progress.
// This file has no imports, so every other module can rely on it.
//   glyph: the letter shown on its tile      accents: [voice code, label, note]
//   rom: 'given' (written in the pack), 'ru' or 'ko' (worked out by rules), or none
//   gender: articles used for nouns          letters: extra keys under text boxes
export const LANGS = [
  { code: 'fr', name: 'French', native: 'Français', glyph: 'à', hello: 'bonjour', level: 'A1 to C1', accents: [['fr-CA', 'Canada', 'Québécois speakers'], ['fr-FR', 'France', 'Parisian speakers']],
    letters: 'éèêàâçùûîïôëœ', gender: { m: ['un', 'masculine'], f: ['une', 'feminine'] } },
  { code: 'es', name: 'Spanish', native: 'Español', glyph: 'ñ', hello: 'hola', accents: [['es-MX', 'Latin America', 'Mexican voice'], ['es-ES', 'Spain', 'Castilian voice']],
    letters: 'áéíóúñü¿¡', gender: { m: ['el', 'masculine'], f: ['la', 'feminine'] }, test: '¡Hola! ¿Cómo estás?' },
  { code: 'pt', name: 'Portuguese', native: 'Português', glyph: 'ã', hello: 'olá', accents: [['pt-BR', 'Brazil', 'Brazilian voice']],
    letters: 'ãõáéíóúâêôàç', gender: { m: ['o', 'masculine'], f: ['a', 'feminine'] }, test: 'Olá! Tudo bem?' },
  { code: 'it', name: 'Italian', native: 'Italiano', glyph: 'ù', hello: 'ciao', accents: [['it-IT', 'Italy', 'Standard Italian']],
    letters: 'àèéìòù', gender: { m: ['un', 'masculine'], f: ['una', 'feminine'] }, test: 'Ciao! Come stai?' },
  { code: 'de', name: 'German', native: 'Deutsch', glyph: 'ß', hello: 'hallo', accents: [['de-DE', 'Germany', 'Standard German']],
    letters: 'äöüß', gender: { m: ['der', 'masculine'], f: ['die', 'feminine'], n: ['das', 'neuter'] }, test: 'Hallo! Wie geht es dir?' },
  { code: 'nl', name: 'Dutch', native: 'Nederlands', glyph: 'ij', hello: 'hallo', accents: [['nl-NL', 'Netherlands', 'Standard Dutch'], ['nl-BE', 'Belgium', 'Flemish voice']],
    letters: 'éëïóöü', gender: { c: ['de', 'common'], n: ['het', 'neuter'] }, test: 'Hallo! Hoe gaat het?' },
  { code: 'no', name: 'Norwegian', native: 'Norsk', glyph: 'ø', hello: 'hei', level: 'A1 to C1', html: 'nb', voice: /^(nb|no)([-_]|$)/i, accents: [['nb-NO', 'Norway', 'Bokmål, the main written standard']],
    letters: 'æøåé', gender: { m: ['en', 'masculine'], f: ['ei', 'feminine'], n: ['et', 'neuter'] }, test: 'Hei! Hvordan går det?' },
  { code: 'sv', name: 'Swedish', native: 'Svenska', glyph: 'å', hello: 'hej', accents: [['sv-SE', 'Sweden', 'Standard Swedish']],
    letters: 'åäöé', gender: { c: ['en', 'common'], n: ['ett', 'neuter'] }, test: 'Hej! Hur mår du?' },
  { code: 'da', name: 'Danish', native: 'Dansk', glyph: 'æ', hello: 'hej', accents: [['da-DK', 'Denmark', 'Standard Danish']],
    letters: 'æøåé', gender: { c: ['en', 'common'], n: ['et', 'neuter'] }, test: 'Hej! Hvordan går det?' },
  { code: 'ru', name: 'Russian', native: 'Русский', glyph: 'Я', hello: 'привет', accents: [['ru-RU', 'Russia', 'Standard Russian']], script: 'cyrl', rom: 'ru', noArticle: true, gender: { m: ['он', 'masculine'], f: ['она', 'feminine'], n: ['оно', 'neuter'] }, test: 'Привет! Как дела?' },
  { code: 'zh', name: 'Mandarin Chinese', native: '中文', glyph: '你', hello: '你好', accents: [['zh-CN', 'Mainland China', 'Standard Mandarin'], ['zh-TW', 'Taiwan', 'Taiwanese Mandarin voice']],
    script: 'han', rom: 'given', spaceless: true, html: 'zh-Hans', ms: 280, notVoice: /HK|MO|yue/i, test: '你好！你好吗？' },
  { code: 'ja', name: 'Japanese', native: '日本語', glyph: 'あ', hello: 'こんにちは', accents: [['ja-JP', 'Japan', 'Standard Japanese']], script: 'jpan', rom: 'given', spaceless: true, ms: 230, test: 'こんにちは！お元気ですか。' },
  { code: 'ko', name: 'Korean', native: '한국어', glyph: '한', hello: '안녕하세요', accents: [['ko-KR', 'South Korea', 'Standard Korean']], script: 'kore', rom: 'ko', ms: 260, test: '안녕하세요! 잘 지내세요?' },
  { code: 'ar', name: 'Arabic', native: 'العربية', glyph: 'ع', hello: 'مرحبا', accents: [['ar-SA', 'Modern Standard', 'Understood across the Arab world']], script: 'arab', rom: 'given', noArticle: true, gender: { m: ['هذا', 'masculine'], f: ['هذه', 'feminine'] }, dir: 'rtl', ms: 160, test: 'مرحبا! كيف حالك؟' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', glyph: 'अ', hello: 'नमस्ते', accents: [['hi-IN', 'India', 'Standard Hindi']], script: 'deva', rom: 'given', noArticle: true, gender: { m: ['मेरा', 'masculine'], f: ['मेरी', 'feminine'] }, ms: 160, test: 'नमस्ते! आप कैसे हैं?' },
];

const CHOICE = 'petit-a-petit.lang';
const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
export const storageKey = (code) => (code === 'fr' ? 'petit-a-petit.v1' : `petit-a-petit.v1.${code}`);

// Anyone who started before the app had other languages is learning French. Saved data alone isn't
// enough: the Android update check saves something even before a language is picked.
const startedFrench = () => { try { return !!JSON.parse(read(storageKey('fr')))?.onboarded; } catch { return false; } };
const chosen = read(CHOICE) || (startedFrench() ? 'fr' : null);
export const hasChosen = !!chosen;
export const LANG = LANGS.find((l) => l.code === chosen) || LANGS[0];
export const isFr = LANG.code === 'fr';
export const NAME = LANG.name;
export const HTML_LANG = LANG.html || LANG.code;

/** Switches language. The caller reloads the page so every screen picks up the new pack. */
export function setLang(code) { try { localStorage.setItem(CHOICE, code); } catch { /* private mode */ } }

/** Interface wording: the French course keeps its French labels, other languages use English ones. */
export const T = (fr, en) => (isFr ? fr : en);
