import { state, formatRange, getAreaUnit, t } from './i18n.js';

const PF_STORAGE_PREFIX = 'vertex_slot_photo_';
const PF_META_STORAGE_KEY = 'vertex_slot_meta_v2';
const PF_CUSTOM_SLOTS_KEY = 'vertex_custom_slots_v2';
const PF_BA_BEFORE_KEY = 'vertex_ba_before';
const PF_BA_AFTER_KEY = 'vertex_ba_after';
const PF_BA_DEFAULT_BEFORE = 'assets/projects/project-04.jpg';
const PF_BA_DEFAULT_AFTER = 'assets/projects/project-01.jpg';
const PF_DEFAULT_SLOT_IMAGE = 'assets/projects/project-01.jpg';
const PF_MAX_UPLOAD_WIDTH = 1400;
const PF_JPEG_QUALITY = 0.82;
const PF_VALID_CATEGORIES = ['new-build', 'renovation', 'in-progress'];

export const PROJECT_SLOTS = [
  {
    id: 'slot-01',
    slotNumber: '01',
    category: 'new-build',
    image: 'assets/projects/project-01.jpg',
    areaM2: 185,
    minBudgetCzk: 9600000,
    maxBudgetCzk: 11800000,
    durationMonths: 13,
    energyClass: 'PENB A',
    year: 2026,
    recommendedSize: '1600 × 1066 px',
    categoryBadge: {
      ru: 'Новый дом',
      cs: 'Novostavba',
      en: 'New Build',
    },
    title: {
      ru: 'Резиденция «Баррандов»',
      cs: 'Rezidence Barrandov',
      en: 'Barrandov Residence',
    },
    location: {
      ru: 'Прага 5 — Смихов / Баррандов',
      cs: 'Praha 5 — Smíchov / Barrandov',
      en: 'Prague 5 — Smíchov / Barrandov',
    },
    description: {
      ru: 'Современный двухэтажный кирпичный дом с минеральной штукатуркой, крупноформатным остеклением и энергоэффективным контуром PENB A. Полный цикл под ключ: от фундаментной плиты и разводки TZB до финишной отделки и благоустройства террасы.',
      cs: 'Moderní dvoupodlažní zděný dům s minerální omítkou, velkoformátovým zasklením a nízkoenergetickou obálkou PENB A. Kompletní realizace na klíč: od základové desky a rozvodů TZB až po finální interiéry a venkovní terasu.',
      en: 'Contemporary two-story brick-and-plaster residence featuring floor-to-ceiling glazing and a PENB A low-energy envelope. Full turnkey delivery from slab foundation and MEP systems through bespoke interior finishes and terrace landscaping.',
    },
    energyLabel: {
      ru: 'PENB A',
      cs: 'PENB A',
      en: 'PENB A',
    },
  },
  {
    id: 'slot-02',
    slotNumber: '02',
    category: 'new-build',
    image: 'assets/projects/project-02.jpg',
    areaM2: 128,
    minBudgetCzk: 5600000,
    maxBudgetCzk: 6800000,
    durationMonths: 10,
    energyClass: 'PENB A',
    year: 2026,
    recommendedSize: '1600 × 1066 px',
    categoryBadge: {
      ru: 'Новый дом',
      cs: 'Novostavba',
      en: 'New Build',
    },
    title: {
      ru: 'Бунгало «Бероун»',
      cs: 'Bungalov Beroun',
      en: 'Beroun Bungalow',
    },
    location: {
      ru: 'Бероун — Среднечешский край',
      cs: 'Beroun — Středočeský kraj',
      en: 'Beroun — Central Bohemia',
    },
    description: {
      ru: 'Одноэтажный L-образный бунгало с защищённой приватной террасой, водяным тёплым полом и тепловым насосом воздух-вода. Рациональная планировка без лишних коридоров позволила уложиться в 10 месяцев строительства.',
      cs: 'Přízemní bungalov půdorysu do L s chráněnou soukromou terasou, teplovodním podlahovým vytápěním a tepelným čerpadlem vzduch-voda. Racionální dispozice bez zbytečných chodeb umožnila dokončení za 10 měsíců.',
      en: 'Single-story L-shaped bungalow wrapping a sheltered private terrace, equipped with hydronic underfloor heating and an air-to-water heat pump. Efficient circulation delivered the finished home in 10 months.',
    },
    energyLabel: {
      ru: 'PENB A',
      cs: 'PENB A',
      en: 'PENB A',
    },
  },
  {
    id: 'slot-03',
    slotNumber: '03',
    category: 'new-build',
    image: 'assets/projects/project-03.jpg',
    areaM2: 210,
    minBudgetCzk: 13600000,
    maxBudgetCzk: 16400000,
    durationMonths: 15,
    energyClass: 'A+ Pasivní',
    year: 2025,
    recommendedSize: '1600 × 1066 px',
    categoryBadge: {
      ru: 'Новый дом',
      cs: 'Novostavba',
      en: 'New Build',
    },
    title: {
      ru: 'Пассивная вилла «Шарка»',
      cs: 'Pasivní vila Šárka',
      en: 'Šárka Passive Villa',
    },
    location: {
      ru: 'Дивока Шарка, Прага 6',
      cs: 'Divoká Šárka, Praha 6',
      en: 'Divoká Šárka, Prague 6',
    },
    description: {
      ru: 'Архитектурная пассивная вилла с интегрированной солнечной станцией (ФВЭ), системой рекуперации тепла и фасадными ламелями. Показатели герметичности подтверждены blower-door тестом для соответствия стандарту A+ Pasivní.',
      cs: 'Architektonická pasivní vila s integrovanou fotovoltaickou elektrárnou (FVE), řízenou rekuperací tepla a venkovními žaluziemi. Vzduchotěsnost obálky ověřena blower-door testem pro standard A+ Pasivní.',
      en: 'Architectural passive villa featuring an integrated solar PV roof array, heat-recovery ventilation, and exterior shading louvers. Airtightness verified via blower-door testing to meet the A+ Passive standard.',
    },
    energyLabel: {
      ru: 'A+ Пассивный',
      cs: 'A+ Pasivní',
      en: 'A+ Passive',
    },
  },
  {
    id: 'slot-04',
    slotNumber: '04',
    category: 'in-progress',
    image: 'assets/projects/project-04.jpg',
    areaM2: 146,
    minBudgetCzk: 2950000,
    maxBudgetCzk: 3850000,
    durationMonths: 6,
    energyClass: 'Hrubá stavba',
    year: 2026,
    recommendedSize: '1600 × 1066 px',
    categoryBadge: {
      ru: 'В работе',
      cs: 'Ve výstavbě',
      en: 'In Progress',
    },
    title: {
      ru: 'Дом «Ржичаны»',
      cs: 'Dům Říčany',
      en: 'Říčany House',
    },
    location: {
      ru: 'Ржичаны под Прагой',
      cs: 'Říčany u Prahy',
      en: 'Říčany near Prague',
    },
    description: {
      ru: 'Действующая строительная площадка на этапе коробки (hrubá stavba): утеплённая фундаментная плита, кладка из шлифованного керамического блока, монолитное перекрытие и смонтированная деревянная стропильная система.',
      cs: 'Aktuálně realizovaná stavba ve fázi hrubé stavby: zateplená základová deska, zdivo z broušených cihelných bloků, železobetonový strop a dokončený tesařský krov připravený na krytinu.',
      en: 'Active construction site at the structural shell stage (hrubá stavba): insulated concrete slab, precision clay-block masonry, monolithic ceiling deck, and a completed timber roof truss ready for roofing.',
    },
    energyLabel: {
      ru: 'Коробка (Hrubá)',
      cs: 'Hrubá stavba',
      en: 'Structural Shell',
    },
  },
  {
    id: 'slot-05',
    slotNumber: '05',
    category: 'renovation',
    image: 'assets/projects/project-05.jpg',
    areaM2: 225,
    minBudgetCzk: 4600000,
    maxBudgetCzk: 6400000,
    durationMonths: 8,
    energyClass: 'PENB B',
    year: 2025,
    recommendedSize: '1600 × 1066 px',
    categoryBadge: {
      ru: 'Реновация',
      cs: 'Rekonstrukce',
      en: 'Renovation',
    },
    title: {
      ru: 'Вилла «Винограды»',
      cs: 'Vila Vinohrady',
      en: 'Vinohrady Villa',
    },
    location: {
      ru: 'Прага 2 — Винограды',
      cs: 'Praha 2 — Vinohrady',
      en: 'Prague 2 — Vinohrady',
    },
    description: {
      ru: 'Комплексная реконструкция исторического дома с сохранением архитектурного ритма фасада и современной стеклянной пристройкой в сад. Выполнена полная замена инженерии, утепление ETICS, реставрация столярных изделий и новая кровля.',
      cs: 'Kompletní rekonstrukce historického domu se zachováním původního rázu fasády a novou prosklenou přístavbou do zahrady. Zahrnovala kompletní výměnu rozvodů, zateplení, repasované truhlářské prvky a novou střechu.',
      en: 'Full renovation of a historic residence preserving the original facade character while adding a minimalist glass garden extension. Scope included complete MEP replacement, envelope upgrades, restored joinery, and a new roof.',
    },
    energyLabel: {
      ru: 'PENB B',
      cs: 'PENB B',
      en: 'PENB B',
    },
  },
  {
    id: 'slot-06',
    slotNumber: '06',
    category: 'renovation',
    image: 'assets/projects/project-06.jpg',
    areaM2: 134,
    minBudgetCzk: 2450000,
    maxBudgetCzk: 3650000,
    durationMonths: 5,
    energyClass: 'Interiér na klíč',
    year: 2026,
    recommendedSize: '1600 × 1066 px',
    categoryBadge: {
      ru: 'Реновация',
      cs: 'Rekonstrukce',
      en: 'Renovation',
    },
    title: {
      ru: 'Резиденция «Карлин»',
      cs: 'Rezidence Karlín',
      en: 'Karlín Residence',
    },
    location: {
      ru: 'Прага 8 — Карлин',
      cs: 'Praha 8 — Karlín',
      en: 'Prague 8 — Karlín',
    },
    description: {
      ru: 'Капитальная перепланировка и интерьер под ключ с объединением дневной зоны с помощью стальных прогонов. Натуральный дубовый паркет, скрытые дверные коробки, авторские ванные комнаты и новая электропроводка со smart-управлением.',
      cs: 'Stavební úprava dispozice a interiér na klíč s otevřením obytného prostoru pomocí ocelových překladů. Masivní dubové podlahy, bezobložkové dveře, koupelny na míru a nová elektroinstalace s inteligentním ovládáním.',
      en: 'Turnkey interior rebuild and structural open-plan conversion anchored by concealed steel beams. Wide-plank oak flooring, flush frameless doors, custom stone bathrooms, and smart-ready electrical systems.',
    },
    energyLabel: {
      ru: 'Интерьер под ключ',
      cs: 'Interiér na klíč',
      en: 'Turnkey Interior',
    },
  },
];

const PF_CATEGORY_BADGES = {
  'new-build': {
    ru: 'Новый дом',
    cs: 'Novostavba',
    en: 'New Build',
  },
  renovation: {
    ru: 'Реновация',
    cs: 'Rekonstrukce',
    en: 'Renovation',
  },
  'in-progress': {
    ru: 'В работе',
    cs: 'Ve výstavbě',
    en: 'In Progress',
  },
};

const PF_UI_COPY = {
  ru: {
    slotWord: 'SLOT',
    customBadge: 'Своё фото',
    monthShort: 'мес.',
    viewProject: 'Подробнее',
    uploadPhoto: 'Заменить фото',
    editSlot: 'Редактировать',
    resetPhoto: 'Сбросить',
    dropPrompt: 'Перетащите фото сюда или нажмите для выбора',
    recommendedPrefix: 'Реком.',
    specArea: 'Площадь',
    specBudget: 'Ориентир бюджета',
    specDuration: 'Срок реализации',
    specStandard: 'Стандарт / этап',
    modalRefPrefix: 'Интересует похожий проект:',
    toastSaved: 'Фото сохранено в браузере для слота',
    toastReset: 'Восстановлено исходное фото для слота',
    toastResetAll: 'Все пользовательские фото сброшены.',
    toastBadType: 'Выберите файл изображения (JPG, PNG или WebP).',
    toastStorageErr: 'Не удалось сохранить фото: недостаточно места в LocalStorage.',
    toastMetaSaved: 'Параметры слота сохранены:',
    toastSlotAdded: 'Добавлен новый слот',
    toastExported: 'Файл vertex-renovace-portfolio.json скачан.',
    toastBaSavedBefore: 'Фото «До» сохранено в браузере.',
    toastBaSavedAfter: 'Фото «После» сохранено в браузере.',
    toastBaReset: 'Сравнение «До / После» сброшено к исходным фото.',
    toastEditInvalid: 'Проверьте данные: название, площадь > 0, срок > 0 и бюджет (мин. ≤ макс.).',
    customDefaultTitle: 'Новый проект',
    customDefaultLocation: 'Прага — локация уточняется',
    customDefaultDesc: 'Пользовательский слот портфолио. Загрузите фотографию и отредактируйте параметры проекта: площадь, сроки, категорию и ориентир бюджета.',
  },
  cs: {
    slotWord: 'SLOT',
    customBadge: 'Vlastní foto',
    monthShort: 'měs.',
    viewProject: 'Detail projektu',
    uploadPhoto: 'Nahrát foto',
    editSlot: 'Upravit',
    resetPhoto: 'Obnovit',
    dropPrompt: 'Přetáhněte fotografii sem nebo klikněte pro výběr',
    recommendedPrefix: 'Dop.',
    specArea: 'Užitná plocha',
    specBudget: 'Orientační rozpočet',
    specDuration: 'Doba realizace',
    specStandard: 'Standard / fáze',
    modalRefPrefix: 'Zajímá mě podobný projekt:',
    toastSaved: 'Fotografie uložena v prohlížeči pro slot',
    toastReset: 'Obnovena výchozí fotografie pro slot',
    toastResetAll: 'Všechny nahrané fotografie byly obnoveny.',
    toastBadType: 'Vyberte prosím obrázek (JPG, PNG nebo WebP).',
    toastStorageErr: 'Fotografii nelze uložit: limit úložiště LocalStorage.',
    toastMetaSaved: 'Parametry slotu uloženy:',
    toastSlotAdded: 'Přidán nový slot',
    toastExported: 'Soubor vertex-renovace-portfolio.json byl stažen.',
    toastBaSavedBefore: 'Fotografie „Před“ uložena v prohlížeči.',
    toastBaSavedAfter: 'Fotografie „Po“ uložena v prohlížeči.',
    toastBaReset: 'Srovnání „Před / Po“ bylo obnoveno na výchozí fotky.',
    toastEditInvalid: 'Zkontrolujte pole: název, plocha > 0, doba > 0 a rozpočet (min. ≤ max.).',
    customDefaultTitle: 'Nový projekt',
    customDefaultLocation: 'Praha — lokalita k doplnění',
    customDefaultDesc: 'Vlastní slot portfolia. Nahrajte fotografii a upravte parametry projektu: plochu, termín, kategorii a orientační rozpočet.',
  },
  en: {
    slotWord: 'SLOT',
    customBadge: 'Custom photo',
    monthShort: 'mo',
    viewProject: 'View project',
    uploadPhoto: 'Replace photo',
    editSlot: 'Edit',
    resetPhoto: 'Reset',
    dropPrompt: 'Drop a photo here or click to choose a file',
    recommendedPrefix: 'Rec.',
    specArea: 'Floor area',
    specBudget: 'Estimated budget',
    specDuration: 'Duration',
    specStandard: 'Standard / phase',
    modalRefPrefix: 'Interested in a similar project:',
    toastSaved: 'Photo saved locally for slot',
    toastReset: 'Default photo restored for slot',
    toastResetAll: 'All custom photos have been reset.',
    toastBadType: 'Please select an image file (JPG, PNG, or WebP).',
    toastStorageErr: 'Unable to save photo: browser LocalStorage quota exceeded.',
    toastMetaSaved: 'Slot details saved:',
    toastSlotAdded: 'New slot added',
    toastExported: 'vertex-renovace-portfolio.json downloaded.',
    toastBaSavedBefore: '“Before” photo saved locally.',
    toastBaSavedAfter: '“After” photo saved locally.',
    toastBaReset: 'Before/After comparison reset to default photos.',
    toastEditInvalid: 'Check fields: title required, area > 0, duration > 0, and budget min ≤ max.',
    customDefaultTitle: 'New Project',
    customDefaultLocation: 'Prague — location TBD',
    customDefaultDesc: 'Custom portfolio slot. Upload a photo and edit project details including area, schedule, category, and budget range.',
  },
};

let pf_activeFilter = 'all';
let pf_photoManagerActive = false;
let pf_activeModalSlotId = null;
let pf_editingSlotId = null;
let pf_previousBodyOverflow = '';
let pf_lastFocusedElement = null;
let pf_editLastFocusedElement = null;
let pf_initialized = false;
let pf_toastTimer = null;

function pf_getLang() {
  return ['ru', 'cs', 'en'].includes(state?.lang) ? state.lang : 'ru';
}

function pf_getUi() {
  return PF_UI_COPY[pf_getLang()] || PF_UI_COPY.ru;
}

function pf_t(key, fallback = '') {
  if (typeof t === 'function') {
    const val = t(key);
    if (val && val !== key) return val;
  }
  return fallback;
}

function pf_getLocalized(field, lang = pf_getLang()) {
  if (!field) return '';
  if (typeof field === 'string') return field;
  return field[lang] || field.ru || field.cs || field.en || '';
}

function pf_escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function pf_getStorageKey(slotId) {
  return `${PF_STORAGE_PREFIX}${slotId}`;
}

function pf_readStorageItem(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function pf_writeStorageItem(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function pf_removeStorageItem(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage errors (e.g., private browsing restrictions).
  }
}

function pf_getCustomPhoto(slotId) {
  return pf_readStorageItem(pf_getStorageKey(slotId));
}

function pf_saveCustomPhoto(slotId, dataUrl) {
  return pf_writeStorageItem(pf_getStorageKey(slotId), dataUrl);
}

function pf_removeCustomPhoto(slotId) {
  pf_removeStorageItem(pf_getStorageKey(slotId));
}

function pf_clearAllCustomPhotos() {
  try {
    const keysToRemove = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(PF_STORAGE_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => window.localStorage.removeItem(key));
  } catch {
    // Ignore storage errors.
  }
}

function pf_countCustomPhotos() {
  try {
    let count = 0;
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(PF_STORAGE_PREFIX)) {
        count += 1;
      }
    }
    return count;
  } catch {
    return 0;
  }
}

function pf_loadMetaOverrides() {
  const raw = pf_readStorageItem(PF_META_STORAGE_KEY);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function pf_saveMetaOverrides(overrides) {
  return pf_writeStorageItem(PF_META_STORAGE_KEY, JSON.stringify(overrides));
}

function pf_normalizeLocalizedField(value, fallbackObj = { ru: '', cs: '', en: '' }) {
  if (typeof value === 'string') {
    return { ru: value, cs: value, en: value };
  }
  if (value && typeof value === 'object') {
    return {
      ru: typeof value.ru === 'string' ? value.ru : (fallbackObj.ru || ''),
      cs: typeof value.cs === 'string' ? value.cs : (fallbackObj.cs || ''),
      en: typeof value.en === 'string' ? value.en : (fallbackObj.en || ''),
    };
  }
  return { ...fallbackObj };
}

function pf_normalizeCustomSlot(rawSlot, index = 0) {
  const slotNum = String(rawSlot?.slotNumber || String(PROJECT_SLOTS.length + index + 1).padStart(2, '0'));
  const category = PF_VALID_CATEGORIES.includes(rawSlot?.category) ? rawSlot.category : 'new-build';
  const safeImage = typeof rawSlot?.image === 'string' && rawSlot.image && !rawSlot.image.startsWith('data:')
    ? rawSlot.image
    : PF_DEFAULT_SLOT_IMAGE;
  const energyClass = typeof rawSlot?.energyClass === 'string' ? rawSlot.energyClass : 'PENB A';

  return {
    id: typeof rawSlot?.id === 'string' && rawSlot.id ? rawSlot.id : `custom-slot-${slotNum}`,
    slotNumber: slotNum,
    category,
    image: safeImage,
    areaM2: Number.isFinite(Number(rawSlot?.areaM2)) && Number(rawSlot.areaM2) > 0 ? Number(rawSlot.areaM2) : 150,
    minBudgetCzk: Number.isFinite(Number(rawSlot?.minBudgetCzk)) && Number(rawSlot.minBudgetCzk) >= 0 ? Number(rawSlot.minBudgetCzk) : 6300000,
    maxBudgetCzk: Number.isFinite(Number(rawSlot?.maxBudgetCzk)) && Number(rawSlot.maxBudgetCzk) >= 0 ? Number(rawSlot.maxBudgetCzk) : 7800000,
    durationMonths: Number.isFinite(Number(rawSlot?.durationMonths)) && Number(rawSlot.durationMonths) > 0 ? Number(rawSlot.durationMonths) : 12,
    energyClass,
    year: Number.isFinite(Number(rawSlot?.year)) ? Number(rawSlot.year) : 2026,
    recommendedSize: typeof rawSlot?.recommendedSize === 'string' && rawSlot.recommendedSize ? rawSlot.recommendedSize : '1600 × 1066 px',
    isCustomSlot: true,
    categoryBadge: { ...(PF_CATEGORY_BADGES[category] || PF_CATEGORY_BADGES['new-build']) },
    title: pf_normalizeLocalizedField(rawSlot?.title, {
      ru: `${PF_UI_COPY.ru.customDefaultTitle} ${slotNum}`,
      cs: `${PF_UI_COPY.cs.customDefaultTitle} ${slotNum}`,
      en: `${PF_UI_COPY.en.customDefaultTitle} ${slotNum}`,
    }),
    location: pf_normalizeLocalizedField(rawSlot?.location, {
      ru: PF_UI_COPY.ru.customDefaultLocation,
      cs: PF_UI_COPY.cs.customDefaultLocation,
      en: PF_UI_COPY.en.customDefaultLocation,
    }),
    description: pf_normalizeLocalizedField(rawSlot?.description, {
      ru: PF_UI_COPY.ru.customDefaultDesc,
      cs: PF_UI_COPY.cs.customDefaultDesc,
      en: PF_UI_COPY.en.customDefaultDesc,
    }),
    energyLabel: pf_normalizeLocalizedField(rawSlot?.energyLabel, {
      ru: energyClass,
      cs: energyClass,
      en: energyClass,
    }),
  };
}

function pf_loadCustomSlots() {
  const raw = pf_readStorageItem(PF_CUSTOM_SLOTS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item === 'object')
      .map((item, idx) => pf_normalizeCustomSlot(item, idx));
  } catch {
    return [];
  }
}

function pf_saveCustomSlots(slots) {
  const sanitized = slots.map((slot) => ({
    ...slot,
    image: typeof slot.image === 'string' && !slot.image.startsWith('data:')
      ? slot.image
      : PF_DEFAULT_SLOT_IMAGE,
  }));
  return pf_writeStorageItem(PF_CUSTOM_SLOTS_KEY, JSON.stringify(sanitized));
}

function pf_applyMetaOverride(baseSlot, override) {
  if (!override || typeof override !== 'object') return baseSlot;

  const category = PF_VALID_CATEGORIES.includes(override.category)
    ? override.category
    : baseSlot.category;

  const minBudgetCzk = Number.isFinite(Number(override.minBudgetCzk)) && Number(override.minBudgetCzk) >= 0
    ? Number(override.minBudgetCzk)
    : baseSlot.minBudgetCzk;

  const maxBudgetCzk = Number.isFinite(Number(override.maxBudgetCzk)) && Number(override.maxBudgetCzk) >= minBudgetCzk
    ? Number(override.maxBudgetCzk)
    : Math.max(minBudgetCzk, baseSlot.maxBudgetCzk);

  const areaM2 = Number.isFinite(Number(override.areaM2)) && Number(override.areaM2) > 0
    ? Number(override.areaM2)
    : baseSlot.areaM2;

  const durationMonths = Number.isFinite(Number(override.durationMonths)) && Number(override.durationMonths) > 0
    ? Number(override.durationMonths)
    : baseSlot.durationMonths;

  const title = override.title
    ? { ...baseSlot.title, ...pf_normalizeLocalizedField(override.title, baseSlot.title) }
    : baseSlot.title;

  const location = override.location
    ? { ...baseSlot.location, ...pf_normalizeLocalizedField(override.location, baseSlot.location) }
    : baseSlot.location;

  const description = override.description
    ? { ...baseSlot.description, ...pf_normalizeLocalizedField(override.description, baseSlot.description) }
    : baseSlot.description;

  const energyLabel = override.energyLabel
    ? { ...baseSlot.energyLabel, ...pf_normalizeLocalizedField(override.energyLabel, baseSlot.energyLabel) }
    : baseSlot.energyLabel;

  const energyClass = typeof override.energyClass === 'string' && override.energyClass.trim()
    ? override.energyClass.trim()
    : baseSlot.energyClass;

  return {
    ...baseSlot,
    category,
    categoryBadge: { ...(PF_CATEGORY_BADGES[category] || baseSlot.categoryBadge) },
    areaM2,
    durationMonths,
    minBudgetCzk,
    maxBudgetCzk,
    energyClass,
    title,
    location,
    description,
    energyLabel,
  };
}

function pf_getAllSlots() {
  const overrides = pf_loadMetaOverrides();
  const builtIn = PROJECT_SLOTS.map((slot) => pf_applyMetaOverride(slot, overrides[slot.id]));
  const custom = pf_loadCustomSlots().map((slot) => pf_applyMetaOverride(slot, overrides[slot.id]));
  return [...builtIn, ...custom];
}

function pf_getSlotById(slotId) {
  return pf_getAllSlots().find((slot) => slot.id === slotId) || null;
}

function pf_updateResetAllVisibility() {
  const resetAllBtn = document.getElementById('reset-all-photos');
  if (!resetAllBtn) return;
  const hasCustom = pf_countCustomPhotos() > 0;
  resetAllBtn.classList.toggle('hidden', !hasCustom);
}

function pf_updatePhotoManagerControls() {
  const section = document.getElementById('portfolio-section');
  const toggleBtn = document.getElementById('toggle-photo-manager');
  const hint = document.getElementById('photo-manager-hint');
  const addSlotBtn = document.getElementById('add-project-slot');
  const exportBtn = document.getElementById('export-portfolio-json');

  if (section) {
    section.classList.toggle('photo-manager-active', pf_photoManagerActive);
  }
  if (toggleBtn) {
    toggleBtn.classList.toggle('active', pf_photoManagerActive);
    toggleBtn.setAttribute('aria-pressed', String(pf_photoManagerActive));
    const labelKey = pf_photoManagerActive ? 'portfolio_manage_active' : 'portfolio_manage_photos';
    toggleBtn.textContent = pf_t(labelKey, labelKey);
  }
  if (hint) {
    hint.classList.toggle('hidden', !pf_photoManagerActive);
    hint.setAttribute('aria-hidden', String(!pf_photoManagerActive));
  }
  if (addSlotBtn) {
    addSlotBtn.classList.toggle('hidden', !pf_photoManagerActive);
  }
  if (exportBtn) {
    exportBtn.classList.toggle('hidden', !pf_photoManagerActive);
  }
  document.querySelectorAll('.btn-edit-slot').forEach((btn) => {
    btn.classList.toggle('hidden', !pf_photoManagerActive);
  });
  document.querySelectorAll('.project-drop-overlay').forEach((overlay) => {
    overlay.setAttribute('tabindex', pf_photoManagerActive ? '0' : '-1');
    overlay.setAttribute('aria-hidden', String(!pf_photoManagerActive));
  });
}

function pf_showPortfolioToast(message, isError = false) {
  const section = document.getElementById('portfolio-section');
  if (!section) return;

  let toast = document.getElementById('portfolio-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'portfolio-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.style.cssText = [
      'position:fixed',
      'bottom:16px',
      'right:16px',
      'z-index:1200',
      'max-width:min(360px, calc(100vw - 32px))',
      'padding:12px 16px',
      'border-radius:6px',
      'font-family:inherit',
      'font-size:13px',
      'font-weight:500',
      'line-height:1.4',
      'box-shadow:0 12px 32px rgba(22,23,25,0.22)',
      'transition:opacity 0.2s ease, transform 0.2s ease',
      'pointer-events:none',
    ].join(';');
    document.body.appendChild(toast);
  }

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  toast.textContent = message;
  toast.style.background = isError ? '#8B2E1E' : '#161719';
  toast.style.color = '#F6F4EF';
  toast.style.borderLeft = isError ? '3px solid #F3B3A6' : '3px solid #C6A15A';
  toast.style.transition = prefersReduced ? 'none' : 'opacity 0.2s ease, transform 0.2s ease';
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';

  if (pf_toastTimer) window.clearTimeout(pf_toastTimer);
  pf_toastTimer = window.setTimeout(() => {
    if (toast) {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
    }
  }, 3400);
}

function pf_compressImageFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      reject(new Error('invalid-type'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read-failed'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('decode-failed'));
      img.onload = () => {
        const srcW = img.naturalWidth || img.width;
        const srcH = img.naturalHeight || img.height;
        if (!srcW || !srcH) {
          reject(new Error('invalid-dimensions'));
          return;
        }

        const scale = srcW > PF_MAX_UPLOAD_WIDTH ? PF_MAX_UPLOAD_WIDTH / srcW : 1;
        const targetW = Math.max(1, Math.round(srcW * scale));
        const targetH = Math.max(1, Math.round(srcH * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('canvas-unavailable'));
          return;
        }

        // Fill warm-white base in case an uploaded PNG/WebP contains transparency.
        ctx.fillStyle = '#F6F4EF';
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.drawImage(img, 0, 0, targetW, targetH);

        try {
          const dataUrl = canvas.toDataURL('image/jpeg', PF_JPEG_QUALITY);
          resolve(dataUrl);
        } catch (err) {
          reject(err);
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

async function pf_handleSlotPhotoUpload(slot, file) {
  const ui = pf_getUi();
  if (!file || !file.type || !file.type.startsWith('image/')) {
    pf_showPortfolioToast(ui.toastBadType, true);
    return;
  }

  try {
    const compressedUrl = await pf_compressImageFile(file);
    const saved = pf_saveCustomPhoto(slot.id, compressedUrl);
    if (!saved) {
      pf_showPortfolioToast(ui.toastStorageErr, true);
      return;
    }

    renderPortfolio();
    pf_updateResetAllVisibility();
    if (pf_activeModalSlotId === slot.id) {
      const latest = pf_getSlotById(slot.id) || slot;
      pf_populateModal(latest);
    }
    pf_showPortfolioToast(`${ui.toastSaved} ${slot.slotNumber}.`);
  } catch {
    pf_showPortfolioToast(ui.toastBadType, true);
  }
}

function pf_syncBodyOverflow() {
  const anyModalOpen = pf_activeModalSlotId !== null ||
    pf_editingSlotId !== null ||
    Boolean(document.querySelector('.modal:not(.hidden)'));
  document.body.classList.toggle('modal-open', anyModalOpen);
}

function pf_trapModalFocus(event, modal) {
  if (event.key !== 'Tab' || !modal) return;
  const focusables = Array.from(
    modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'),
  ).filter((el) => el.offsetParent !== null);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function pf_populateModal(slot) {
  const modal = document.getElementById('project-modal');
  if (!modal || !slot) return;

  const lang = pf_getLang();
  const ui = pf_getUi();
  const areaUnit = typeof getAreaUnit === 'function' ? getAreaUnit() : (lang === 'ru' ? 'м²' : 'm²');
  const title = pf_getLocalized(slot.title, lang);
  const location = pf_getLocalized(slot.location, lang);
  const badge = pf_getLocalized(slot.categoryBadge, lang);
  const description = pf_getLocalized(slot.description, lang);
  const energyText = pf_getLocalized(slot.energyLabel, lang) || slot.energyClass;
  const imgSrc = pf_getCustomPhoto(slot.id) || slot.image;
  const budgetText = typeof formatRange === 'function'
    ? formatRange(slot.minBudgetCzk, slot.maxBudgetCzk)
    : `${slot.minBudgetCzk} – ${slot.maxBudgetCzk} Kč`;

  const modalImg = document.getElementById('modal-img');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalLocation = document.getElementById('modal-location');
  const modalSpecs = document.getElementById('modal-specs');
  const modalDesc = document.getElementById('modal-desc');
  const modalCta = document.getElementById('modal-cta');
  const modalClose = document.getElementById('modal-close');

  if (modalImg) {
    modalImg.src = imgSrc;
    modalImg.alt = title;
  }
  if (modalCategory) {
    modalCategory.textContent = `${ui.slotWord} ${slot.slotNumber} · ${badge}`;
  }
  if (modalTitle) {
    modalTitle.textContent = title;
  }
  if (modalLocation) {
    modalLocation.textContent = location ? `${location} · ${slot.year}` : String(slot.year);
  }
  if (modalSpecs) {
    modalSpecs.innerHTML = [
      { label: ui.specArea, value: `${slot.areaM2} ${areaUnit}` },
      { label: ui.specBudget, value: budgetText },
      { label: ui.specDuration, value: `${slot.durationMonths} ${ui.monthShort}` },
      { label: ui.specStandard, value: energyText },
    ]
      .filter((spec) => spec.value)
      .map(
        (spec) => `
          <div class="modal-spec-item">
            <span class="modal-spec-label">${pf_escapeHtml(spec.label)}</span>
            <strong class="modal-spec-value">${pf_escapeHtml(spec.value)}</strong>
          </div>
        `,
      )
      .join('');
  }
  if (modalDesc) {
    modalDesc.textContent = description;
  }
  if (modalCta) {
    modalCta.textContent = pf_t('modal_cta', modalCta.textContent);
  }
  if (modalClose) {
    modalClose.setAttribute('aria-label', pf_t('modal_close_label', 'Close'));
  }
}

function pf_openProjectModal(slotId) {
  const modal = document.getElementById('project-modal');
  const slot = pf_getSlotById(slotId);
  if (!modal || !slot) return;

  if (pf_activeModalSlotId === null && pf_editingSlotId === null) {
    pf_previousBodyOverflow = document.body.style.overflow;
  }
  if (pf_activeModalSlotId === null) {
    pf_lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }

  pf_activeModalSlotId = slot.id;
  pf_populateModal(slot);

  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  pf_syncBodyOverflow();

  const closeBtn = document.getElementById('modal-close');
  if (closeBtn) closeBtn.focus();
}

function pf_closeProjectModal(restoreFocus = true) {
  const modal = document.getElementById('project-modal');
  if (!modal || pf_activeModalSlotId === null) return;

  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
  pf_activeModalSlotId = null;
  pf_syncBodyOverflow();

  if (restoreFocus && pf_lastFocusedElement && pf_lastFocusedElement.isConnected) {
    pf_lastFocusedElement.focus();
  }
  pf_lastFocusedElement = null;
}

function pf_clearSlotEditValidation() {
  const errEl = document.getElementById('slot-edit-error');
  if (errEl) {
    errEl.textContent = '';
    errEl.classList.add('hidden');
  }
  ['edit-slot-title', 'edit-slot-area', 'edit-slot-duration', 'edit-slot-min', 'edit-slot-max'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.removeAttribute('aria-invalid');
      el.removeAttribute('aria-describedby');
    }
  });
}

function pf_openSlotEditModal(slotId) {
  const modal = document.getElementById('slot-edit-modal');
  const slot = pf_getSlotById(slotId);
  if (!modal || !slot) return;

  pf_clearSlotEditValidation();

  const lang = pf_getLang();
  const titleInput = document.getElementById('edit-slot-title');
  const locInput = document.getElementById('edit-slot-location');
  const catSelect = document.getElementById('edit-slot-category');
  const areaInput = document.getElementById('edit-slot-area');
  const durInput = document.getElementById('edit-slot-duration');
  const energyInput = document.getElementById('edit-slot-energy');
  const minInput = document.getElementById('edit-slot-min');
  const maxInput = document.getElementById('edit-slot-max');
  const deleteBtn = document.getElementById('slot-edit-delete');

  if (titleInput) titleInput.value = pf_getLocalized(slot.title, lang);
  if (locInput) locInput.value = pf_getLocalized(slot.location, lang);
  if (catSelect) catSelect.value = PF_VALID_CATEGORIES.includes(slot.category) ? slot.category : 'new-build';
  if (areaInput) areaInput.value = String(slot.areaM2);
  if (durInput) durInput.value = String(slot.durationMonths);
  if (energyInput) energyInput.value = pf_getLocalized(slot.energyLabel, lang) || slot.energyClass || '';
  if (minInput) minInput.value = String(slot.minBudgetCzk);
  if (maxInput) maxInput.value = String(slot.maxBudgetCzk);
  if (deleteBtn) deleteBtn.classList.toggle('hidden', !slot.isCustomSlot);

  if (pf_activeModalSlotId === null && pf_editingSlotId === null) {
    pf_previousBodyOverflow = document.body.style.overflow;
  }
  pf_editLastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  pf_editingSlotId = slot.id;

  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  pf_syncBodyOverflow();

  if (titleInput) {
    window.requestAnimationFrame(() => titleInput.focus());
  }
}

function pf_closeSlotEditModal(restoreFocus = true) {
  const modal = document.getElementById('slot-edit-modal');
  if (!modal || pf_editingSlotId === null) return;

  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
  pf_editingSlotId = null;
  pf_syncBodyOverflow();

  if (restoreFocus && pf_editLastFocusedElement && pf_editLastFocusedElement.isConnected) {
    pf_editLastFocusedElement.focus();
  }
  pf_editLastFocusedElement = null;
}

function pf_createCardHtml(slot) {
  const lang = pf_getLang();
  const ui = pf_getUi();
  const areaUnit = typeof getAreaUnit === 'function' ? getAreaUnit() : (lang === 'ru' ? 'м²' : 'm²');
  const title = pf_getLocalized(slot.title, lang);
  const location = pf_getLocalized(slot.location, lang);
  const badge = pf_getLocalized(slot.categoryBadge, lang);
  const energyText = pf_getLocalized(slot.energyLabel, lang) || slot.energyClass;
  const customPhoto = pf_getCustomPhoto(slot.id);
  const imgSrc = customPhoto || slot.image;
  const budgetText = typeof formatRange === 'function'
    ? formatRange(slot.minBudgetCzk, slot.maxBudgetCzk)
    : `${slot.minBudgetCzk} – ${slot.maxBudgetCzk} Kč`;
  const slotChip = `${ui.slotWord} ${slot.slotNumber}`;
  const editLabel = pf_t('slot_edit_btn', ui.editSlot);
  const editHiddenClass = pf_photoManagerActive ? '' : ' hidden';

  const resetBtnHtml = customPhoto
    ? `<button type="button" class="btn-reset-photo" data-reset-slot="${pf_escapeHtml(slot.id)}">${pf_escapeHtml(ui.resetPhoto)}</button>`
    : '';

  const customBadgeHtml = customPhoto
    ? `<span class="slot-custom-badge">${pf_escapeHtml(ui.customBadge)}</span>`
    : '';

  const energySpecHtml = energyText ? `<span>${pf_escapeHtml(energyText)}</span>` : '';

  const overlayTabIndex = pf_photoManagerActive ? '0' : '-1';
  const overlayAriaHidden = String(!pf_photoManagerActive);

  return `
    <article class="project-card" data-slot-id="${pf_escapeHtml(slot.id)}">
      <div class="project-media">
        <img src="${pf_escapeHtml(imgSrc)}" alt="${pf_escapeHtml(title)}" width="1248" height="832" loading="lazy" decoding="async">
        <div class="project-slot-badges">
          <span class="slot-chip">${pf_escapeHtml(slotChip)}</span>
          <span class="slot-status">${pf_escapeHtml(badge)}</span>
          ${customBadgeHtml}
        </div>
        <div class="project-drop-overlay" role="button" tabindex="${overlayTabIndex}" aria-hidden="${overlayAriaHidden}" aria-label="${pf_escapeHtml(ui.uploadPhoto)} — ${pf_escapeHtml(slotChip)}">
          <div class="drop-overlay-inner">
            <span class="drop-overlay-prompt">${pf_escapeHtml(ui.dropPrompt)}</span>
            <span class="drop-overlay-spec">${pf_escapeHtml(ui.recommendedPrefix)} ${pf_escapeHtml(slot.recommendedSize)}</span>
            <code class="drop-overlay-path">${pf_escapeHtml(slot.image)}</code>
          </div>
        </div>
        <div class="project-photo-actions">
          <input type="file" accept="image/*" class="slot-file-input" data-slot-input="${pf_escapeHtml(slot.id)}" hidden>
          <button type="button" class="btn-upload-photo" data-upload-slot="${pf_escapeHtml(slot.id)}">${pf_escapeHtml(ui.uploadPhoto)}</button>
          <button type="button" class="btn-edit-slot${editHiddenClass}" data-edit-slot="${pf_escapeHtml(slot.id)}">${pf_escapeHtml(editLabel)}</button>
          ${resetBtnHtml}
        </div>
      </div>
      <div class="project-body">
        <div class="project-meta-row">
          <span class="project-location">${pf_escapeHtml(location)}</span>
          <span class="project-year">${pf_escapeHtml(slot.year)}</span>
        </div>
        <h3 class="project-title">${pf_escapeHtml(title)}</h3>
        <div class="project-specs-row">
          <span>${pf_escapeHtml(slot.areaM2)} ${pf_escapeHtml(areaUnit)}</span>
          <span>${pf_escapeHtml(slot.durationMonths)} ${pf_escapeHtml(ui.monthShort)}</span>
          ${energySpecHtml}
        </div>
        <div class="project-footer">
          <div class="project-budget">${pf_escapeHtml(budgetText)}</div>
          <button type="button" class="btn-view-project" data-open-modal="${pf_escapeHtml(slot.id)}">
            ${pf_escapeHtml(ui.viewProject)} <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

function pf_attachCardInteractions(card, slot) {
  const media = card.querySelector('.project-media');
  const fileInput = card.querySelector('.slot-file-input');
  const uploadBtn = card.querySelector('.btn-upload-photo');
  const editBtn = card.querySelector('.btn-edit-slot');
  const resetBtn = card.querySelector('.btn-reset-photo');
  const dropOverlay = card.querySelector('.project-drop-overlay');
  const viewBtn = card.querySelector('.btn-view-project');
  const titleEl = card.querySelector('.project-title');

  const triggerFilePicker = (event) => {
    if (event) event.stopPropagation();
    if (fileInput) fileInput.click();
  };

  if (fileInput) {
    fileInput.addEventListener('click', (event) => event.stopPropagation());
    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (file) pf_handleSlotPhotoUpload(slot, file);
      fileInput.value = '';
    });
  }

  if (uploadBtn) {
    uploadBtn.addEventListener('click', triggerFilePicker);
  }

  if (editBtn) {
    editBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      pf_openSlotEditModal(slot.id);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const ui = pf_getUi();
      pf_removeCustomPhoto(slot.id);
      renderPortfolio();
      pf_updateResetAllVisibility();
      if (pf_activeModalSlotId === slot.id) {
        const latest = pf_getSlotById(slot.id) || slot;
        pf_populateModal(latest);
      }
      pf_showPortfolioToast(`${ui.toastReset} ${slot.slotNumber}.`);
    });
  }

  if (dropOverlay) {
    dropOverlay.addEventListener('click', (event) => {
      if (pf_photoManagerActive) {
        triggerFilePicker(event);
      } else {
        event.stopPropagation();
        pf_openProjectModal(slot.id);
      }
    });
    dropOverlay.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (pf_photoManagerActive) {
          triggerFilePicker(event);
        } else {
          pf_openProjectModal(slot.id);
        }
      }
    });
  }

  if (viewBtn) {
    viewBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      pf_openProjectModal(slot.id);
    });
  }

  if (titleEl) {
    titleEl.style.cursor = 'pointer';
    titleEl.addEventListener('click', () => pf_openProjectModal(slot.id));
  }

  if (media) {
    media.addEventListener('click', (event) => {
      if (event.target.closest('.project-photo-actions')) return;
      if (pf_photoManagerActive) {
        triggerFilePicker(event);
      } else {
        pf_openProjectModal(slot.id);
      }
    });

    // Track drag nesting depth so entering child overlays doesn't flicker .drag-over off.
    let dragDepth = 0;

    media.addEventListener('dragenter', (event) => {
      event.preventDefault();
      dragDepth += 1;
      media.classList.add('drag-over');
    });

    media.addEventListener('dragover', (event) => {
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
      media.classList.add('drag-over');
    });

    media.addEventListener('dragleave', () => {
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) {
        media.classList.remove('drag-over');
      }
    });

    media.addEventListener('drop', (event) => {
      event.preventDefault();
      event.stopPropagation();
      dragDepth = 0;
      media.classList.remove('drag-over');

      const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
      pf_handleSlotPhotoUpload(slot, file);
    });
  }
}

export function renderPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  if (!grid) return;

  const allSlots = pf_getAllSlots();
  const filtered = pf_activeFilter === 'all'
    ? allSlots
    : allSlots.filter((slot) => slot.category === pf_activeFilter);

  if (!filtered.length) {
    const emptyMsg = pf_t('portfolio_empty_title', 'No projects in this category yet.');
    const resetLabel = pf_t('portfolio_empty_reset', 'Show all projects');
    grid.innerHTML = `
      <div class="portfolio-empty-state">
        <p>${pf_escapeHtml(emptyMsg)}</p>
        <button type="button" class="btn-outline btn-sm" data-reset-filter="all">${pf_escapeHtml(resetLabel)}</button>
      </div>
    `;
    const resetBtn = grid.querySelector('[data-reset-filter="all"]');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        pf_setActiveFilter('all');
        renderPortfolio();
      });
    }
    return;
  }

  grid.innerHTML = filtered.map((slot) => pf_createCardHtml(slot)).join('');

  grid.querySelectorAll('.project-card').forEach((card) => {
    const slotId = card.getAttribute('data-slot-id');
    const slot = allSlots.find((item) => item.id === slotId) || null;
    if (slot) pf_attachCardInteractions(card, slot);
  });
}

function pf_setActiveFilter(nextFilter) {
  pf_activeFilter = nextFilter;
  const filterWrap = document.getElementById('portfolio-filters');
  if (filterWrap) {
    filterWrap.querySelectorAll('[data-filter]').forEach((item) => {
      const isActive = (item.getAttribute('data-filter') || 'all') === nextFilter;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-selected', String(isActive));
    });
  }
}

function pf_wireFilters() {
  const filterWrap = document.getElementById('portfolio-filters');
  if (!filterWrap) return;

  const buttons = filterWrap.querySelectorAll('[data-filter]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextFilter = btn.getAttribute('data-filter') || 'all';
      pf_setActiveFilter(nextFilter);
      renderPortfolio();
    });
  });
}

function pf_addNewProjectSlot() {
  const ui = pf_getUi();
  const customSlots = pf_loadCustomSlots();
  const allSlots = pf_getAllSlots();

  let maxNum = PROJECT_SLOTS.length;
  allSlots.forEach((slot) => {
    const parsed = parseInt(String(slot.slotNumber), 10);
    if (Number.isFinite(parsed) && parsed > maxNum) {
      maxNum = parsed;
    }
  });

  const nextNum = maxNum + 1;
  const paddedNum = String(nextNum).padStart(2, '0');
  let newId = `custom-slot-${paddedNum}`;
  let suffix = 1;
  while (allSlots.some((slot) => slot.id === newId)) {
    newId = `custom-slot-${paddedNum}-${suffix}`;
    suffix += 1;
  }

  const newSlot = {
    id: newId,
    slotNumber: paddedNum,
    category: 'new-build',
    image: PF_DEFAULT_SLOT_IMAGE,
    areaM2: 150,
    minBudgetCzk: 6300000,
    maxBudgetCzk: 7800000,
    durationMonths: 12,
    energyClass: 'PENB A',
    year: new Date().getFullYear(),
    recommendedSize: '1600 × 1066 px',
    isCustomSlot: true,
    categoryBadge: { ...PF_CATEGORY_BADGES['new-build'] },
    title: {
      ru: `${PF_UI_COPY.ru.customDefaultTitle} ${paddedNum}`,
      cs: `${PF_UI_COPY.cs.customDefaultTitle} ${paddedNum}`,
      en: `${PF_UI_COPY.en.customDefaultTitle} ${paddedNum}`,
    },
    location: {
      ru: PF_UI_COPY.ru.customDefaultLocation,
      cs: PF_UI_COPY.cs.customDefaultLocation,
      en: PF_UI_COPY.en.customDefaultLocation,
    },
    description: {
      ru: PF_UI_COPY.ru.customDefaultDesc,
      cs: PF_UI_COPY.cs.customDefaultDesc,
      en: PF_UI_COPY.en.customDefaultDesc,
    },
    energyLabel: {
      ru: 'PENB A',
      cs: 'PENB A',
      en: 'PENB A',
    },
  };

  customSlots.push(newSlot);
  if (!pf_saveCustomSlots(customSlots)) {
    pf_showPortfolioToast(ui.toastStorageErr, true);
    return;
  }

  if (pf_activeFilter !== 'all' && pf_activeFilter !== 'new-build') {
    pf_setActiveFilter('all');
  }

  renderPortfolio();
  pf_showPortfolioToast(`${ui.toastSlotAdded} ${paddedNum}.`);
  pf_openSlotEditModal(newSlot.id);
}

function pf_exportPortfolioJson() {
  const ui = pf_getUi();
  const payload = {
    company: 'Vertex Renovace s.r.o.',
    ico: '29549639',
    exportedAt: new Date().toISOString(),
    currencyBase: 'CZK',
    slots: pf_getAllSlots().map((slot) => ({
      id: slot.id,
      slotNumber: slot.slotNumber,
      category: slot.category,
      image: typeof slot.image === 'string' && !slot.image.startsWith('data:')
        ? slot.image
        : `assets/projects/project-${slot.slotNumber}.jpg`,
      hasLocalCustomPhoto: Boolean(pf_getCustomPhoto(slot.id)),
      areaM2: slot.areaM2,
      durationMonths: slot.durationMonths,
      year: slot.year,
      energyClass: slot.energyClass,
      minBudgetCzk: slot.minBudgetCzk,
      maxBudgetCzk: slot.maxBudgetCzk,
      title: slot.title,
      location: slot.location,
      description: slot.description,
      energyLabel: slot.energyLabel,
      isCustomSlot: Boolean(slot.isCustomSlot),
    })),
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'vertex-renovace-portfolio.json';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);

  pf_showPortfolioToast(ui.toastExported);
}

function pf_wirePhotoManager() {
  const toggleBtn = document.getElementById('toggle-photo-manager');
  const resetAllBtn = document.getElementById('reset-all-photos');
  const addSlotBtn = document.getElementById('add-project-slot');
  const exportBtn = document.getElementById('export-portfolio-json');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      pf_photoManagerActive = !pf_photoManagerActive;
      pf_updatePhotoManagerControls();
    });
  }

  if (resetAllBtn) {
    resetAllBtn.addEventListener('click', () => {
      const ui = pf_getUi();
      pf_clearAllCustomPhotos();
      renderPortfolio();
      pf_updateResetAllVisibility();
      if (pf_activeModalSlotId) {
        const currentSlot = pf_getSlotById(pf_activeModalSlotId);
        if (currentSlot) pf_populateModal(currentSlot);
      }
      pf_showPortfolioToast(ui.toastResetAll);
    });
  }

  if (addSlotBtn) {
    addSlotBtn.addEventListener('click', pf_addNewProjectSlot);
  }

  if (exportBtn) {
    exportBtn.addEventListener('click', pf_exportPortfolioJson);
  }

  pf_updatePhotoManagerControls();
  pf_updateResetAllVisibility();
}

function pf_isDefaultPlaceholder(value, fieldKey, slotNumber) {
  return Object.values(PF_UI_COPY).some((copy) => {
    const base = copy[fieldKey];
    if (!base) return false;
    return value === base || value === `${base} ${slotNumber}`;
  });
}

function pf_wireSlotEditModal() {
  const modal = document.getElementById('slot-edit-modal');
  if (!modal) return;

  const form = document.getElementById('slot-edit-form');
  const closeBtn = document.getElementById('slot-edit-close');
  const cancelBtn = document.getElementById('slot-edit-cancel');
  const deleteBtn = document.getElementById('slot-edit-delete');
  const backdrop = modal.querySelector('.modal-backdrop');

  if (closeBtn) {
    closeBtn.addEventListener('click', () => pf_closeSlotEditModal(true));
  }
  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => pf_closeSlotEditModal(true));
  }
  if (deleteBtn) {
    deleteBtn.addEventListener('click', () => {
      if (!pf_editingSlotId) return;
      const targetSlot = pf_getSlotById(pf_editingSlotId);
      if (!targetSlot || !targetSlot.isCustomSlot) return;

      const lang = pf_getLang();
      const deletedTitle = pf_getLocalized(targetSlot.title, lang);
      const deletedId = targetSlot.id;

      const remaining = pf_loadCustomSlots().filter((item) => item.id !== deletedId);
      pf_saveCustomSlots(remaining);
      pf_removeCustomPhoto(deletedId);

      const overrides = pf_loadMetaOverrides();
      if (Object.prototype.hasOwnProperty.call(overrides, deletedId)) {
        delete overrides[deletedId];
        pf_saveMetaOverrides(overrides);
      }

      pf_closeSlotEditModal(false);
      if (pf_activeModalSlotId === deletedId) {
        pf_closeProjectModal(false);
      }
      renderPortfolio();
      pf_updateResetAllVisibility();
      pf_showPortfolioToast(`${pf_t('slot_deleted_toast', 'Slot deleted:')} ${deletedTitle}`);
    });
  }
  if (backdrop) {
    backdrop.addEventListener('click', () => pf_closeSlotEditModal(true));
  }
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      pf_closeSlotEditModal(true);
    }
  });

  if (form) {
    ['edit-slot-title', 'edit-slot-area', 'edit-slot-duration', 'edit-slot-min', 'edit-slot-max'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => {
          el.removeAttribute('aria-invalid');
          el.removeAttribute('aria-describedby');
          const errEl = document.getElementById('slot-edit-error');
          if (errEl && !errEl.classList.contains('hidden')) {
            errEl.textContent = '';
            errEl.classList.add('hidden');
          }
        });
      }
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!pf_editingSlotId) return;

      pf_clearSlotEditValidation();

      const ui = pf_getUi();
      const lang = pf_getLang();
      const titleInput = document.getElementById('edit-slot-title');
      const locInput = document.getElementById('edit-slot-location');
      const catSelect = document.getElementById('edit-slot-category');
      const areaInput = document.getElementById('edit-slot-area');
      const durInput = document.getElementById('edit-slot-duration');
      const energyInput = document.getElementById('edit-slot-energy');
      const minInput = document.getElementById('edit-slot-min');
      const maxInput = document.getElementById('edit-slot-max');
      const errEl = document.getElementById('slot-edit-error');

      const nextTitle = titleInput ? titleInput.value.trim() : '';
      const nextLocation = locInput ? locInput.value.trim() : '';
      const rawCategory = catSelect ? catSelect.value : 'new-build';
      const nextCategory = PF_VALID_CATEGORIES.includes(rawCategory) ? rawCategory : 'new-build';
      const nextArea = areaInput ? Number(areaInput.value) : NaN;
      const nextDuration = durInput ? Number(durInput.value) : NaN;
      const nextEnergy = energyInput ? energyInput.value.trim() : '';
      const nextMin = minInput ? Number(minInput.value) : NaN;
      const nextMax = maxInput ? Number(maxInput.value) : NaN;

      const invalidInputs = [];
      if (!nextTitle && titleInput) invalidInputs.push(titleInput);
      if ((!Number.isFinite(nextArea) || nextArea <= 0) && areaInput) invalidInputs.push(areaInput);
      if ((!Number.isFinite(nextDuration) || nextDuration <= 0) && durInput) invalidInputs.push(durInput);
      if ((!Number.isFinite(nextMin) || nextMin < 0) && minInput) invalidInputs.push(minInput);
      if ((!Number.isFinite(nextMax) || nextMax < nextMin) && maxInput) invalidInputs.push(maxInput);

      if (invalidInputs.length > 0) {
        invalidInputs.forEach((input) => {
          input.setAttribute('aria-invalid', 'true');
          if (errEl) input.setAttribute('aria-describedby', 'slot-edit-error');
        });
        if (errEl) {
          errEl.textContent = ui.toastEditInvalid;
          errEl.classList.remove('hidden');
        }
        invalidInputs[0].focus();
        pf_showPortfolioToast(ui.toastEditInvalid, true);
        return;
      }

      const customSlots = pf_loadCustomSlots();
      const customIdx = customSlots.findIndex((item) => item.id === pf_editingSlotId);
      const currentSlot = pf_getSlotById(pf_editingSlotId);
      if (!currentSlot) {
        pf_closeSlotEditModal(true);
        return;
      }

      const mergeLocalized = (existingField, nextVal, defaultKey) => {
        const merged = pf_normalizeLocalizedField(existingField);
        merged[lang] = nextVal;
        if (defaultKey) {
          ['ru', 'cs', 'en'].forEach((code) => {
            if (code !== lang && pf_isDefaultPlaceholder(merged[code], defaultKey, currentSlot.slotNumber)) {
              merged[code] = nextVal;
            }
          });
        }
        return merged;
      };

      const savedSlotId = pf_editingSlotId;

      if (customIdx !== -1) {
        const target = customSlots[customIdx];
        customSlots[customIdx] = {
          ...target,
          category: nextCategory,
          categoryBadge: { ...(PF_CATEGORY_BADGES[nextCategory] || target.categoryBadge) },
          areaM2: Math.round(nextArea),
          durationMonths: Math.round(nextDuration),
          minBudgetCzk: Math.round(nextMin),
          maxBudgetCzk: Math.round(nextMax),
          energyClass: nextEnergy || target.energyClass,
          title: mergeLocalized(target.title, nextTitle, 'customDefaultTitle'),
          location: mergeLocalized(target.location, nextLocation, 'customDefaultLocation'),
          energyLabel: mergeLocalized(target.energyLabel, nextEnergy, null),
        };
        if (!pf_saveCustomSlots(customSlots)) {
          pf_showPortfolioToast(ui.toastStorageErr, true);
          return;
        }
      } else {
        const overrides = pf_loadMetaOverrides();
        const prev = overrides[savedSlotId] && typeof overrides[savedSlotId] === 'object' ? overrides[savedSlotId] : {};
        overrides[savedSlotId] = {
          ...prev,
          category: nextCategory,
          areaM2: Math.round(nextArea),
          durationMonths: Math.round(nextDuration),
          minBudgetCzk: Math.round(nextMin),
          maxBudgetCzk: Math.round(nextMax),
          energyClass: nextEnergy || currentSlot.energyClass,
          title: mergeLocalized(prev.title || currentSlot.title, nextTitle, null),
          location: mergeLocalized(prev.location || currentSlot.location, nextLocation, null),
          energyLabel: mergeLocalized(prev.energyLabel || currentSlot.energyLabel, nextEnergy, null),
        };
        if (!pf_saveMetaOverrides(overrides)) {
          pf_showPortfolioToast(ui.toastStorageErr, true);
          return;
        }
      }

      pf_closeSlotEditModal(true);
      renderPortfolio();
      if (pf_activeModalSlotId === savedSlotId) {
        const updatedSlot = pf_getSlotById(savedSlotId);
        if (updatedSlot) pf_populateModal(updatedSlot);
      }
      pf_showPortfolioToast(`${ui.toastMetaSaved} ${nextTitle}`);
    });
  }
}

function pf_syncBaState() {
  const stage = document.getElementById('ba-stage');
  const range = document.getElementById('ba-range');
  const beforeImg = document.getElementById('ba-before-img');
  const afterImg = document.getElementById('ba-after-img');
  const resetBtn = document.getElementById('ba-reset');

  if (stage && range) {
    const val = Math.min(100, Math.max(0, Number(range.value) || 50));
    stage.style.setProperty('--ba-pos', `${val}%`);
  }

  const savedBefore = pf_readStorageItem(PF_BA_BEFORE_KEY);
  const savedAfter = pf_readStorageItem(PF_BA_AFTER_KEY);

  if (beforeImg) {
    beforeImg.src = savedBefore || PF_BA_DEFAULT_BEFORE;
  }
  if (afterImg) {
    afterImg.src = savedAfter || PF_BA_DEFAULT_AFTER;
  }
  if (resetBtn) {
    resetBtn.classList.toggle('hidden', !savedBefore && !savedAfter);
  }
}

function pf_wireBeforeAfter() {
  const block = document.getElementById('ba-compare-block');
  if (!block) return;

  const stage = document.getElementById('ba-stage');
  const range = document.getElementById('ba-range');
  const beforeImg = document.getElementById('ba-before-img');
  const afterImg = document.getElementById('ba-after-img');
  const uploadBeforeBtn = document.getElementById('ba-upload-before');
  const uploadAfterBtn = document.getElementById('ba-upload-after');
  const fileBefore = document.getElementById('ba-file-before');
  const fileAfter = document.getElementById('ba-file-after');
  const resetBtn = document.getElementById('ba-reset');

  if (range && stage) {
    range.addEventListener('input', () => {
      const val = Math.min(100, Math.max(0, Number(range.value)));
      stage.style.setProperty('--ba-pos', `${val}%`);
    });
  }

  const handleBaUpload = async(file, storageKey, targetImg, toastKey) => {
    const ui = pf_getUi();
    if (!file || !file.type || !file.type.startsWith('image/')) {
      pf_showPortfolioToast(ui.toastBadType, true);
      return;
    }
    try {
      const compressed = await pf_compressImageFile(file);
      if (!pf_writeStorageItem(storageKey, compressed)) {
        pf_showPortfolioToast(ui.toastStorageErr, true);
        return;
      }
      if (targetImg) targetImg.src = compressed;
      if (resetBtn) resetBtn.classList.remove('hidden');
      pf_showPortfolioToast(ui[toastKey]);
    } catch {
      pf_showPortfolioToast(ui.toastBadType, true);
    }
  };

  if (uploadBeforeBtn && fileBefore) {
    uploadBeforeBtn.addEventListener('click', () => fileBefore.click());
    fileBefore.addEventListener('change', () => {
      const file = fileBefore.files && fileBefore.files[0];
      if (file) handleBaUpload(file, PF_BA_BEFORE_KEY, beforeImg, 'toastBaSavedBefore');
      fileBefore.value = '';
    });
  }

  if (uploadAfterBtn && fileAfter) {
    uploadAfterBtn.addEventListener('click', () => fileAfter.click());
    fileAfter.addEventListener('change', () => {
      const file = fileAfter.files && fileAfter.files[0];
      if (file) handleBaUpload(file, PF_BA_AFTER_KEY, afterImg, 'toastBaSavedAfter');
      fileAfter.value = '';
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const ui = pf_getUi();
      pf_removeStorageItem(PF_BA_BEFORE_KEY);
      pf_removeStorageItem(PF_BA_AFTER_KEY);
      if (beforeImg) beforeImg.src = PF_BA_DEFAULT_BEFORE;
      if (afterImg) afterImg.src = PF_BA_DEFAULT_AFTER;
      resetBtn.classList.add('hidden');
      pf_showPortfolioToast(ui.toastBaReset);
    });
  }

  pf_syncBaState();
}

function pf_wireModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  const closeBtn = document.getElementById('modal-close');
  const backdrop = modal.querySelector('.modal-backdrop');
  const ctaBtn = document.getElementById('modal-cta');

  if (closeBtn) {
    closeBtn.addEventListener('click', () => pf_closeProjectModal(true));
  }
  if (backdrop) {
    backdrop.addEventListener('click', () => pf_closeProjectModal(true));
  }
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      pf_closeProjectModal(true);
    }
  });

  if (ctaBtn) {
    ctaBtn.addEventListener('click', (event) => {
      event.preventDefault();
      const slot = pf_activeModalSlotId ? pf_getSlotById(pf_activeModalSlotId) : null;
      const lang = pf_getLang();
      const ui = pf_getUi();

      pf_closeProjectModal(false);

      if (slot) {
        const serviceSelect = document.getElementById('contact-service');
        if (serviceSelect) {
          const serviceMap = {
            'new-build': 'turnkey',
            'in-progress': 'shell',
            renovation: 'renovation',
          };
          const mappedValue = serviceMap[slot.category];
          if (mappedValue && serviceSelect.querySelector(`option[value="${mappedValue}"]`)) {
            serviceSelect.value = mappedValue;
          }
        }

        const msgField = document.getElementById('contact-message');
        if (msgField) {
          const unit = typeof getAreaUnit === 'function' ? getAreaUnit() : 'm²';
          const refTitle = `${pf_getLocalized(slot.title, lang)} (${slot.areaM2} ${unit})`;
          const refLine = `${ui.modalRefPrefix} ${refTitle}.`;
          const currentVal = msgField.value.trim();
          const allSlots = pf_getAllSlots();
          const alreadyPrefilledByModal = allSlots.some((item) =>
            Object.values(PF_UI_COPY).some((copy) =>
              currentVal.startsWith(`${copy.modalRefPrefix} ${pf_getLocalized(item.title, lang)}`) ||
              currentVal.startsWith(`${copy.modalRefPrefix} ${item.title?.ru || ''}`) ||
              currentVal.startsWith(`${copy.modalRefPrefix} ${item.title?.cs || ''}`) ||
              currentVal.startsWith(`${copy.modalRefPrefix} ${item.title?.en || ''}`),
            ),
          );
          if (!currentVal || alreadyPrefilledByModal) {
            msgField.value = refLine;
          }
        }
      }

      const contactSection = document.getElementById('contact-section');
      if (contactSection) {
        const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        contactSection.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      }
    });
  }
}

export function initPortfolio() {
  if (pf_initialized) {
    pf_updatePhotoManagerControls();
    pf_updateResetAllVisibility();
    pf_syncBaState();
    renderPortfolio();
    return;
  }
  pf_initialized = true;

  pf_wireFilters();
  pf_wirePhotoManager();
  pf_wireBeforeAfter();
  pf_wireSlotEditModal();
  pf_wireModal();
  renderPortfolio();

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (pf_editingSlotId !== null) {
        pf_closeSlotEditModal(true);
      } else if (pf_activeModalSlotId !== null) {
        pf_closeProjectModal(true);
      }
    } else if (event.key === 'Tab') {
      if (pf_editingSlotId !== null) {
        pf_trapModalFocus(event, document.getElementById('slot-edit-modal'));
      } else if (pf_activeModalSlotId !== null) {
        pf_trapModalFocus(event, document.getElementById('project-modal'));
      }
    }
  });

  window.addEventListener('vertex:localechange', () => {
    pf_updatePhotoManagerControls();
    renderPortfolio();
    if (pf_activeModalSlotId) {
      const slot = pf_getSlotById(pf_activeModalSlotId);
      if (slot) pf_populateModal(slot);
    }
  });
}
