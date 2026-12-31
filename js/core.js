// ==================== DATA: 33 GEORGIAN LETTERS (FIXED & VERIFIED) ====================
const LETTERS = [
  { idx: 1,  ch: 'ა', name: 'ани',   ru: 'а',         ipa: 'ɑ',   cat: 'vowel',  tip: 'Обычное открытое «а»', exKa: 'ანანასი', exRu: 'ананас' },
  { idx: 2,  ch: 'ბ', name: 'бани',  ru: 'б',         ipa: 'b',   cat: 'easy',   tip: 'Обычное «б»', exKa: 'ბანანი', exRu: 'банан' },
  { idx: 3,  ch: 'გ', name: 'гани',  ru: 'г',         ipa: 'g',   cat: 'easy',   tip: 'Твёрдое «г» как в «город»', exKa: 'გზა', exRu: 'дорога' },
  { idx: 4,  ch: 'დ', name: 'дони',  ru: 'д',         ipa: 'd',   cat: 'easy',   tip: 'Обычное «д»', exKa: 'შოკოლადი', exRu: 'шоколад' },
  { idx: 5,  ch: 'ე', name: 'эни',   ru: 'э',         ipa: 'ɛ',   cat: 'vowel',  tip: 'Чистое «э/е» без «й» в начале', exKa: 'კეტჩუპი', exRu: 'кетчуп' },
  { idx: 6,  ch: 'ვ', name: 'вини',  ru: 'в',         ipa: 'v',   cat: 'easy',   tip: 'Обычное «в»', exKa: 'ვანილი', exRu: 'ваниль' },
  { idx: 7,  ch: 'ზ', name: 'зени',  ru: 'з',         ipa: 'z',   cat: 'easy',   tip: 'Обычное «з»', exKa: 'მაიონეზი', exRu: 'майонез' },
  { idx: 8,  ch: 'თ', name: 'тани',  ru: 'т',         ipa: 'tʰ',  cat: 'pair',   pair: 'ტ', pairRole: 'с выдохом', tip: 'Мягкое «т» с придыханием (как в англ. ten)', exKa: 'ბათუმი', exRu: 'Батуми' },
  { idx: 9,  ch: 'ი', name: 'ини',   ru: 'и',         ipa: 'i',   cat: 'vowel',  tip: 'Чистое «и»', exKa: 'ლიმონი', exRu: 'лимон' },
  { idx: 10, ch: 'კ', name: 'к’ани', ru: 'к’',        ipa: 'kʼ',  cat: 'pair',   pair: 'ქ', pairRole: 'резкое', tip: 'Резкое «к» без выдоха — НЕ «ч»!', exKa: 'კეტჩუპი', exRu: 'кетчуп' },
  { idx: 11, ch: 'ლ', name: 'ласи',  ru: 'л',         ipa: 'l',   cat: 'easy',   tip: 'Среднее «л», мягче русского «л»', exKa: 'კლასიკური', exRu: 'классический' },
  { idx: 12, ch: 'მ', name: 'мани',  ru: 'м',         ipa: 'm',   cat: 'easy',   tip: 'Обычное «м»', exKa: 'მარკეტი', exRu: 'маркет' },
  { idx: 13, ch: 'ნ', name: 'нари',  ru: 'н',         ipa: 'n',   cat: 'easy',   tip: 'Обычное «н»', exKa: 'ბანკი', exRu: 'банк' },
  { idx: 14, ch: 'ო', name: 'они',   ru: 'о',         ipa: 'ɔ',   cat: 'vowel',  tip: 'Чистое «о» (не превращается в «а»!)', exKa: 'შოკოლადი', exRu: 'шоколад' },
  { idx: 15, ch: 'პ', name: 'пари',  ru: 'п’',        ipa: 'pʼ',  cat: 'pair',   pair: 'ფ', pairRole: 'резкое', tip: 'Резкое «п» без выдоха (схлопыванием губ)', exKa: 'პიცა', exRu: 'пицца' },
  { idx: 16, ch: 'ჟ', name: 'жани',  ru: 'ж',         ipa: 'ʒ',   cat: 'easy',   tip: 'Звонкое «ж» (мягче русского)', exKa: 'ჟურნალი', exRu: 'журнал' },
  { idx: 17, ch: 'რ', name: 'раэ',   ru: 'р',         ipa: 'r',   cat: 'easy',   tip: 'Чёткое раскатистое «р»', exKa: 'კარამელი', exRu: 'карамель' },
  { idx: 18, ch: 'ს', name: 'сани',  ru: 'с',         ipa: 's',   cat: 'easy',   tip: 'Обычное «с»', exKa: 'სუპი', exRu: 'суп' },
  { idx: 19, ch: 'ტ', name: 'тари',  ru: 'т’',        ipa: 'tʼ',  cat: 'pair',   pair: 'თ', pairRole: 'резкое', tip: 'Резкое «т» без выдоха (кончиком языка)', exKa: 'ტაქსი', exRu: 'такси' },
  { idx: 20, ch: 'უ', name: 'уни',   ru: 'у',         ipa: 'u',   cat: 'vowel',  tip: 'Обычное «у»', exKa: 'სუპი', exRu: 'суп' },
  { idx: 21, ch: 'ფ', name: 'фари',  ru: 'п (ф)',     ipa: 'pʰ',  cat: 'pair',   pair: 'პ', pairRole: 'с выдохом', tip: '«п» с сильным выдохом (иногда слышится как «ф»)', exKa: 'აფთიაქი', exRu: 'аптека' },
  { idx: 22, ch: 'ქ', name: 'кхани', ru: 'к (кх)',    ipa: 'kʰ',  cat: 'pair',   pair: 'კ', pairRole: 'с выдохом', tip: '«к» с лёгким выдохом (как англ. key)', exKa: 'ტაქსი', exRu: 'такси' },
  { idx: 23, ch: 'ღ', name: 'гхани', ru: 'гх',        ipa: 'ɣ',   cat: 'unique', tip: 'Горловое, как французское «р» или южнорусское «г»', exKa: 'ღვინო', exRu: 'вино' },
  { idx: 24, ch: 'ყ', name: 'кари',  ru: 'к’х',       ipa: 'qʼ',  cat: 'unique', tip: 'Глубокое гортанное «к» (щелчок у самого корня языка)', exKa: 'ყავა', exRu: 'кофе' },
  { idx: 25, ch: 'შ', name: 'шини',  ru: 'ш',         ipa: 'ʃ',   cat: 'easy',   tip: 'Обычное «ш»', exKa: 'შოკოლადი', exRu: 'шоколад' },
  { idx: 26, ch: 'ჩ', name: 'чини',  ru: 'ч',         ipa: 'tʃʰ', cat: 'pair',   pair: 'ჭ', pairRole: 'с выдохом', tip: 'Обычное «ч» с выдохом (как в слове «кетчуп»)', exKa: 'კეტჩუპი', exRu: 'кетчуп' },
  { idx: 27, ch: 'ც', name: 'цани',  ru: 'ц',         ipa: 'tsʰ', cat: 'pair',   pair: 'წ', pairRole: 'с выдохом', tip: 'Обычное «ц» с выдохом', exKa: 'პიცა', exRu: 'пицца' },
  { idx: 28, ch: 'ძ', name: 'дзили', ru: 'дз',        ipa: 'dz',  cat: 'unique', tip: 'Слитный звук «дз» как в слове «дзен»', exKa: 'ძმა', exRu: 'брат' },
  { idx: 29, ch: 'წ', name: 'цили',  ru: 'ц’',        ipa: 'tsʼ', cat: 'pair',   pair: 'ც', pairRole: 'резкое', tip: 'Резкое «ц» без выдоха (выталкиванием)', exKa: 'წყალი', exRu: 'вода' },
  { idx: 30, ch: 'ჭ', name: 'чара',  ru: 'ч’',        ipa: 'tʃʼ', cat: 'pair',   pair: 'ჩ', pairRole: 'резкое', tip: 'Резкое «ч» без выдоха (как в «хачапури»)', exKa: 'ხაჭაპური', exRu: 'хачапури' },
  { idx: 31, ch: 'ხ', name: 'хани',  ru: 'х',         ipa: 'x',   cat: 'unique', tip: 'Твёрдое, энергичное «х» (сильнее русского)', exKa: 'ხინკალი', exRu: 'хинкали' },
  { idx: 32, ch: 'ჯ', name: 'джани', ru: 'дж',        ipa: 'dʒ',  cat: 'unique', tip: 'Слитный звук «дж» как в «джем»', exKa: 'ჯემი', exRu: 'джем' },
  { idx: 33, ch: 'ჰ', name: 'хаэ',   ru: 'х (выдох)', ipa: 'h',   cat: 'unique', tip: 'Лёгкий выдох «h», как англ. hello', exKa: 'ჰაერი', exRu: 'воздух' }
];

const LETTER_MAP = Object.fromEntries(LETTERS.map(l => [l.ch, l]));

const PAIRS_INFO = [
  { a: 'კ', b: 'ქ', sound: 'к’ / кх', exA: 'კეტჩუპი', exB: 'ტაქსი',   desc: 'კ — резко без воздуха; ქ — с лёгким выдохом.' },
  { a: 'ტ', b: 'თ', sound: 'т’ / тх', exA: 'ტაქსი',   exB: 'ბათუმი',  desc: 'ტ — резкое «т’»; თ — мягкое с придыханием.' },
  { a: 'პ', b: 'ფ', sound: 'п’ / пх', exA: 'პიცა',    exB: 'აფთიაქი', desc: 'პ — чёткий хлопок губами; ფ — с выдохом (почти «ф»).' },
  { a: 'ჩ', b: 'ჭ', sound: 'ч / ч’',  exA: 'კეტჩუპი', exB: 'ხაჭაპური',desc: 'ჩ — привычное «ч»; ჭ — резкое, «щелкающее» «ч’».' },
  { a: 'ც', b: 'წ', sound: 'ц / ц’',  exA: 'პიცა',    exB: 'წყალი',   desc: 'ც — обычное «ц»; წ — резкое «ц’» без выдоха.' }
];

const WORDS = [
  { id: 'classic-ketchup', ka: 'კლასიკური კეტჩუპი', ru: 'Классический кетчуп', translit: 'к’ласик’ури к’ет’чуп’и', cat: 'food', catLabel: 'Упаковка и еда', note: 'Обрати внимание: в слове კეტჩუპი первая буква კ (к’), а четвёртая — ჩ (ч)!', builder: false },
  { id: 'ketchup',    ka: 'კეტჩუპი',  ru: 'Кетчуп',    translit: 'к’ет’чуп’и',  cat: 'food',    catLabel: 'Упаковка и еда', note: 'К словам в именительном падеже почти всегда добавляется «ი» в конце.', builder: true },
  { id: 'mayo',       ka: 'მაიონეზი', ru: 'Майонез',   translit: 'маионэзи',     cat: 'food',    catLabel: 'Упаковка и еда', note: 'Очень лёгкое слово для старта — все буквы здесь простые!', builder: true },
  { id: 'chocolate',  ka: 'შოკოლადი', ru: 'Шоколад',   translit: 'шок’олади',    cat: 'food',    catLabel: 'Упаковка и еда', note: 'Все «о» читаются чётко как «о», без редукции в «а».', builder: true },
  { id: 'banana',     ka: 'ბანანი',   ru: 'Банан',     translit: 'банани',       cat: 'food',    catLabel: 'Упаковка и еда', note: 'Идеально, чтобы запомнить ა (а), ბ (б), ნ (н) и ი (и).', builder: true },
  { id: 'lemon',      ka: 'ლიმონი',   ru: 'Лимон',     translit: 'лимони',       cat: 'food',    catLabel: 'Упаковка и еда', note: 'Встречается на всех соках и лимонадах в магазинах.', builder: true },
  { id: 'pizza',      ka: 'პიცა',     ru: 'Пицца',     translit: 'п’ица',        cat: 'food',    catLabel: 'Упаковка и еда', note: 'Учит пару პ (резкое п’) и ც (обычное ц).', builder: true },
  { id: 'soup',       ka: 'სუპი',     ru: 'Суп',       translit: 'суп’и',        cat: 'food',    catLabel: 'Упаковка и еда', note: 'Короткое слово на 4 буквы: ს (с) + უ (у) + პ (п’) + ი (и).', builder: true },
  { id: 'vanilla',    ka: 'ვანილი',   ru: 'Ваниль',    translit: 'ванили',       cat: 'food',    catLabel: 'Упаковка и еда', note: 'ლ (л) здесь одна, а мягкость передаёт ი.', builder: false },
  { id: 'pineapple',  ka: 'ანანასი',  ru: 'Ананас',    translit: 'ананаси',      cat: 'food',    catLabel: 'Упаковка и еда', note: 'Три повтора ა — легко запомнить самую частую гласную.', builder: true },
  { id: 'caramel',    ka: 'კარამელი', ru: 'Карамель',  translit: 'к’арамели',    cat: 'food',    catLabel: 'Упаковка и еда', note: 'Сразу тренирует კ (к’), რ (р) и ლ (л).', builder: false },
  { id: 'taxi',       ka: 'ტაქსი',    ru: 'Такси',     translit: 'т’акси',       cat: 'city',    catLabel: 'Город и вывески', note: 'Здесь встречаются ტ (резкое т’) и ქ (к с выдохом).', builder: true },
  { id: 'market',     ka: 'მარკეტი',  ru: 'Маркет',    translit: 'марк’ет’и',    cat: 'city',    catLabel: 'Город и вывески', note: 'Это слово видно на каждом втором магазине в городе.', builder: true },
  { id: 'pharmacy',   ka: 'აფთიაქი',  ru: 'Аптека',    translit: 'апхтиакхи',    cat: 'city',    catLabel: 'Город и вывески', note: 'Три буквы с выдохом подряд: ფ (пх), თ (тх), ქ (кх)!', builder: false },
  { id: 'bank',       ka: 'ბანკი',    ru: 'Банк',      translit: 'банк’и',       cat: 'city',    catLabel: 'Город и вывески', note: 'На банкоматах и вывесках TBC и Bank of Georgia.', builder: true },
  { id: 'batumi',     ka: 'ბათუმი',   ru: 'Батуми',    translit: 'батхуми',      cat: 'georgia', catLabel: 'Батуми и кухня', note: 'В слове «Батуми» используется мягкая თ (с выдохом).', builder: true },
  { id: 'khachapuri', ka: 'ხაჭაპური', ru: 'Хачапури',  translit: 'хач’ап’ури',   cat: 'georgia', catLabel: 'Батуми и кухня', note: 'Тренирует ხ (х), ჭ (резкое ч’) и პ (резкое п’).', builder: true },
  { id: 'khinkali',   ka: 'ხინკალი',  ru: 'Хинкали',   translit: 'хинк’али',     cat: 'georgia', catLabel: 'Батуми и кухня', note: 'Начало — твёрдое ხ (х), середина — резкая კ (к’).', builder: true },
  { id: 'water',      ka: 'წყალი',    ru: 'Вода',      translit: 'ц’к’хали',     cat: 'georgia', catLabel: 'Батуми и кухня', note: 'Два особых звука рядом: წ (резкое ц’) и ყ (глубокое гортанное к’х, [qʼ]).', builder: true },
  { id: 'coffee',     ka: 'ყავა',     ru: 'Кофе',      translit: 'к’хава',       cat: 'georgia', catLabel: 'Батуми и кухня', note: 'На всех кофейнях. Первая ყ — глубокая горловая буква.', builder: true }
];

const EXTRA_WORDS = [
  { id: 'journal',        ka: 'ჟურნალი',   ru: 'Журнал',  translit: 'журнали' },
  { id: 'wine',           ka: 'ღვინო',     ru: 'Вино',    translit: 'гхвино' },
  { id: 'brother',        ka: 'ძმა',       ru: 'Брат',    translit: 'дзма' },
  { id: 'jam',            ka: 'ჯემი',      ru: 'Джем',    translit: 'джеми' },
  { id: 'air',            ka: 'ჰაერი',     ru: 'Воздух',  translit: 'хаэри' },
  { id: 'classic-single', ka: 'კლასიკური', ru: 'Классический', translit: 'к’ласик’ури', hasAudio: false },
  { id: 'mkhedruli',      ka: 'მხედრული',  ru: 'Мхедрули (грузинское письмо)', translit: 'мхедрули' },
  { id: 'kartuli',        ka: 'ქართული',   ru: 'Грузинский', translit: 'кхартули' }
];

const DICT_LIST = Array.isArray(window.GEORGIAN_DICT) ? window.GEORGIAN_DICT : [];
const DICT_A2_LIST = Array.isArray(window.GEORGIAN_DICT_A2) ? window.GEORGIAN_DICT_A2 : [];
const DICT_MAP = new Map(DICT_LIST.map(item => [item.ka, item]));

const WORD_DICT = {};
WORDS.forEach(w => { WORD_DICT[w.ka] = { ...w, hasAudio: w.hasAudio !== false }; });
DICT_LIST.forEach(item => {
  if (!WORD_DICT[item.ka]) {
    WORD_DICT[item.ka] = {
      id: item.id || null,
      ka: item.ka,
      ru: item.ru,
      translit: null,
      catLabel: item.cat,
      hasAudio: !!item.id
    };
  } else {
    if (!WORD_DICT[item.ka].id && item.id) {
      WORD_DICT[item.ka].id = item.id;
      if (WORD_DICT[item.ka].hasAudio === undefined) WORD_DICT[item.ka].hasAudio = true;
    }
    if (!WORD_DICT[item.ka].catLabel && item.cat) WORD_DICT[item.ka].catLabel = item.cat;
  }
});
DICT_A2_LIST.forEach(item => {
  if (!WORD_DICT[item.ka]) {
    WORD_DICT[item.ka] = {
      id: item.id || null,
      ka: item.ka,
      ru: item.ru,
      en: item.en || '',
      translit: item.translit || null,
      catLabel: item.cat || 'A2',
      hasAudio: item.hasAudio === true
    };
  } else if (!WORD_DICT[item.ka].en && item.en) {
    WORD_DICT[item.ka].en = item.en;
  }
});
EXTRA_WORDS.forEach(w => {
  const existing = WORD_DICT[w.ka];
  if (!existing) {
    WORD_DICT[w.ka] = { ...w, hasAudio: w.hasAudio !== false };
  } else {
    if (!existing.ru && w.ru) existing.ru = w.ru;
    if (!existing.translit && w.translit) existing.translit = w.translit;
    if (!existing.id && w.id) existing.id = w.id;
    if (w.hasAudio === false) existing.hasAudio = false;
  }
});

// Helper entries for Stage 2 grammar words that might not be standalone in dict_words.js
const GRAMMAR_WORD_GLOSSES = {
  'ვარ': { ru: 'есть (я)', en: 'am' },
  'ხარ': { ru: 'есть (ты)', en: 'are' },
  'არ': { ru: 'не', en: 'not' },
  'სახლში': { ru: 'дома / в доме', en: 'at home' },
  'ბათუმში': { ru: 'в Батуми', en: 'in Batumi' },
  'მაგიდაზე': { ru: 'на столе', en: 'on the table' },
  'კარგია': { ru: 'хорошо / это хорошо', en: 'it is good' },
  'თბილისია': { ru: 'это Тбилиси', en: 'it is Tbilisi' }
};
Object.entries(GRAMMAR_WORD_GLOSSES).forEach(([ka, info]) => {
  if (!WORD_DICT[ka]) {
    WORD_DICT[ka] = { id: null, ka, ru: info.ru, translit: null, catLabel: 'Грамматика', hasAudio: false };
  }
});

const DECODE_ALL_WORDS = (() => {
  const seenKa = new Set();
  const out = [];
  WORDS.forEach(w => {
    seenKa.add(w.ka);
    out.push({ ...w, isStarter: true, dictCat: DICT_MAP.get(w.ka)?.cat || null });
  });
  DICT_LIST.forEach(item => {
    if (seenKa.has(item.ka)) return;
    seenKa.add(item.ka);
    out.push({
      id: item.id || `dict_${item.ka}`,
      ka: item.ka,
      ru: item.ru,
      translit: null,
      cat: item.cat,
      catLabel: item.cat,
      note: '',
      isStarter: false,
      dictCat: item.cat
    });
  });
  DICT_A2_LIST.forEach(item => {
    if (seenKa.has(item.ka)) return;
    seenKa.add(item.ka);
    out.push({
      id: item.id || `a2_${item.ka}`,
      ka: item.ka,
      ru: item.ru,
      en: item.en || '',
      translit: item.translit || null,
      cat: item.cat || 'A2',
      catLabel: item.cat || 'A2',
      note: '',
      isStarter: false,
      dictCat: item.cat || 'A2'
    });
  });
  return out;
})();

// Map each word -> first real sentence example from Stage 2 course_path.js
const WORD_SENTENCE_MAP = (() => {
  const map = new Map();
  const course = window.GEORGIAN_COURSE;
  if (!course) return map;
  course.sections.forEach(sec => {
    (sec.units || []).forEach(u => {
      (u.nodes || []).forEach(n => {
        if (n.type !== 'lesson' && n.type !== 'listen') return;
        (n.items || []).forEach(it => {
          (it.tokens || []).forEach(t => {
            const k = (t.dictKey || t.text || '').replace(/[?!.,]/g, '').trim();
            if (k && !map.has(k)) map.set(k, it);
          });
        });
      });
    });
  });
  return map;
})();

const BUILDER_WORDS = WORDS.filter(w => w.builder);

const ROLE_LABELS = {
  subj:    { ru: 'подл.', en: 'subj' },
  pred:    { ru: 'сказ.', en: 'pred' },
  obj:     { ru: 'доп.',  en: 'obj' },
  verb:    { ru: 'глаг.', en: 'verb' },
  postpos: { ru: 'посл.', en: 'postp' },
  neg:     { ru: 'отр.',  en: 'neg' },
  mod:     { ru: 'приз.', en: 'mod' },
  qw:      { ru: 'вопр.', en: 'wh-' }
};

// ==================== CORE UTILITIES ====================
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function canonicalWordKey(w) {
  if (!w) return '';
  return String(typeof w === 'string' ? w : (w.ka || '')).trim();
}

function hasWordAudio(entry) {
  return !!(entry && entry.id && entry.hasAudio !== false);
}

function catClass(cat) {
  return cat === 'vowel' ? 'cat-vowel'
       : cat === 'easy'  ? 'cat-easy'
       : cat === 'pair'  ? 'cat-pair'
       : 'cat-unique';
}

function catLabelRu(cat) {
  return cat === 'vowel' ? 'Гласная'
       : cat === 'easy'  ? 'Простой звук'
       : cat === 'pair'  ? 'Парная буква'
       : 'Особый звук';
}

function transliterateKa(str) {
  return [...String(str || '')].map(c => c === ' ' ? ' ' : (LETTER_MAP[c] ? LETTER_MAP[c].ru : c)).join('');
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getWordsForUnlocked(unlockedCharsSet, dictList = DICT_LIST, opts = {}) {
  const { minLen = 2, maxLen = 12, onlySingle = true, requireMp3 = false } = opts;
  return dictList.filter(w => {
    if (!w || !w.ka) return false;
    if (onlySingle && w.ka.includes(' ')) return false;
    if (requireMp3 && !w.id) return false;
    const chars = [...w.ka];
    if (chars.length < minLen || chars.length > maxLen) return false;
    return chars.every(ch => unlockedCharsSet.has(ch));
  });
}

function formatBiText(ru, en, langMode) {
  const mode = langMode || (typeof state !== 'undefined' && state.uiLang) || 'ru_en';
  if (mode === 'en') return en || ru || '';
  if (mode === 'ru' || !en) return ru || en || '';
  return `${ru} / ${en}`;
}

// Compute which Stage 1 chapter introduces each word
const WORD_CHAPTER_MAP = (() => {
  const map = new Map();
  const chapters = window.GEORGIAN_ALPHA_PATH?.chapters || [];
  const unlocked = new Set();
  chapters.forEach(ch => {
    if (!ch.newLetters || !ch.newLetters.length) return;
    ch.newLetters.forEach(l => unlocked.add(l));
    DICT_LIST.forEach(w => {
      if (map.has(w.ka)) return;
      const chars = [...w.ka].filter(c => c !== ' ');
      if (chars.length && chars.every(c => unlocked.has(c))) {
        map.set(w.ka, ch.num);
      }
    });
  });
  return map;
})();

// Dev helper for console: check % of Stage 2 tokens known in WORD_DICT
window.checkCourseCoverage = function () {
  const course = window.GEORGIAN_COURSE;
  if (!course) return null;
  const report = [];
  course.sections.forEach(sec => {
    let total = 0, known = 0;
    const unknown = new Set();
    (sec.units || []).forEach(u => {
      (u.nodes || []).forEach(n => {
        (n.items || []).forEach(it => {
          (it.tokens || []).forEach(t => {
            const clean = t.text.replace(/[?!.,]/g, '');
            total++;
            if (WORD_DICT[clean] || DICT_MAP.has(clean)) known++;
            else unknown.add(clean);
          });
        });
      });
    });
    if (total > 0) {
      report.push({
        section: sec.id,
        totalTokens: total,
        knownTokens: known,
        coveragePct: Math.round((known / total) * 100),
        unknown: [...unknown]
      });
    }
  });
  console.table(report);
  return report;
};
