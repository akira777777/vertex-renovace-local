import { state, formatMoney, formatRange, getAreaUnit, t } from './i18n.js';

const CALC_MIN_AREA = 40;
const CALC_MAX_AREA = 350;
const CALC_DEFAULT_AREA = 130;
const CALC_MAX_COMPARE = 3;
const CALC_COMPARE_STORAGE_KEY = 'vertex_compare_v2';

const CALC_COLORS = {
  shell: '#C6A15A',
  engineering: '#8E8B84',
  interior: '#A89878',
  exterior: '#8C7344',
  project: '#5C5852',
};

const CALC_WALL_MULTIPLIERS = {
  ceramic: 1.0,
  ytong: 0.97,
  monolith: 1.08,
};

const CALC_PLOT_OPTIONS = {
  flat: { id: 'plot-flat', shellFactor: 1.0, extraMinCzk: 0, extraMaxCzk: 0, extraMonths: 0 },
  slope: { id: 'plot-slope', shellFactor: 1.09, extraMinCzk: 0, extraMaxCzk: 0, extraMonths: 0 },
  demolition: { id: 'plot-demolition', shellFactor: 1.0, extraMinCzk: 220000, extraMaxCzk: 420000, extraMonths: 1 },
};

const CALC_WALL_BTN_IDS = {
  ceramic: 'wall-ceramic',
  ytong: 'wall-ytong',
  monolith: 'wall-monolith',
};

const CALC_TIERS = {
  'new-build': [
    {
      id: 'shell',
      minPerM2: 19000,
      maxPerM2: 27000,
      minMonths: 5,
      maxMonths: 7,
      shares: { shell: 78, engineering: 12, interior: 0, exterior: 0, project: 10 },
      title: {
        ru: 'Коробка (Hrubá stavba)',
        cs: 'Hrubá stavba',
        en: 'Structural Shell',
      },
      desc: {
        ru: 'Плита, стены, перекрытия, кровля',
        cs: 'Deska, zdivo, stropy, krov a krytina',
        en: 'Slab, masonry, floor decks & roof',
      },
    },
    {
      id: 'finish_ready',
      minPerM2: 33000,
      maxPerM2: 42000,
      minMonths: 8,
      maxMonths: 10,
      shares: { shell: 55, engineering: 25, interior: 12, exterior: 0, project: 8 },
      title: {
        ru: 'Под отделку (K dokončení)',
        cs: 'Stavba k dokončení',
        en: 'Ready for Finishes',
      },
      desc: {
        ru: 'Закрытый контур, окна, сети, стяжки',
        cs: 'Okna, fasáda, hrubé rozvody a potěry',
        en: 'Airtight shell, windows, rough MEP & screeds',
      },
    },
    {
      id: 'standard',
      minPerM2: 42000,
      maxPerM2: 52000,
      minMonths: 10,
      maxMonths: 13,
      shares: { shell: 45, engineering: 20, interior: 18, exterior: 10, project: 7 },
      title: {
        ru: 'Под ключ\u00a0— Standard',
        cs: 'Dům na klíč Standard',
        en: 'Turnkey Standard',
      },
      desc: {
        ru: 'Полный цикл, готов к заселению',
        cs: 'Kompletní provedení včetně interiérů',
        en: 'Complete build ready to move in',
      },
    },
    {
      id: 'comfort',
      minPerM2: 52000,
      maxPerM2: 65000,
      minMonths: 11,
      maxMonths: 14,
      shares: { shell: 43, engineering: 23, interior: 18, exterior: 9, project: 7 },
      title: {
        ru: 'Komfort PENB A',
        cs: 'Komfort PENB A',
        en: 'Comfort PENB A',
      },
      desc: {
        ru: 'Тёплый контур, насос, рекуперация',
        cs: 'Nízkoenergetický standard PENB A',
        en: 'Low-energy envelope, heat pump & HRV',
      },
    },
    {
      id: 'passive',
      minPerM2: 65000,
      maxPerM2: 80000,
      minMonths: 13,
      maxMonths: 16,
      shares: { shell: 41, engineering: 26, interior: 17, exterior: 9, project: 7 },
      title: {
        ru: 'Premium\u00a0/ Pasivní',
        cs: 'Premium\u00a0/ Pasivní',
        en: 'Premium\u00a0/ Passive',
      },
      desc: {
        ru: 'Пассивный дом, FVE, умный дом',
        cs: 'Pasivní standard, blower-door a FVE',
        en: 'Passive spec, blower-door & smart home',
      },
    },
  ],
  renovation: [
    {
      id: 'cosmetic',
      minPerM2: 3500,
      maxPerM2: 7000,
      minMonths: 1,
      maxMonths: 2,
      shares: { shell: 8, engineering: 10, interior: 75, exterior: 0, project: 7 },
      title: {
        ru: 'Косметическая обнова',
        cs: 'Kosmetická obnova',
        en: 'Cosmetic Refresh',
      },
      desc: {
        ru: 'Покраска, полы, свет без сноса',
        cs: 'Malby, podlahy a drobné opravy',
        en: 'Painting, flooring & light updates',
      },
    },
    {
      id: 'medium',
      minPerM2: 8500,
      maxPerM2: 14500,
      minMonths: 2,
      maxMonths: 4,
      shares: { shell: 20, engineering: 26, interior: 46, exterior: 0, project: 8 },
      title: {
        ru: 'Средняя реконструкция',
        cs: 'Střední rekonstrukce',
        en: 'Mid-Level Renovation',
      },
      desc: {
        ru: 'Обновление сетей, санузлов и отделки',
        cs: 'Částečné rozvody, koupelna, povrchy',
        en: 'Targeted MEP, baths & fresh finishes',
      },
    },
    {
      id: 'complete',
      minPerM2: 16000,
      maxPerM2: 30000,
      minMonths: 4,
      maxMonths: 7,
      shares: { shell: 28, engineering: 28, interior: 32, exterior: 5, project: 7 },
      title: {
        ru: 'Полная реконструкция',
        cs: 'Kompletní rekonstrukce',
        en: 'Complete Renovation',
      },
      desc: {
        ru: 'Перепланировка, все сети и отделка',
        cs: 'Nové dispozice, rozvody a interiér',
        en: 'Full gut, new layout, MEP & finishes',
      },
    },
    {
      id: 'heavy',
      minPerM2: 24000,
      maxPerM2: 38000,
      minMonths: 6,
      maxMonths: 10,
      shares: { shell: 38, engineering: 25, interior: 24, exterior: 6, project: 7 },
      title: {
        ru: 'Капитальная\u00a0/ сложная',
        cs: 'Náročná rekonstrukce',
        en: 'Heavy Structural',
      },
      desc: {
        ru: 'Усиление конструкций, кровля, пристройки',
        cs: 'Statika, hydroizolace, krov a přístavby',
        en: 'Structural steel, waterproofing & roof',
      },
    },
  ],
};

const CALC_ADDONS = {
  project: {
    checkboxId: 'addon-project',
    priceId: 'addon-project-price',
    bucket: 'project',
    rates: {
      'new-build': { min: 160000, max: 380000, extraMinMonths: 1, extraMaxMonths: 2 },
      renovation: { min: 65000, max: 180000, extraMinMonths: 0, extraMaxMonths: 1 },
    },
  },
  utilities: {
    checkboxId: 'addon-utilities',
    priceId: 'addon-utilities-price',
    bucket: 'engineering',
    rates: {
      'new-build': { min: 180000, max: 400000, extraMinMonths: 0, extraMaxMonths: 1 },
      renovation: { min: 180000, max: 400000, extraMinMonths: 0, extraMaxMonths: 1 },
    },
  },
  energy: {
    checkboxId: 'addon-energy',
    priceId: 'addon-energy-price',
    bucket: 'engineering',
    rates: {
      'new-build': { min: 320000, max: 580000, extraMinMonths: 0, extraMaxMonths: 1 },
      renovation: { min: 320000, max: 580000, extraMinMonths: 0, extraMaxMonths: 1 },
    },
  },
  exterior: {
    checkboxId: 'addon-exterior',
    priceId: 'addon-exterior-price',
    bucket: 'exterior',
    rates: {
      'new-build': { min: 250000, max: 600000, extraMinMonths: 0, extraMaxMonths: 1 },
      renovation: { min: 250000, max: 600000, extraMinMonths: 0, extraMaxMonths: 1 },
    },
  },
};

const CALC_TEXT = {
  ru: {
    monthsUnit: 'мес.',
    yearsUnit: 'лет',
    perMonthSuffix: '/мес.',
    vatNote: 'В расчёт включена сниженная ставка DPH 12 % для жилых домов до 350 м². Не включены: земельный участок, кухня и отдельная мебель, административные пошлины.',
    breakdownAria: 'Структура бюджета по этапам строительства',
    bucketsNew: {
      shell: 'Фундамент и коробка',
      engineering: 'Инженерные системы (TZB)',
      interior: 'Чистовая отделка',
      exterior: 'Участок и наружные работы',
      project: 'Проект и технадзор',
    },
    bucketsReno: {
      shell: 'Демонтаж и конструктив',
      engineering: 'Инженерные системы (TZB)',
      interior: 'Чистовая отделка',
      exterior: 'Фасад и наружные работы',
      project: 'Проект и надзор',
    },
    addonsLabel: {
      project: 'Проект и инжиниринг',
      utilities: 'Инженерные подключения',
      energy: 'Тепловой насос + ФВЭ',
      exterior: 'Благоустройство участка',
    },
    modeLabel: {
      'new-build': 'Строительство дома',
      renovation: 'Реконструкция',
    },
    plotLabel: {
      flat: 'Ровный участок',
      slope: 'Участок с уклоном (+9%)',
      demolition: 'Со сносом объекта',
    },
    wallLabel: {
      ceramic: 'Porotherm Profi (1.00×)',
      ytong: 'Ytong Lambda (0.97×)',
      monolith: 'Монолит + клинкер (1.08×)',
    },
    nzuEligibleHint: 'Ориентир программы Nová zelená úsporám 2026',
    nzuUnavailableHint: 'Доступно для PENB A / FVE',
    compareRemove: 'Удалить',
    comparePerM2: 'За м²',
    compareNzu: 'NZÚ',
    compareMortgage: 'Ипотека',
    compareTerm: 'Срок',
    compareNone: '—',
    estRefLabel: 'Номер расчёта',
    estDateLabel: 'Дата',
    estSpecHeading: 'Выбранные параметры',
    estScheduleHeading: (count) => {
      const word = count === 1 ? 'этап' : (count >= 2 && count <= 4 ? 'этапа' : 'этапов');
      return `График поэтапного финансирования (${count} ${word})`;
    },
    estColStage: 'Этап',
    estColShare: 'Доля',
    estColAmount: 'Ориентир суммы',
    estRowMode: 'Тип проекта',
    estRowTier: 'Стандарт исполнения',
    estRowArea: 'Полезная площадь',
    estRowPlot: 'Состояние участка',
    estRowWall: 'Технология стен',
    estRowAddons: 'Дополнительные пакеты',
    estRowDuration: 'Ориентировочный срок',
    estRowPerM2: 'Эффективная цена',
    estRowReserve: 'Рекомендуемый резерв (10 %)',
    estRowTotal: 'Итоговый ориентир (с DPH 12 %)',
    estRowNzu: 'Ориентир дотации NZÚ 2026',
    estRowMortgage: 'Ипотека (среднее значение)',
    estNoAddons: 'Не выбраны',
    estDisclaimer: 'Документ носит предварительный информационный характер и не является публичной офертой. Итоговая цена фиксируется в договоре подряда (smlouva o dílo) на основании детального položkový rozpočet. Ставка DPH 12 % применима к жилым объектам площадью до 350 м².',
    summaryTitle: 'Расчёт из калькулятора',
    summaryLine: ({ mode, tier, area, unit, plot, wall, addons, range, duration, reserve, nzu, mortgage }) => {
      const techPart = wall ? `\nСтены: ${wall}` : '';
      const addonsPart = addons.length ? `\nОпции: ${addons.join(', ')}` : '';
      const nzuPart = nzu ? `\nNZÚ 2026 (ориентир): ${nzu}` : '';
      const mortPart = mortgage ? `\nИпотека: ${mortgage}` : '';
      return `${mode} · ${tier} · ${area} ${unit}\nУчасток: ${plot}${techPart}${addonsPart}\nОриентир бюджета: ${range} (с DPH 12 %)\nРезерв 10 %: ${reserve} · Срок: ${duration}${nzuPart}${mortPart}`;
    },
    summaryBanner: ({ mode, tier, area, unit, range }) =>
      `Расчёт перенесён: ${mode} · ${tier} · ${area} ${unit} — ${range}`,
  },
  cs: {
    monthsUnit: 'měs.',
    yearsUnit: 'let',
    perMonthSuffix: '/měs.',
    vatNote: 'V odhadu je zahrnuta snížená sazba DPH 12 % pro rodinné domy do 350 m². Nezahrnuje pozemek, kuchyňskou linku, volný nábytek ani správní poplatky.',
    breakdownAria: 'Struktura rozpočtu po etapách stavby',
    bucketsNew: {
      shell: 'Základová deska a hrubá stavba',
      engineering: 'Rozvody a technologie (TZB)',
      interior: 'Dokončovací práce a interiér',
      exterior: 'Venkovní úpravy a pozemek',
      project: 'Projekt a dozor',
    },
    bucketsReno: {
      shell: 'Bourání a konstrukční práce',
      engineering: 'Rozvody a technologie (TZB)',
      interior: 'Dokončovací práce a interiér',
      exterior: 'Fasáda a venkovní práce',
      project: 'Projekt a dozor',
    },
    addonsLabel: {
      project: 'Projekt a inženýring',
      utilities: 'Inženýrské přípojky',
      energy: 'Tepelné čerpadlo + FVE',
      exterior: 'Venkovní úpravy',
    },
    modeLabel: {
      'new-build': 'Novostavba domu',
      renovation: 'Rekonstrukce',
    },
    plotLabel: {
      flat: 'Rovný pozemek',
      slope: 'Svažitý pozemek (+9%)',
      demolition: 'S demolicí objektu',
    },
    wallLabel: {
      ceramic: 'Porotherm Profi (1.00×)',
      ytong: 'Ytong Lambda (0.97×)',
      monolith: 'Monolit + klinker (1.08×)',
    },
    nzuEligibleHint: 'Odhad programu Nová zelená úsporám 2026',
    nzuUnavailableHint: 'Dostupné pro PENB A / FVE',
    compareRemove: 'Odstranit',
    comparePerM2: 'Za m²',
    compareNzu: 'NZÚ',
    compareMortgage: 'Hypotéka',
    compareTerm: 'Termín',
    compareNone: '—',
    estRefLabel: 'Číslo odhadu',
    estDateLabel: 'Datum',
    estSpecHeading: 'Zvolené parametry',
    estScheduleHeading: (count) => {
      const word = count === 1 ? 'etapa' : (count >= 2 && count <= 4 ? 'etapy' : 'etap');
      return `Etapový platební harmonogram (${count} ${word})`;
    },
    estColStage: 'Etapa',
    estColShare: 'Podíl',
    estColAmount: 'Orientační částka',
    estRowMode: 'Typ zakázky',
    estRowTier: 'Standard provedení',
    estRowArea: 'Užitná plocha',
    estRowPlot: 'Stav pozemku',
    estRowWall: 'Technologie zdiva',
    estRowAddons: 'Volitelné balíčky',
    estRowDuration: 'Orientační doba',
    estRowPerM2: 'Efektivní cena za m²',
    estRowReserve: 'Doporučená rezerva (10 %)',
    estRowTotal: 'Celkový odhad (vč. DPH 12 %)',
    estRowNzu: 'Odhad dotace NZÚ 2026',
    estRowMortgage: 'Hypotéka (střední hodnota)',
    estNoAddons: 'Nezvoleno',
    estDisclaimer: 'Tento dokument má orientační informativní charakter a nepředstavuje závaznou nabídku. Konečná cena je stanovena ve smlouvě o dílo na základě detailního položkového rozpočtu. Sazba DPH 12 % platí pro obytné stavby do 350 m².',
    summaryTitle: 'Přenesený odhad z kalkulačky',
    summaryLine: ({ mode, tier, area, unit, plot, wall, addons, range, duration, reserve, nzu, mortgage }) => {
      const techPart = wall ? `\nZdivo: ${wall}` : '';
      const addonsPart = addons.length ? `\nBalíčky: ${addons.join(', ')}` : '';
      const nzuPart = nzu ? `\nNZÚ 2026 (odhad): ${nzu}` : '';
      const mortPart = mortgage ? `\nHypotéka: ${mortgage}` : '';
      return `${mode} · ${tier} · ${area} ${unit}\nPozemek: ${plot}${techPart}${addonsPart}\nOdhad rozpočtu: ${range} (vč. DPH 12 %)\nRezerva 10 %: ${reserve} · Doba: ${duration}${nzuPart}${mortPart}`;
    },
    summaryBanner: ({ mode, tier, area, unit, range }) =>
      `Přenesený odhad: ${mode} · ${tier} · ${area} ${unit} — ${range}`,
  },
  en: {
    monthsUnit: 'mo',
    yearsUnit: 'yr',
    perMonthSuffix: '/mo',
    vatNote: 'Includes reduced 12% residential VAT (DPH 12 %) for houses up to 350 m². Excludes land plot, kitchen cabinetry, loose furniture, and municipal permit fees.',
    breakdownAria: 'Estimated budget breakdown by construction stage',
    bucketsNew: {
      shell: 'Foundation & structural shell',
      engineering: 'Mechanical & electrical (MEP)',
      interior: 'Interior finishes',
      exterior: 'Site & exterior works',
      project: 'Design & supervision',
    },
    bucketsReno: {
      shell: 'Strip-out & structure',
      engineering: 'Mechanical & electrical (MEP)',
      interior: 'Interior finishes',
      exterior: 'Façade & exterior works',
      project: 'Design & supervision',
    },
    addonsLabel: {
      project: 'Design & Permitting',
      utilities: 'Utility Connections',
      energy: 'Heat Pump + Solar PV',
      exterior: 'Exterior & Landscaping',
    },
    modeLabel: {
      'new-build': 'New home build',
      renovation: 'Renovation',
    },
    plotLabel: {
      flat: 'Flat plot',
      slope: 'Sloped plot (+9%)',
      demolition: 'With demolition',
    },
    wallLabel: {
      ceramic: 'Porotherm Profi (1.00×)',
      ytong: 'Ytong Lambda (0.97×)',
      monolith: 'Monolith + clinker (1.08×)',
    },
    nzuEligibleHint: 'Estimated Nová zelená úsporám 2026 grant',
    nzuUnavailableHint: 'Available for PENB A / Solar PV',
    compareRemove: 'Remove',
    comparePerM2: 'Per m²',
    compareNzu: 'NZÚ',
    compareMortgage: 'Mortgage',
    compareTerm: 'Term',
    compareNone: '—',
    estRefLabel: 'Reference',
    estDateLabel: 'Date',
    estSpecHeading: 'Selected specification',
    estScheduleHeading: (count) => `Stage payment schedule (${count} ${count === 1 ? 'stage' : 'stages'})`,
    estColStage: 'Stage',
    estColShare: 'Share',
    estColAmount: 'Estimated range',
    estRowMode: 'Project type',
    estRowTier: 'Specification tier',
    estRowArea: 'Usable floor area',
    estRowPlot: 'Plot condition',
    estRowWall: 'Wall technology',
    estRowAddons: 'Optional packages',
    estRowDuration: 'Estimated timeline',
    estRowPerM2: 'Effective cost per m²',
    estRowReserve: 'Recommended reserve (10%)',
    estRowTotal: 'Total estimate (incl. 12% VAT)',
    estRowNzu: 'Est. NZÚ 2026 grant',
    estRowMortgage: 'Mortgage (midpoint)',
    estNoAddons: 'None selected',
    estDisclaimer: 'This sheet is a preliminary estimate for planning purposes only and does not constitute a binding offer. Final fixed pricing is agreed in the construction contract (smlouva o dílo) based on an itemized bill of quantities. The 12% VAT rate applies to residences up to 350 m².',
    summaryTitle: 'Transferred calculator estimate',
    summaryLine: ({ mode, tier, area, unit, plot, wall, addons, range, duration, reserve, nzu, mortgage }) => {
      const techPart = wall ? `\nWalls: ${wall}` : '';
      const addonsPart = addons.length ? `\nAdd-ons: ${addons.join(', ')}` : '';
      const nzuPart = nzu ? `\nNZÚ 2026 (est.): ${nzu}` : '';
      const mortPart = mortgage ? `\nMortgage: ${mortgage}` : '';
      return `${mode} · ${tier} · ${area} ${unit}\nPlot: ${plot}${techPart}${addonsPart}\nProjected budget: ${range} (incl. 12% VAT)\n10% reserve: ${reserve} · Timeline: ${duration}${nzuPart}${mortPart}`;
    },
    summaryBanner: ({ mode, tier, area, unit, range }) =>
      `Estimate attached: ${mode} · ${tier} · ${area} ${unit} — ${range}`,
  },
};

const calc_state = {
  mode: 'new-build',
  area: CALC_DEFAULT_AREA,
  plot: 'flat',
  wall: 'ceramic',
  selectedTier: {
    'new-build': 'standard',
    renovation: 'complete',
  },
  mortgageOpen: false,
  mortgage: {
    ltv: 80,
    years: 25,
    rate: 4.3,
  },
  hasAppliedSummary: false,
  estModalOpen: false,
  estLastFocused: null,
  estPrevBodyOverflow: '',
  shareTimer: null,
  initialized: false,
};

let calc_compareItems = [];

function calc_scrollBehavior() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth';
}

function calc_trapModalFocus(event, modal) {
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

function calc_getText() {
  return CALC_TEXT[state.lang] || CALC_TEXT.ru;
}

function calc_esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function calc_clampArea(value) {
  if (value === null || value === undefined || String(value).trim() === '') return CALC_DEFAULT_AREA;
  const num = Number(value);
  if (!Number.isFinite(num)) return CALC_DEFAULT_AREA;
  return Math.min(CALC_MAX_AREA, Math.max(CALC_MIN_AREA, Math.round(num)));
}

function calc_getActiveTier(mode = calc_state.mode, tierId = null) {
  const list = CALC_TIERS[mode] || CALC_TIERS['new-build'];
  const targetId = tierId || calc_state.selectedTier[mode];
  return list.find((item) => item.id === targetId) || list[0];
}

function calc_getSelectedAddonKeys() {
  if (typeof document === 'undefined') return [];
  return Object.keys(CALC_ADDONS).filter((key) => {
    const el = document.getElementById(CALC_ADDONS[key].checkboxId);
    return Boolean(el && el.checked);
  });
}

function calc_readCompareStorage() {
  try {
    const raw = window.localStorage.getItem(CALC_COMPARE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, CALC_MAX_COMPARE) : [];
  } catch {
    return [];
  }
}

function calc_writeCompareStorage() {
  try {
    if (calc_compareItems.length === 0) {
      window.localStorage.removeItem(CALC_COMPARE_STORAGE_KEY);
    } else {
      window.localStorage.setItem(CALC_COMPARE_STORAGE_KEY, JSON.stringify(calc_compareItems));
    }
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

function calc_computeMortgage(midTotalCzk, ltv = calc_state.mortgage.ltv, years = calc_state.mortgage.years, annualRate = calc_state.mortgage.rate) {
  const safeMid = Math.max(0, Number(midTotalCzk) || 0);
  const loan = safeMid * (ltv / 100);
  const r = (annualRate / 100) / 12;
  const n = years * 12;
  const monthly = n > 0
    ? (r > 0 ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n)
    : 0;

  const totalRounded = Math.round(safeMid);
  const loanCzk = Math.round(loan);
  const equityCzk = Math.max(0, totalRounded - loanCzk);

  return {
    loanCzk,
    equityCzk,
    monthlyCzk: Math.round(monthly),
  };
}

function calc_computeNzu(mode, tierId, selectedAddons) {
  const hasEnergy = selectedAddons.includes('energy');
  if (mode === 'new-build') {
    if (tierId === 'passive') return { min: 420000, max: 535000 };
    if (tierId === 'comfort' || hasEnergy) return { min: 220000, max: 380000 };
    return { min: 0, max: 0 };
  }
  if ((tierId === 'heavy' || tierId === 'complete') && hasEnergy) {
    return { min: 280000, max: 550000 };
  }
  if (tierId === 'medium' && hasEnergy) {
    return { min: 160000, max: 260000 };
  }
  return { min: 0, max: 0 };
}

function calc_allocateIntegerPercentages(items) {
  const total = items.reduce((sum, item) => sum + item.mid, 0);
  if (total <= 0) return items.map((item) => ({ ...item, pct: 0 }));

  const exact = items.map((item, idx) => {
    const raw = (item.mid / total) * 100;
    const floor = Math.floor(raw);
    return { idx, floor, rem: raw - floor };
  });

  const remaining = 100 - exact.reduce((sum, e) => sum + e.floor, 0);
  exact.sort((a, b) => b.rem - a.rem);
  for (let i = 0; i < remaining; i += 1) {
    exact[i % exact.length].floor += 1;
  }

  const pctByIdx = new Map(exact.map((e) => [e.idx, e.floor]));
  return items.map((item, idx) => ({ ...item, pct: pctByIdx.get(idx) || 0 }));
}

function calc_computeEstimate(override = null) {
  const mode = override?.mode || calc_state.mode;
  const area = override?.area ?? calc_state.area;
  const plot = override?.plot || calc_state.plot;
  const wall = override?.wall || calc_state.wall;
  const selectedAddons = override?.addons || calc_getSelectedAddonKeys();
  const tier = calc_getActiveTier(mode, override?.tierId || null);

  const baseMin = area * tier.minPerM2;
  const baseMax = area * tier.maxPerM2;

  const bucketKeys = ['shell', 'engineering', 'interior', 'exterior', 'project'];
  const buckets = {};
  bucketKeys.forEach((key) => {
    const share = (tier.shares[key] || 0) / 100;
    buckets[key] = {
      key,
      color: CALC_COLORS[key],
      min: baseMin * share,
      max: baseMax * share,
    };
  });

  // Apply wall technology multiplier to shell bucket in new-build mode only
  if (mode === 'new-build') {
    const wallMult = CALC_WALL_MULTIPLIERS[wall] ?? 1.0;
    buckets.shell.min *= wallMult;
    buckets.shell.max *= wallMult;
  }

  // Apply plot condition adjustment to shell bucket
  const plotSpec = CALC_PLOT_OPTIONS[plot] || CALC_PLOT_OPTIONS.flat;
  if (plotSpec.shellFactor !== 1.0) {
    buckets.shell.min *= plotSpec.shellFactor;
    buckets.shell.max *= plotSpec.shellFactor;
  }
  buckets.shell.min += plotSpec.extraMinCzk;
  buckets.shell.max += plotSpec.extraMaxCzk;

  let minMonths = tier.minMonths + plotSpec.extraMonths;
  let maxMonths = tier.maxMonths + plotSpec.extraMonths;

  selectedAddons.forEach((addonKey) => {
    const addon = CALC_ADDONS[addonKey];
    if (!addon) return;
    const rate = addon.rates[mode];
    if (!rate) return;
    minMonths += rate.extraMinMonths;
    maxMonths += rate.extraMaxMonths;
    buckets[addon.bucket].min += rate.min;
    buckets[addon.bucket].max += rate.max;
  });

  let totalMin = 0;
  let totalMax = 0;
  bucketKeys.forEach((key) => {
    totalMin += buckets[key].min;
    totalMax += buckets[key].max;
  });

  const nonZeroBuckets = bucketKeys
    .map((key) => buckets[key])
    .filter((b) => b.max > 0)
    .map((b) => ({
      ...b,
      min: Math.round(b.min),
      max: Math.round(b.max),
      mid: (b.min + b.max) / 2,
    }));

  const breakdown = calc_allocateIntegerPercentages(nonZeroBuckets);
  const nzu = calc_computeNzu(mode, tier.id, selectedAddons);
  const midTotal = (totalMin + totalMax) / 2;
  const mortgage = calc_computeMortgage(midTotal);

  return {
    mode,
    plot,
    wall,
    tier,
    area,
    selectedAddons,
    totalMin: Math.round(totalMin),
    totalMax: Math.round(totalMax),
    perM2Min: Math.round(totalMin / (area > 0 ? area : 1)),
    perM2Max: Math.round(totalMax / (area > 0 ? area : 1)),
    reserveMin: Math.round(totalMin * 0.1),
    reserveMax: Math.round(totalMax * 0.1),
    minMonths,
    maxMonths,
    breakdown,
    nzu,
    mortgage,
  };
}

function calc_makeRefCode(estimate) {
  const sig = `${estimate.mode}|${estimate.area}|${estimate.tier.id}|${estimate.plot}|${estimate.wall}|${estimate.selectedAddons.slice().sort().join(',')}`;
  let hash = 2166136261;
  for (let i = 0; i < sig.length; i += 1) {
    hash ^= sig.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const num = String((hash >>> 0) % 9000 + 1000);
  return `VR-2026-${num}`;
}

function calc_updateModeButtons() {
  const newBtn = document.getElementById('calc-type-new');
  const renoBtn = document.getElementById('calc-type-reno');
  if (newBtn) {
    const isNew = calc_state.mode === 'new-build';
    newBtn.classList.toggle('active', isNew);
    newBtn.setAttribute('aria-pressed', String(isNew));
  }
  if (renoBtn) {
    const isReno = calc_state.mode === 'renovation';
    renoBtn.classList.toggle('active', isReno);
    renoBtn.setAttribute('aria-pressed', String(isReno));
  }
}

function calc_updatePlotButtons() {
  Object.entries(CALC_PLOT_OPTIONS).forEach(([key, spec]) => {
    const btn = document.getElementById(spec.id);
    if (btn) {
      const isActive = calc_state.plot === key;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    }
  });
}

function calc_updateWallGroup() {
  const group = document.getElementById('calc-wall-group');
  if (group) {
    group.classList.toggle('hidden', calc_state.mode === 'renovation');
  }
  Object.entries(CALC_WALL_BTN_IDS).forEach(([key, id]) => {
    const btn = document.getElementById(id);
    if (btn) {
      const isActive = calc_state.wall === key;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    }
  });
}

function calc_updateAreaPresets() {
  document.querySelectorAll('[data-area-preset]').forEach((btn) => {
    const preset = Number(btn.getAttribute('data-area-preset'));
    const isActive = preset === calc_state.area;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

function calc_renderTiers() {
  const container = document.getElementById('calc-tiers');
  if (!container) return;

  const lang = state.lang;
  const txt = calc_getText();
  const areaUnit = getAreaUnit();
  const activeTierId = calc_getActiveTier().id;
  const fragment = document.createDocumentFragment();

  CALC_TIERS[calc_state.mode].forEach((tier) => {
    const isActive = tier.id === activeTierId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = isActive ? 'tier-card active' : 'tier-card';
    btn.setAttribute('data-tier', tier.id);
    btn.setAttribute('aria-pressed', String(isActive));

    const header = document.createElement('span');
    header.className = 'tier-card-header';

    const title = document.createElement('span');
    title.className = 'tier-card-title';
    title.textContent = tier.title[lang] || tier.title.ru;

    const duration = document.createElement('span');
    duration.className = 'tier-card-duration';
    duration.textContent = `${tier.minMonths}–${tier.maxMonths} ${txt.monthsUnit}`;

    header.appendChild(title);
    header.appendChild(duration);

    const desc = document.createElement('span');
    desc.className = 'tier-card-desc';
    desc.textContent = tier.desc[lang] || tier.desc.ru;

    const price = document.createElement('span');
    price.className = 'tier-card-price';
    price.textContent = formatRange(tier.minPerM2, tier.maxPerM2, `/${areaUnit}`);

    btn.appendChild(header);
    btn.appendChild(desc);
    btn.appendChild(price);

    btn.addEventListener('click', () => {
      calc_state.selectedTier[calc_state.mode] = tier.id;
      calc_renderTiers();
      recalculate();
    });

    fragment.appendChild(btn);
  });

  container.replaceChildren(fragment);
}

function calc_updateAddonLabels() {
  Object.values(CALC_ADDONS).forEach((addon) => {
    const priceEl = document.getElementById(addon.priceId);
    const rate = addon.rates[calc_state.mode];
    if (priceEl && rate) {
      priceEl.textContent = `+ ${formatRange(rate.min, rate.max)}`;
    }
    const checkbox = document.getElementById(addon.checkboxId);
    if (checkbox) {
      const card = checkbox.closest('label');
      if (card) {
        card.classList.toggle('checked', checkbox.checked);
      }
    }
  });
}

function calc_renderBreakdown(breakdown) {
  const container = document.getElementById('calc-breakdown-bars');
  if (!container) return;

  const txt = calc_getText();
  const labels = calc_state.mode === 'new-build' ? txt.bucketsNew : txt.bucketsReno;

  const bar = document.createElement('div');
  bar.className = 'breakdown-bar';
  bar.setAttribute('role', 'img');
  bar.setAttribute('aria-label', txt.breakdownAria);

  const legend = document.createElement('div');
  legend.className = 'breakdown-legend';

  breakdown.forEach((seg) => {
    const labelText = labels[seg.key] || seg.key;
    const formattedRange = formatRange(seg.min, seg.max);

    const segEl = document.createElement('div');
    segEl.className = 'breakdown-seg';
    segEl.style.width = `${seg.pct}%`;
    segEl.style.backgroundColor = seg.color;
    segEl.title = `${labelText}: ${seg.pct}% (${formattedRange})`;
    bar.appendChild(segEl);

    const row = document.createElement('div');
    row.className = 'breakdown-row';

    const left = document.createElement('span');
    left.className = 'breakdown-label';

    const dot = document.createElement('span');
    dot.className = 'breakdown-dot';
    dot.style.backgroundColor = seg.color;

    const name = document.createElement('span');
    name.className = 'breakdown-name';
    name.textContent = labelText;

    const pct = document.createElement('span');
    pct.className = 'breakdown-pct';
    pct.textContent = `${seg.pct}%`;

    left.appendChild(dot);
    left.appendChild(name);
    left.appendChild(pct);

    const amount = document.createElement('span');
    amount.className = 'breakdown-amount';
    amount.textContent = formattedRange;

    row.appendChild(left);
    row.appendChild(amount);
    legend.appendChild(row);
  });

  container.replaceChildren(bar, legend);
}

function calc_renderNzu(nzu) {
  const txt = calc_getText();
  const box = document.getElementById('calc-nzu-box');
  const valEl = document.getElementById('calc-result-nzu');
  const hintEl = box ? box.querySelector('.calc-nzu-hint') : null;

  const eligible = nzu.min > 0 && nzu.max > 0;
  if (box) {
    box.classList.toggle('nzu-eligible', eligible);
  }
  if (valEl) {
    valEl.textContent = eligible ? formatRange(nzu.min, nzu.max) : '—';
  }
  if (hintEl) {
    hintEl.textContent = eligible ? txt.nzuEligibleHint : (t('calc_nzu_hint') || txt.nzuUnavailableHint);
  }
}

function calc_renderMortgage(mortgage) {
  const txt = calc_getText();
  const rateValEl = document.getElementById('mortgage-rate-val');
  const monthlyEl = document.getElementById('mortgage-monthly-val');
  const equityEl = document.getElementById('mortgage-equity-val');

  if (rateValEl) {
    rateValEl.textContent = `${calc_state.mortgage.rate.toFixed(1)}%`;
  }
  if (monthlyEl) {
    monthlyEl.textContent = `${formatMoney(mortgage.monthlyCzk)}${txt.perMonthSuffix}`;
  }
  if (equityEl) {
    equityEl.textContent = formatMoney(mortgage.equityCzk);
  }
}

function calc_renderCompareTray() {
  const tray = document.getElementById('calc-compare-tray');
  const grid = document.getElementById('calc-compare-grid');
  if (!tray || !grid) return;

  if (calc_compareItems.length === 0) {
    tray.classList.add('hidden');
    grid.replaceChildren();
    return;
  }

  tray.classList.remove('hidden');
  const txt = calc_getText();
  const lang = state.lang;
  const unit = getAreaUnit();
  const curEst = calc_computeEstimate();
  const activeSig = `${curEst.mode}|${curEst.area}|${curEst.tier.id}|${curEst.plot}|${curEst.wall}|${[...curEst.selectedAddons].sort().join(',')}`;
  const fragment = document.createDocumentFragment();

  calc_compareItems.forEach((item) => {
    const tier = calc_getActiveTier(item.mode, item.tierId);
    const est = calc_computeEstimate({
      mode: item.mode,
      area: item.area,
      tierId: item.tierId,
      plot: item.plot,
      wall: item.wall,
      addons: Array.isArray(item.addons) ? item.addons : [],
    });
    const mort = calc_computeMortgage(
      (est.totalMin + est.totalMax) / 2,
      item.ltv ?? calc_state.mortgage.ltv,
      item.years ?? calc_state.mortgage.years,
      item.rate ?? calc_state.mortgage.rate,
    );

    const card = document.createElement('article');
    card.className = item.sig === activeSig ? 'compare-card is-current' : 'compare-card';
    card.setAttribute('data-compare-id', item.id);

    const header = document.createElement('div');
    header.className = 'compare-card-head';

    const titleWrap = document.createElement('div');
    const title = document.createElement('strong');
    title.className = 'compare-card-title';
    title.textContent = `${tier.title[lang] || tier.title.ru}`;
    const meta = document.createElement('span');
    meta.className = 'compare-card-meta';
    const techSuffix = item.mode === 'new-build' ? ` · ${txt.wallLabel[item.wall] || item.wall}` : '';
    meta.textContent = `${item.area} ${unit} · ${txt.plotLabel[item.plot] || item.plot}${techSuffix}`;
    titleWrap.appendChild(title);
    titleWrap.appendChild(meta);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'compare-remove';
    removeBtn.setAttribute('aria-label', txt.compareRemove);
    removeBtn.textContent = '×';
    removeBtn.addEventListener('click', () => {
      calc_compareItems = calc_compareItems.filter((entry) => entry.id !== item.id);
      calc_writeCompareStorage();
      calc_renderCompareTray();
    });

    header.appendChild(titleWrap);
    header.appendChild(removeBtn);

    const total = document.createElement('div');
    total.className = 'compare-card-total';
    total.textContent = formatRange(est.totalMin, est.totalMax);

    const list = document.createElement('dl');
    list.className = 'compare-card-metrics';

    const rows = [
      [txt.comparePerM2, formatRange(est.perM2Min, est.perM2Max, `/${unit}`)],
      [txt.compareNzu, est.nzu.min > 0 ? formatRange(est.nzu.min, est.nzu.max) : txt.compareNone],
      [txt.compareMortgage, `${formatMoney(mort.monthlyCzk)}${txt.perMonthSuffix}`],
      [txt.compareTerm, `${est.minMonths}–${est.maxMonths} ${txt.monthsUnit}`],
    ];

    rows.forEach(([k, v]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt');
      dt.textContent = k;
      const dd = document.createElement('dd');
      dd.textContent = v;
      row.appendChild(dt);
      row.appendChild(dd);
      list.appendChild(row);
    });

    const actions = document.createElement('div');
    actions.className = 'compare-card-actions';

    const loadBtn = document.createElement('button');
    loadBtn.type = 'button';
    loadBtn.className = 'compare-load';
    loadBtn.textContent = t('compare_load');
    loadBtn.addEventListener('click', () => {
      if (item.ltv) {
        calc_state.mortgage.ltv = Number(item.ltv) || calc_state.mortgage.ltv;
        const ltvEl = document.getElementById('mortgage-ltv');
        if (ltvEl) ltvEl.value = String(calc_state.mortgage.ltv);
      }
      if (item.years) {
        calc_state.mortgage.years = Number(item.years) || calc_state.mortgage.years;
        const yearsEl = document.getElementById('mortgage-years');
        if (yearsEl) yearsEl.value = String(calc_state.mortgage.years);
      }
      if (item.rate) {
        calc_state.mortgage.rate = Number(item.rate) || calc_state.mortgage.rate;
        const rateEl = document.getElementById('mortgage-rate');
        if (rateEl) rateEl.value = String(calc_state.mortgage.rate);
      }
      applyPresetConfig({
        mode: item.mode,
        area: item.area,
        tier: item.tierId,
        plot: item.plot,
        wall: item.wall,
        addons: Array.isArray(item.addons) ? [...item.addons] : [],
      });
    });

    actions.appendChild(loadBtn);

    card.appendChild(header);
    card.appendChild(total);
    card.appendChild(list);
    card.appendChild(actions);
    fragment.appendChild(card);
  });

  grid.replaceChildren(fragment);
}

function calc_pinCurrentToCompare() {
  const est = calc_computeEstimate();
  const addonsSorted = [...est.selectedAddons].sort();
  const sig = `${est.mode}|${est.area}|${est.tier.id}|${est.plot}|${est.wall}|${addonsSorted.join(',')}`;

  const item = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    sig,
    mode: est.mode,
    area: est.area,
    tierId: est.tier.id,
    plot: est.plot,
    wall: est.wall,
    addons: addonsSorted,
    ltv: calc_state.mortgage.ltv,
    years: calc_state.mortgage.years,
    rate: calc_state.mortgage.rate,
  };

  // Deduplicate identical signature so users get distinct comparisons
  calc_compareItems = calc_compareItems.filter((entry) => entry.sig !== sig);
  calc_compareItems.push(item);
  if (calc_compareItems.length > CALC_MAX_COMPARE) {
    calc_compareItems = calc_compareItems.slice(calc_compareItems.length - CALC_MAX_COMPARE);
  }

  calc_writeCompareStorage();
  calc_renderCompareTray();

  const tray = document.getElementById('calc-compare-tray');
  if (tray) {
    tray.scrollIntoView({ behavior: calc_scrollBehavior(), block: 'nearest' });
  }
}

function calc_buildEstimateSheetMarkup(estimate, options = {}) {
  const standalone = Boolean(options.standalone);
  const txt = calc_getText();
  const lang = state.lang;
  const unit = getAreaUnit();
  const labels = estimate.mode === 'new-build' ? txt.bucketsNew : txt.bucketsReno;
  const refCode = calc_makeRefCode(estimate);
  const dateLocale = lang === 'cs' ? 'cs-CZ' : (lang === 'en' ? 'en-GB' : 'ru-RU');
  const todayStr = new Intl.DateTimeFormat(dateLocale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date());

  const addonText = estimate.selectedAddons.length
    ? estimate.selectedAddons.map((k) => txt.addonsLabel[k] || k).join(', ')
    : txt.estNoAddons;

  const specRows = [
    { label: txt.estRowMode, val: txt.modeLabel[estimate.mode] },
    { label: txt.estRowTier, val: estimate.tier.title[lang] || estimate.tier.title.ru },
    { label: txt.estRowArea, val: `${estimate.area} ${unit}` },
    { label: txt.estRowPlot, val: txt.plotLabel[estimate.plot] || estimate.plot },
  ];
  if (estimate.mode === 'new-build') {
    specRows.push({ label: txt.estRowWall, val: txt.wallLabel[estimate.wall] || estimate.wall });
  }
  specRows.push(
    { label: txt.estRowAddons, val: addonText },
    { label: txt.estRowDuration, val: `${estimate.minMonths}–${estimate.maxMonths} ${txt.monthsUnit}` },
    { label: txt.estRowPerM2, val: formatRange(estimate.perM2Min, estimate.perM2Max, `/${unit}`) },
    { label: txt.estRowReserve, val: formatRange(estimate.reserveMin, estimate.reserveMax) },
    { label: txt.estRowTotal, val: formatRange(estimate.totalMin, estimate.totalMax), isTotal: true },
    { label: txt.estRowNzu, val: estimate.nzu.min > 0 ? formatRange(estimate.nzu.min, estimate.nzu.max) : txt.compareNone },
    {
      label: txt.estRowMortgage,
      val: `${formatMoney(estimate.mortgage.monthlyCzk)}${txt.perMonthSuffix} (LTV ${calc_state.mortgage.ltv}%, ${calc_state.mortgage.years}\u00a0${txt.yearsUnit}, ${calc_state.mortgage.rate.toFixed(1)}%)`,
    },
  );

  const specRowsHtml = specRows
    .map(({ label, val, isTotal }) => {
      const cls = isTotal ? ' class="estimate-row-total"' : '';
      return `<tr${cls}><th>${calc_esc(label)}</th><td>${calc_esc(val)}</td></tr>`;
    })
    .join('');

  const scheduleRowsHtml = estimate.breakdown
    .map(
      (seg) => `<tr>
        <td>${calc_esc(labels[seg.key] || seg.key)}</td>
        <td class="num">${calc_esc(seg.pct)}%</td>
        <td class="num">${calc_esc(formatRange(seg.min, seg.max))}</td>
      </tr>`,
    )
    .join('');

  const logoSrc = (typeof window !== 'undefined' && window.__VR_ASSETS && window.__VR_ASSETS['assets/brand/logo-emblem.png']) || 'assets/brand/logo-emblem.png';
  const brandMarkHtml = standalone
    ? `<svg width="48" height="48" viewBox="0 0 48 48" role="img" aria-label="Vertex Renovace" xmlns="http://www.w3.org/2000/svg" style="border-radius:3px;flex-shrink:0;display:block;">
        <rect width="48" height="48" fill="#141517"/>
        <rect x="1.5" y="1.5" width="45" height="45" fill="none" stroke="#C6A15A" stroke-opacity="0.65" stroke-width="1.5"/>
        <path d="M12 14L24 35L36 14" fill="none" stroke="#C6A15A" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter"/>
        <path d="M19 14L24 23L29 14" fill="none" stroke="#F6F4EF" stroke-width="1.8" stroke-linecap="square"/>
      </svg>`
    : `<img src="${logoSrc}" alt="Vertex Renovace" style="width:48px;height:48px;border-radius:3px;object-fit:cover;background:#141517;border:1px solid rgba(158,115,36,0.45);flex-shrink:0;">`;

  return `
    <div class="estimate-letterhead">
      <div style="display:flex;align-items:center;gap:12px;">
        ${brandMarkHtml}
        <div>
          <div class="estimate-brand">Vertex Renovace s.r.o.</div>
          <div class="estimate-company-meta">IČO: 29549639 · Jindřicha Plachty 596/8, Smíchov, 150 00 Praha 5</div>
          <div class="estimate-company-meta">+420 777 578 294 · mozharovich99@gmail.com</div>
        </div>
      </div>
      <div class="estimate-ref-block">
        <div><span>${calc_esc(txt.estRefLabel)}:</span> <strong>${calc_esc(refCode)}</strong></div>
        <div><span>${calc_esc(txt.estDateLabel)}:</span> <strong>${calc_esc(todayStr)}</strong></div>
      </div>
    </div>
    <h4 class="estimate-section-heading">${calc_esc(txt.estSpecHeading)}</h4>
    <table class="estimate-table">
      <tbody>${specRowsHtml}</tbody>
    </table>
    <h4 class="estimate-section-heading">${calc_esc(typeof txt.estScheduleHeading === 'function' ? txt.estScheduleHeading(estimate.breakdown.length) : txt.estScheduleHeading)}</h4>
    <table class="estimate-table">
      <thead>
        <tr>
          <th>${calc_esc(txt.estColStage)}</th>
          <th class="num">${calc_esc(txt.estColShare)}</th>
          <th class="num">${calc_esc(txt.estColAmount)}</th>
        </tr>
      </thead>
      <tbody>${scheduleRowsHtml}</tbody>
    </table>
    <p class="estimate-disclaimer">${calc_esc(txt.estDisclaimer)}</p>
  `;
}

function calc_renderEstimateSheetModal() {
  const body = document.getElementById('estimate-sheet-body');
  if (!body) return;
  const estimate = calc_computeEstimate();
  body.innerHTML = calc_buildEstimateSheetMarkup(estimate);
}

function calc_openEstimateModal() {
  const modal = document.getElementById('estimate-sheet-modal');
  if (!modal) return;
  calc_state.estLastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  calc_renderEstimateSheetModal();
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  calc_state.estModalOpen = true;
  document.body.classList.add('modal-open');
  const closeBtn = document.getElementById('estimate-sheet-close');
  if (closeBtn) closeBtn.focus();
}

function calc_closeEstimateModal() {
  const modal = document.getElementById('estimate-sheet-modal');
  if (!modal || modal.classList.contains('hidden')) return;
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
  calc_state.estModalOpen = false;
  document.body.classList.toggle('modal-open', Boolean(document.querySelector('.modal:not(.hidden)')));
  if (calc_state.estLastFocused && calc_state.estLastFocused.isConnected) {
    calc_state.estLastFocused.focus();
  }
  calc_state.estLastFocused = null;
}

function calc_downloadEstimateHtml() {
  const estimate = calc_computeEstimate();
  const inner = calc_buildEstimateSheetMarkup(estimate, { standalone: true });
  const title = `${t('est_modal_title')} — ${calc_makeRefCode(estimate)}`;
  const docHtml = `<!DOCTYPE html>
<html lang="${calc_esc(state.lang)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${calc_esc(title)}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #18191B; background: #fff; max-width: 820px; margin: 32px auto; padding: 0 24px; line-height: 1.5; }
    .estimate-letterhead { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; border-bottom: 2px solid #18191B; padding-bottom: 16px; margin-bottom: 24px; flex-wrap: wrap; }
    .estimate-brand { font-size: 20px; font-weight: 800; letter-spacing: -0.02em; }
    .estimate-company-meta { font-size: 12px; color: #52555A; margin-top: 2px; }
    .estimate-ref-block { text-align: right; font-size: 12px; font-variant-numeric: tabular-nums; }
    .estimate-section-heading { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #52555A; margin: 22px 0 10px; }
    .estimate-table { width: 100%; border-collapse: collapse; font-size: 13.5px; margin-bottom: 12px; font-variant-numeric: tabular-nums; }
    .estimate-table th, .estimate-table td { padding: 8px 10px; border-bottom: 1px solid #DDD8CE; text-align: left; }
    .estimate-table th { font-weight: 600; color: #52555A; }
    .estimate-table .num { text-align: right; white-space: nowrap; }
    .estimate-row-total th, .estimate-row-total td { font-weight: 800; color: #18191B; border-top: 2px solid #18191B; border-bottom: 2px solid #18191B; background: #F6F4EF; }
    .estimate-disclaimer { margin-top: 24px; padding-top: 12px; border-top: 1px solid #DDD8CE; font-size: 11.5px; color: #52555A; }
    @media print { body { margin: 0; } }
  </style>
</head>
<body>${inner}</body>
</html>`;

  const blob = new Blob([docHtml], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'vertex-renovace-estimate.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function calc_buildShareUrl() {
  const addons = calc_getSelectedAddonKeys().sort().join(',');
  const url = new URL(window.location.href);
  url.searchParams.set('lang', state.lang);
  url.searchParams.set('curr', state.currency);
  url.searchParams.set('mode', calc_state.mode);
  url.searchParams.set('area', String(calc_state.area));
  url.searchParams.set('tier', calc_getActiveTier().id);
  url.searchParams.set('plot', calc_state.plot);
  url.searchParams.set('wall', calc_state.wall);
  if (addons) {
    url.searchParams.set('addons', addons);
  } else {
    url.searchParams.delete('addons');
  }
  url.hash = '#calculator-section';
  return url.toString();
}

function calc_copyShareLink() {
  const shareBtn = document.getElementById('calc-share-btn');
  const shareUrl = calc_buildShareUrl();
  try {
    window.history.replaceState(null, '', shareUrl);
  } catch {
    // Ignore history API errors (e.g., restricted file:// origin)
  }

  const showCopied = () => {
    if (!shareBtn) return;
    shareBtn.textContent = t('calc_share_copied');
    shareBtn.classList.add('copied');
    if (calc_state.shareTimer) {
      clearTimeout(calc_state.shareTimer);
    }
    calc_state.shareTimer = setTimeout(() => {
      calc_state.shareTimer = null;
      shareBtn.textContent = t('calc_share_btn');
      shareBtn.classList.remove('copied');
    }, 2000);
  };

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard.writeText(shareUrl).then(showCopied).catch(() => {
      calc_fallbackCopy(shareUrl);
      showCopied();
    });
  } else {
    calc_fallbackCopy(shareUrl);
    showCopied();
  }
}

function calc_fallbackCopy(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  } catch {
    // Ignore clipboard fallback failures
  }
}

function calc_buildSummaryPayload(estimate) {
  const txt = calc_getText();
  const lang = state.lang;
  const areaUnit = getAreaUnit();
  const rangeStr = formatRange(estimate.totalMin, estimate.totalMax);
  const reserveStr = formatRange(estimate.reserveMin, estimate.reserveMax);
  const durationStr = `${estimate.minMonths}–${estimate.maxMonths} ${txt.monthsUnit}`;
  const addonNames = estimate.selectedAddons.map((key) => txt.addonsLabel[key] || key);
  const nzuStr = estimate.nzu.min > 0 ? formatRange(estimate.nzu.min, estimate.nzu.max) : '';
  const mortgageStr = `${formatMoney(estimate.mortgage.monthlyCzk)}${txt.perMonthSuffix} (LTV ${calc_state.mortgage.ltv}%, ${calc_state.mortgage.rate.toFixed(1)}%)`;

  const data = {
    mode: txt.modeLabel[estimate.mode],
    tier: estimate.tier.title[lang] || estimate.tier.title.ru,
    area: estimate.area,
    unit: areaUnit,
    plot: txt.plotLabel[estimate.plot] || estimate.plot,
    wall: estimate.mode === 'new-build' ? (txt.wallLabel[estimate.wall] || estimate.wall) : '',
    addons: addonNames,
    range: rangeStr,
    reserve: reserveStr,
    duration: durationStr,
    nzu: nzuStr,
    mortgage: mortgageStr,
  };

  return {
    bannerText: txt.summaryBanner(data),
    messageText: txt.summaryLine(data),
  };
}

function calc_applyEstimateToContactForm(shouldScroll = true) {
  const estimate = calc_computeEstimate();
  const payload = calc_buildSummaryPayload(estimate);

  const serviceSelect = document.getElementById('contact-service');
  if (serviceSelect) {
    if (calc_state.mode === 'renovation') {
      serviceSelect.value = 'renovation';
    } else if (estimate.tier.id === 'shell') {
      serviceSelect.value = 'shell';
    } else {
      serviceSelect.value = 'turnkey';
    }
  }

  const summaryBanner = document.getElementById('contact-calc-summary');
  if (summaryBanner) {
    summaryBanner.textContent = payload.bannerText;
    summaryBanner.classList.remove('hidden');
  }

  const messageField = document.getElementById('contact-message');
  if (messageField && shouldScroll) {
    messageField.value = payload.messageText;
  }

  calc_state.hasAppliedSummary = true;

  if (shouldScroll) {
    const contactSection = document.getElementById('contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: calc_scrollBehavior(), block: 'start' });
    }
  }
}

export function applyPresetConfig(config = {}, shouldScroll = true) {
  if (typeof document === 'undefined') return;

  if (config.mode === 'new-build' || config.mode === 'renovation') {
    calc_state.mode = config.mode;
  }
  if (config.area !== undefined && config.area !== null) {
    calc_state.area = calc_clampArea(config.area);
  }
  if (config.tier) {
    const tierList = CALC_TIERS[calc_state.mode];
    if (tierList && tierList.some((item) => item.id === config.tier)) {
      calc_state.selectedTier[calc_state.mode] = config.tier;
    }
  }
  if (config.plot && Object.prototype.hasOwnProperty.call(CALC_PLOT_OPTIONS, config.plot)) {
    calc_state.plot = config.plot;
  }
  if (config.wall && Object.prototype.hasOwnProperty.call(CALC_WALL_MULTIPLIERS, config.wall)) {
    calc_state.wall = config.wall;
  }

  // Sync area inputs
  const areaInput = document.getElementById('calc-area-input');
  const areaRange = document.getElementById('calc-area-range');
  if (areaInput) areaInput.value = String(calc_state.area);
  if (areaRange) areaRange.value = String(calc_state.area);

  // Sync addons checkboxes only if explicitly passed
  if (Array.isArray(config.addons)) {
    const activeSet = new Set(config.addons);
    Object.entries(CALC_ADDONS).forEach(([key, spec]) => {
      const cb = document.getElementById(spec.checkboxId);
      if (cb) {
        cb.checked = activeSet.has(key);
      }
    });
  }

  calc_updateModeButtons();
  calc_updatePlotButtons();
  calc_updateWallGroup();
  calc_updateAreaPresets();
  calc_renderTiers();
  recalculate();

  if (shouldScroll && config.scroll !== false) {
    const section = document.getElementById('calculator-section');
    if (section) {
      section.scrollIntoView({ behavior: calc_scrollBehavior(), block: 'start' });
    }
  }
}

function calc_hydrateFromQueryParams() {
  if (typeof window === 'undefined' || !window.location.search) return;
  const params = new URLSearchParams(window.location.search);
  const mode = params.get('mode');
  const area = params.get('area');
  const tier = params.get('tier');
  const plot = params.get('plot');
  const wall = params.get('wall');
  const addonsParam = params.get('addons');

  const hasAny = mode || area || tier || plot || wall || addonsParam !== null;
  if (!hasAny) return;

  const cfg = {};
  if (mode === 'new-build' || mode === 'renovation') cfg.mode = mode;
  if (area && Number.isFinite(Number(area))) cfg.area = Number(area);
  if (tier) cfg.tier = tier;
  if (plot) cfg.plot = plot;
  if (wall) cfg.wall = wall;
  if (addonsParam !== null) {
    cfg.addons = addonsParam
      .split(',')
      .map((s) => s.trim())
      .filter((s) => Object.prototype.hasOwnProperty.call(CALC_ADDONS, s));
  }

  applyPresetConfig(cfg, false);
  return true;
}

export function recalculate() {
  if (typeof document === 'undefined') return;
  const txt = calc_getText();
  const areaUnit = getAreaUnit();
  const estimate = calc_computeEstimate();

  calc_updateAddonLabels();

  const rangeEl = document.getElementById('calc-result-range');
  if (rangeEl) {
    rangeEl.textContent = formatRange(estimate.totalMin, estimate.totalMax);
  }

  const perM2El = document.getElementById('calc-result-per-m2');
  if (perM2El) {
    perM2El.textContent = formatRange(estimate.perM2Min, estimate.perM2Max, `/${areaUnit}`);
  }

  const reserveEl = document.getElementById('calc-result-reserve');
  if (reserveEl) {
    reserveEl.textContent = formatRange(estimate.reserveMin, estimate.reserveMax);
  }

  const durationEl = document.getElementById('calc-result-duration');
  if (durationEl) {
    durationEl.textContent = `${estimate.minMonths}–${estimate.maxMonths} ${txt.monthsUnit}`;
  }

  const vatNoteEl = document.getElementById('calc-vat-note');
  if (vatNoteEl) {
    vatNoteEl.textContent = txt.vatNote;
  }

  calc_renderBreakdown(estimate.breakdown);
  calc_renderNzu(estimate.nzu);
  calc_renderMortgage(estimate.mortgage);

  if (calc_state.hasAppliedSummary) {
    const summaryBanner = document.getElementById('contact-calc-summary');
    if (summaryBanner && !summaryBanner.classList.contains('hidden')) {
      summaryBanner.textContent = calc_buildSummaryPayload(estimate).bannerText;
    }
  }

  if (calc_state.estModalOpen) {
    calc_renderEstimateSheetModal();
  }
}

function calc_setMode(nextMode) {
  if (nextMode !== 'new-build' && nextMode !== 'renovation') return;
  calc_state.mode = nextMode;
  calc_updateModeButtons();
  calc_updateWallGroup();
  calc_renderTiers();
  recalculate();
}

function calc_setPlot(nextPlot) {
  if (!Object.prototype.hasOwnProperty.call(CALC_PLOT_OPTIONS, nextPlot)) return;
  calc_state.plot = nextPlot;
  calc_updatePlotButtons();
  recalculate();
}

function calc_setWall(nextWall) {
  if (!Object.prototype.hasOwnProperty.call(CALC_WALL_MULTIPLIERS, nextWall)) return;
  calc_state.wall = nextWall;
  calc_updateWallGroup();
  recalculate();
}

export function initCalculator() {
  if (typeof document === 'undefined') return;

  const newBtn = document.getElementById('calc-type-new');
  const renoBtn = document.getElementById('calc-type-reno');
  const areaInput = document.getElementById('calc-area-input');
  const areaRange = document.getElementById('calc-area-range');
  const applyBtn = document.getElementById('calc-apply-to-form');

  const mortgageToggle = document.getElementById('calc-mortgage-toggle');
  const mortgagePanel = document.getElementById('calc-mortgage-panel');
  const ltvSelect = document.getElementById('mortgage-ltv');
  const yearsSelect = document.getElementById('mortgage-years');
  const rateSlider = document.getElementById('mortgage-rate');

  const saveCompareBtn = document.getElementById('calc-save-compare');
  const clearCompareBtn = document.getElementById('calc-compare-clear');
  const printBtn = document.getElementById('calc-print-btn');
  const shareBtn = document.getElementById('calc-share-btn');

  const estModal = document.getElementById('estimate-sheet-modal');
  const estCloseBtn = document.getElementById('estimate-sheet-close');
  const triggerPrintBtn = document.getElementById('trigger-window-print');
  const downloadEstBtn = document.getElementById('download-estimate-html');

  if (areaInput) areaInput.value = String(calc_state.area);
  if (areaRange) areaRange.value = String(calc_state.area);

  if (ltvSelect) calc_state.mortgage.ltv = Number(ltvSelect.value) || 80;
  if (yearsSelect) calc_state.mortgage.years = Number(yearsSelect.value) || 25;
  if (rateSlider) calc_state.mortgage.rate = Number(rateSlider.value) || 4.3;

  calc_compareItems = calc_readCompareStorage();

  if (!calc_state.initialized) {
    calc_state.initialized = true;

    if (newBtn) newBtn.addEventListener('click', () => calc_setMode('new-build'));
    if (renoBtn) renoBtn.addEventListener('click', () => calc_setMode('renovation'));

    Object.entries(CALC_PLOT_OPTIONS).forEach(([key, spec]) => {
      const btn = document.getElementById(spec.id);
      if (btn) btn.addEventListener('click', () => calc_setPlot(key));
    });

    Object.entries(CALC_WALL_BTN_IDS).forEach(([key, id]) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', () => calc_setWall(key));
    });

    if (areaInput) {
      areaInput.addEventListener('input', () => {
        if (areaInput.value.trim() === '') return;
        const nextArea = calc_clampArea(areaInput.value);
        calc_state.area = nextArea;
        if (areaRange) areaRange.value = String(nextArea);
        calc_updateAreaPresets();
        recalculate();
      });
      areaInput.addEventListener('blur', () => {
        const nextArea = calc_clampArea(areaInput.value);
        calc_state.area = nextArea;
        areaInput.value = String(nextArea);
        if (areaRange) areaRange.value = String(nextArea);
        calc_updateAreaPresets();
        recalculate();
      });
    }

    if (areaRange) {
      areaRange.addEventListener('input', () => {
        const nextArea = calc_clampArea(areaRange.value);
        calc_state.area = nextArea;
        if (areaInput) areaInput.value = String(nextArea);
        calc_updateAreaPresets();
        recalculate();
      });
    }

    document.querySelectorAll('[data-area-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextArea = calc_clampArea(btn.getAttribute('data-area-preset'));
        calc_state.area = nextArea;
        if (areaInput) areaInput.value = String(nextArea);
        if (areaRange) areaRange.value = String(nextArea);
        calc_updateAreaPresets();
        recalculate();
      });
    });

    Object.values(CALC_ADDONS).forEach((addon) => {
      const checkbox = document.getElementById(addon.checkboxId);
      if (checkbox) {
        checkbox.addEventListener('change', () => recalculate());
      }
    });

    if (mortgageToggle && mortgagePanel) {
      mortgageToggle.addEventListener('click', () => {
        calc_state.mortgageOpen = !calc_state.mortgageOpen;
        mortgagePanel.classList.toggle('hidden', !calc_state.mortgageOpen);
        mortgageToggle.setAttribute('aria-expanded', String(calc_state.mortgageOpen));
      });
    }

    if (ltvSelect) {
      ltvSelect.addEventListener('change', () => {
        calc_state.mortgage.ltv = Number(ltvSelect.value) || 80;
        recalculate();
      });
    }
    if (yearsSelect) {
      yearsSelect.addEventListener('change', () => {
        calc_state.mortgage.years = Number(yearsSelect.value) || 25;
        recalculate();
      });
    }
    if (rateSlider) {
      rateSlider.addEventListener('input', () => {
        calc_state.mortgage.rate = Number(rateSlider.value) || 4.3;
        recalculate();
      });
    }

    if (saveCompareBtn) {
      saveCompareBtn.addEventListener('click', () => calc_pinCurrentToCompare());
    }
    if (clearCompareBtn) {
      clearCompareBtn.addEventListener('click', () => {
        calc_compareItems = [];
        calc_writeCompareStorage();
        calc_renderCompareTray();
      });
    }

    if (printBtn) {
      printBtn.addEventListener('click', () => calc_openEstimateModal());
    }
    if (estCloseBtn) {
      estCloseBtn.addEventListener('click', () => calc_closeEstimateModal());
    }
    if (estModal) {
      estModal.addEventListener('click', (event) => {
        if (event.target === estModal || event.target.classList.contains('modal-backdrop')) {
          calc_closeEstimateModal();
        }
      });
    }
    if (triggerPrintBtn) {
      triggerPrintBtn.addEventListener('click', () => window.print());
    }
    if (downloadEstBtn) {
      downloadEstBtn.addEventListener('click', () => calc_downloadEstimateHtml());
    }

    if (shareBtn) {
      shareBtn.addEventListener('click', () => calc_copyShareLink());
    }

    if (applyBtn) {
      applyBtn.addEventListener('click', () => calc_applyEstimateToContactForm(true));
    }

    document.addEventListener('keydown', (event) => {
      if (!calc_state.estModalOpen) return;
      if (event.key === 'Escape') {
        calc_closeEstimateModal();
      } else if (event.key === 'Tab') {
        calc_trapModalFocus(event, document.getElementById('estimate-sheet-modal'));
      }
    });

    window.addEventListener('vertex:localechange', () => {
      calc_updateModeButtons();
      calc_updatePlotButtons();
      calc_updateWallGroup();
      calc_renderTiers();
      recalculate();
      calc_renderCompareTray();
    });
  }

  if (!calc_hydrateFromQueryParams()) {
    calc_updateModeButtons();
    calc_updatePlotButtons();
    calc_updateWallGroup();
    calc_updateAreaPresets();
    calc_renderTiers();
    recalculate();
  }
  calc_renderCompareTray();
}

export function computeEstimate(override = null) {
  return calc_computeEstimate(override);
}
