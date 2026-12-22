import { state, formatRange, getAreaUnit, t } from './i18n.js';
import { applyPresetConfig, computeEstimate } from './calculator.js';

export const HOUSE_MODELS = [
  {
    id: 'b110',
    code: 'VERTEX B110',
    name: {
      ru: 'Компактное бунгало B110',
      cs: 'Kompaktní bungalov B110',
      en: 'Compact Bungalow B110',
    },
    layout: {
      ru: '3+kk',
      cs: '3+kk',
      en: '3+kk',
    },
    areaM2: 110,
    floors: 1,
    minPlotM2: 550,
    energyClass: {
      ru: 'PENB A',
      cs: 'PENB A',
      en: 'PENB A',
    },
    tier: 'standard',
    defaultWall: 'ytong',
    defaultAddons: [],
    minCzk: 4620000,
    maxCzk: 5720000,
    duration: '9–11',
    dims: '13.4 × 9.2 m',
  },
  {
    id: 'l138',
    code: 'VERTEX L138',
    name: {
      ru: 'Бунгало L-формы L138',
      cs: 'Bungalov do L · L138',
      en: 'L-Shape Courtyard L138',
    },
    layout: {
      ru: '4+kk',
      cs: '4+kk',
      en: '4+kk',
    },
    areaM2: 138,
    floors: 1,
    minPlotM2: 680,
    energyClass: {
      ru: 'PENB A',
      cs: 'PENB A',
      en: 'PENB A',
    },
    tier: 'comfort',
    defaultWall: 'ceramic',
    defaultAddons: ['energy'],
    minCzk: 7176000,
    maxCzk: 8970000,
    duration: '10–13',
    dims: '15.6 × 11.4 m',
  },
  {
    id: 'v185',
    code: 'VERTEX V185',
    name: {
      ru: 'Двухэтажная вилла V185',
      cs: 'Patrová vila V185',
      en: 'Two-Storey Villa V185',
    },
    layout: {
      ru: '5+kk + гараж',
      cs: '5+kk + garáž',
      en: '5+kk + garage',
    },
    areaM2: 185,
    floors: 2,
    minPlotM2: 750,
    energyClass: {
      ru: 'PENB A',
      cs: 'PENB A',
      en: 'PENB A',
    },
    tier: 'comfort',
    defaultWall: 'ceramic',
    defaultAddons: ['energy', 'exterior'],
    minCzk: 9620000,
    maxCzk: 12025000,
    duration: '12–14',
    dims: '12.2 × 9.6 m',
  },
  {
    id: 'p215',
    code: 'VERTEX P215',
    name: {
      ru: 'Пассивная резиденция P215',
      cs: 'Pasivní rezidence P215',
      en: 'Passive Residence P215',
    },
    layout: {
      ru: '5+kk + FVE',
      cs: '5+kk + FVE',
      en: '5+kk + PV',
    },
    areaM2: 215,
    floors: 2,
    minPlotM2: 850,
    energyClass: {
      ru: 'A+ Пассивный',
      cs: 'A+ Pasivní',
      en: 'A+ Passive',
    },
    tier: 'passive',
    defaultWall: 'monolith',
    defaultAddons: ['energy', 'exterior'],
    minCzk: 13975000,
    maxCzk: 17200000,
    duration: '13–16',
    dims: '14.0 × 10.2 m',
  },
];

const CAT_ROOMS = {
  ru: {
    living: 'Общая зона',
    kitchen: 'Кухня',
    bedroom: 'Спальня',
    master: 'Мастер',
    kids: 'Детская',
    study: 'Кабинет',
    bath: 'Санузел',
    tech: 'Тех. блок',
    entry: 'Прихожая',
    terrace: 'Терраса',
    garage: 'Гараж',
    void: 'Второй свет',
    fve: 'Зона FVE',
    planAlt: 'Архитектурный план проекта',
    monthsUnit: 'мес.',
    floorSuffix1: '1 эт.',
    floorSuffix2: '2 эт.',
    north: 'С',
  },
  cs: {
    living: 'Obývací pokoj',
    kitchen: 'Kuchyně',
    bedroom: 'Ložnice',
    master: 'Rodičovská',
    kids: 'Pokoj',
    study: 'Pracovna',
    bath: 'Koupelna',
    tech: 'Technická',
    entry: 'Zádveří',
    terrace: 'Terasa',
    garage: 'Garáž',
    void: 'Galerie',
    fve: 'Zóna FVE',
    planAlt: 'Architektonický půdorys projektu',
    monthsUnit: 'měs.',
    floorSuffix1: '1 NP',
    floorSuffix2: '2 NP',
    north: 'S',
  },
  en: {
    living: 'Living Area',
    kitchen: 'Kitchen',
    bedroom: 'Bedroom',
    master: 'Primary',
    kids: 'Room',
    study: 'Study',
    bath: 'Bath',
    tech: 'Utility',
    entry: 'Entry',
    terrace: 'Terrace',
    garage: 'Garage',
    void: 'Double Height',
    fve: 'Solar PV',
    planAlt: 'Architectural floorplan for',
    monthsUnit: 'mo',
    floorSuffix1: '1 floor',
    floorSuffix2: '2 floors',
    north: 'N',
  },
};

let cat_initialized = false;

function cat_esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cat_getText() {
  return CAT_ROOMS[state.lang] || CAT_ROOMS.ru;
}

function cat_loc(obj) {
  if (typeof obj === 'string') return obj;
  return obj[state.lang] || obj.ru || '';
}

function cat_svgHeader(modelId, code, title, dims, northLabel) {
  const safeId = cat_esc(modelId);
  const gridId = `cat-grid-${safeId}`;
  const hatchId = `cat-hatch-${safeId}`;
  const deckId = `cat-deck-${safeId}`;
  return `<svg viewBox="0 0 360 220" class="catalog-blueprint-svg" role="img" aria-label="${cat_esc(title)}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="${gridId}" width="18" height="18" patternUnits="userSpaceOnUse">
        <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#E8E2D6" stroke-opacity="0.045" stroke-width="0.6"/>
      </pattern>
      <pattern id="${hatchId}" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="6" stroke="#C6A15A" stroke-opacity="0.22" stroke-width="1"/>
      </pattern>
      <pattern id="${deckId}" width="8" height="8" patternUnits="userSpaceOnUse">
        <line x1="0" y1="4" x2="8" y2="4" stroke="#C6A15A" stroke-opacity="0.26" stroke-width="0.85"/>
      </pattern>
    </defs>
    <!-- Drafting grid & registration hairlines -->
    <rect x="0" y="0" width="360" height="220" fill="url(#${gridId})"/>
    <g stroke="#C6A15A" stroke-opacity="0.22" stroke-width="0.7">
      <line x1="16" y1="16" x2="344" y2="16"/>
      <line x1="16" y1="202" x2="344" y2="202"/>
      <path d="M16,22 L16,16 L22,16 M338,16 L344,16 L344,22 M16,196 L16,202 L22,202 M338,202 L344,202 L344,196" fill="none" stroke-opacity="0.5"/>
    </g>
    <!-- North arrow -->
    <g transform="translate(328, 36)" fill="none" stroke="#C6A15A" stroke-width="1.1">
      <circle cx="0" cy="0" r="11.5" stroke-opacity="0.42"/>
      <polygon points="0,-8.5 3.4,2.2 0,-0.8 -3.4,2.2" fill="#C6A15A" stroke="none"/>
      <line x1="0" y1="2" x2="0" y2="8" stroke-opacity="0.55"/>
      <text x="0" y="-14.5" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7.4" fill="#EAE3D5" stroke="none" font-weight="600">${cat_esc(northLabel)}</text>
    </g>
    <text x="18" y="213" font-family="IBM Plex Mono, monospace" font-size="7.2" fill="#8F887B" letter-spacing="0.07em">SCALE 1:100 · ${cat_esc(dims)}</text>
    <text x="342" y="213" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="7.2" fill="#C6A15A" letter-spacing="0.09em" font-weight="600">${cat_esc(code)}</text>`;
}

function cat_dimH(x1, x2, y, label) {
  const cx = (x1 + x2) / 2;
  const pillW = Math.max(38, String(label).length * 4.8 + 10);
  return `<g stroke="#8A8275" stroke-width="0.75">
    <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>
    <line x1="${x1}" y1="${y - 4}" x2="${x1}" y2="${y + 4}"/>
    <line x1="${x2}" y1="${y - 4}" x2="${x2}" y2="${y + 4}"/>
    <line x1="${x1 - 2.5}" y1="${y + 2.5}" x2="${x1 + 2.5}" y2="${y - 2.5}" stroke="#C6A15A" stroke-width="1"/>
    <line x1="${x2 - 2.5}" y1="${y + 2.5}" x2="${x2 + 2.5}" y2="${y - 2.5}" stroke="#C6A15A" stroke-width="1"/>
  </g>
  <rect x="${cx - pillW / 2}" y="${y - 5.5}" width="${pillW}" height="10.5" rx="1" fill="#11100D"/>
  <text x="${cx}" y="${y + 2.3}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7.4" fill="#DDD6C7">${cat_esc(label)}</text>`;
}

function cat_dimV(x, y1, y2, label) {
  const cy = (y1 + y2) / 2;
  return `<g stroke="#8A8275" stroke-width="0.75">
    <line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/>
    <line x1="${x - 4}" y1="${y1}" x2="${x + 4}" y2="${y1}"/>
    <line x1="${x - 4}" y1="${y2}" x2="${x + 4}" y2="${y2}"/>
    <line x1="${x - 2.5}" y1="${y1 + 2.5}" x2="${x + 2.5}" y2="${y1 - 2.5}" stroke="#C6A15A" stroke-width="1"/>
    <line x1="${x - 2.5}" y1="${y2 + 2.5}" x2="${x + 2.5}" y2="${y2 - 2.5}" stroke="#C6A15A" stroke-width="1"/>
  </g>
  <rect x="${x - 17}" y="${cy - 5.2}" width="34" height="10.5" rx="1" fill="#11100D"/>
  <text x="${x}" y="${cy + 2.3}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7.2" fill="#DDD6C7">${cat_esc(label)}</text>`;
}

function cat_lbl(x, y, text, sub = '') {
  const subEl = sub
    ? `<text x="${x}" y="${y + 9.5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.7" fill="#A9A193">${cat_esc(sub)}</text>`
    : '';
  return `<text x="${x}" y="${y}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="8.1" font-weight="600" fill="#F2ECE0">${cat_esc(text)}</text>${subEl}`;
}

function cat_winH(x, y, w) {
  return `<g>
    <rect x="${x}" y="${y - 2.3}" width="${w}" height="4.6" fill="#11100D"/>
    <line x1="${x}" y1="${y - 1.1}" x2="${x + w}" y2="${y - 1.1}" stroke="#E4C98A" stroke-width="1.15"/>
    <line x1="${x}" y1="${y + 1.1}" x2="${x + w}" y2="${y + 1.1}" stroke="#9A9284" stroke-width="0.9"/>
  </g>`;
}

function cat_winV(x, y, h) {
  return `<g>
    <rect x="${x - 2.3}" y="${y}" width="4.6" height="${h}" fill="#11100D"/>
    <line x1="${x - 1.1}" y1="${y}" x2="${x - 1.1}" y2="${y + h}" stroke="#E4C98A" stroke-width="1.15"/>
    <line x1="${x + 1.1}" y1="${y}" x2="${x + 1.1}" y2="${y + h}" stroke="#9A9284" stroke-width="0.9"/>
  </g>`;
}

function cat_buildFloorplanSvg(model) {
  const r = cat_getText();
  const unit = getAreaUnit();
  const aria = `${r.planAlt} ${model.code} (${model.areaM2} ${unit})`;
  const deckFill = `url(#cat-deck-${cat_esc(model.id)})`;
  const hatchFill = `url(#cat-hatch-${cat_esc(model.id)})`;

  if (model.id === 'b110') {
    // Clean rectangular 3+kk bungalow (13.4 × 9.2 m)
    return `${cat_svgHeader(model.id, model.code, aria, model.dims, r.north)}
      ${cat_dimH(58, 286, 35, '13.4 m')}
      ${cat_dimV(32, 50, 152, '9.2 m')}
      <!-- Terrace decking -->
      <rect x="60" y="152" width="132" height="34" fill="#171511"/>
      <rect x="60" y="152" width="132" height="34" fill="${deckFill}" stroke="#C6A15A" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="3 2.5"/>
      ${cat_lbl(126, 169, r.terrace, `22 ${unit}`)}
      <!-- Main footprint -->
      <rect x="58" y="50" width="228" height="102" fill="#1A1814" stroke="#EAE3D5" stroke-width="3.4"/>
      <!-- Interior partitions -->
      <g stroke="#7E776B" stroke-width="1.4" fill="none">
        <line x1="176" y1="50" x2="176" y2="152"/>
        <line x1="176" y1="100" x2="286" y2="100"/>
        <line x1="226" y1="50" x2="226" y2="100"/>
        <line x1="230" y1="100" x2="230" y2="152"/>
        <line x1="112" y1="50" x2="112" y2="86"/>
      </g>
      <!-- Door swing arcs -->
      <g stroke="#C6A15A" stroke-opacity="0.55" stroke-width="0.9" fill="none">
        <path d="M176,118 A12,12 0 0,0 188,106"/>
        <path d="M214,100 A11,11 0 0,1 225,89"/>
        <path d="M176,72 A11,11 0 0,1 187,83"/>
      </g>
      <!-- Windows -->
      ${cat_winH(74, 152, 54)}
      ${cat_winH(138, 152, 26)}
      ${cat_winH(72, 50, 30)}
      ${cat_winH(126, 50, 34)}
      ${cat_winH(240, 50, 30)}
      ${cat_winV(286, 62, 24)}
      ${cat_winV(286, 114, 24)}
      <!-- Labels -->
      ${cat_lbl(122, 118, r.living, `34 ${unit}`)}
      ${cat_lbl(85, 70, r.kitchen, `11 ${unit}`)}
      ${cat_lbl(144, 70, r.entry, `7 ${unit}`)}
      ${cat_lbl(201, 76, r.bath, `8 ${unit}`)}
      ${cat_lbl(256, 76, r.tech, `7 ${unit}`)}
      ${cat_lbl(203, 128, r.kids, `14 ${unit}`)}
      ${cat_lbl(258, 128, r.master, `17 ${unit}`)}
    </svg>`;
  }

  if (model.id === 'l138') {
    // Architectural L-shape courtyard bungalow (15.6 × 11.4 m)
    return `${cat_svgHeader(model.id, model.code, aria, model.dims, r.north)}
      ${cat_dimH(54, 294, 34, '15.6 m')}
      ${cat_dimV(30, 48, 178, '11.4 m')}
      <!-- Courtyard Terrace -->
      <rect x="166" y="114" width="126" height="62" fill="#171511"/>
      <rect x="166" y="114" width="126" height="62" fill="${deckFill}" stroke="#C6A15A" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="3 2.5"/>
      ${cat_lbl(229, 146, r.terrace, `31 ${unit}`)}
      <!-- L-shape shell -->
      <polygon points="54,48 294,48 294,114 166,114 166,178 54,178" fill="#1A1814" stroke="#EAE3D5" stroke-width="3.4" stroke-linejoin="miter"/>
      <!-- Partitions -->
      <g stroke="#7E776B" stroke-width="1.4" fill="none">
        <line x1="166" y1="48" x2="166" y2="114"/>
        <line x1="54" y1="114" x2="166" y2="114"/>
        <line x1="210" y1="48" x2="210" y2="114"/>
        <line x1="252" y1="48" x2="252" y2="114"/>
        <line x1="108" y1="114" x2="108" y2="178"/>
        <line x1="108" y1="48" x2="108" y2="82"/>
      </g>
      <!-- Door swings -->
      <g stroke="#C6A15A" stroke-opacity="0.55" stroke-width="0.9" fill="none">
        <path d="M166,94 A11,11 0 0,0 177,83"/>
        <path d="M138,114 A11,11 0 0,1 149,125"/>
      </g>
      <!-- Glazing toward courtyard -->
      ${cat_winH(182, 114, 96)}
      ${cat_winV(166, 126, 40)}
      ${cat_winH(70, 48, 28)}
      ${cat_winH(124, 48, 28)}
      ${cat_winH(220, 48, 22)}
      ${cat_winH(262, 48, 22)}
      ${cat_winH(68, 178, 28)}
      <!-- Labels -->
      ${cat_lbl(112, 82, r.living, `40 ${unit}`)}
      ${cat_lbl(81, 66, r.kitchen, `13 ${unit}`)}
      ${cat_lbl(188, 82, r.bath, `10 ${unit}`)}
      ${cat_lbl(231, 82, r.kids, `14 ${unit}`)}
      ${cat_lbl(273, 82, r.master, `16 ${unit}`)}
      ${cat_lbl(81, 148, r.kids, `14 ${unit}`)}
      ${cat_lbl(137, 148, r.tech, `11 ${unit}`)}
    </svg>`;
  }

  if (model.id === 'v185') {
    // Two-storey villa with attached garage (12.2 × 9.6 m + garage wing)
    return `${cat_svgHeader(model.id, model.code, aria, model.dims, r.north)}
      ${cat_dimH(54, 298, 34, '12.2 m + gar.')}
      ${cat_dimV(30, 50, 152, '9.6 m')}
      <!-- Garage hatched slab -->
      <rect x="218" y="50" width="80" height="102" fill="#151310"/>
      <rect x="218" y="50" width="80" height="102" fill="${hatchFill}" stroke="#EAE3D5" stroke-width="3.0"/>
      <!-- Terrace -->
      <rect x="54" y="152" width="164" height="32" fill="#171511"/>
      <rect x="54" y="152" width="164" height="32" fill="${deckFill}" stroke="#C6A15A" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="3 2.5"/>
      ${cat_lbl(136, 168, r.terrace, `28 ${unit}`)}
      <!-- Main two-storey block -->
      <rect x="54" y="50" width="164" height="102" fill="#1A1814" stroke="#EAE3D5" stroke-width="3.4"/>
      <!-- Interior partitions & stair core -->
      <g stroke="#7E776B" stroke-width="1.4" fill="none">
        <line x1="150" y1="50" x2="150" y2="152"/>
        <line x1="150" y1="96" x2="218" y2="96"/>
        <line x1="54" y1="96" x2="108" y2="96"/>
      </g>
      <!-- Staircase treads -->
      <g stroke="#C6A15A" stroke-opacity="0.5" stroke-width="0.85" fill="#242018" fill-opacity="0.7">
        <rect x="150" y="96" width="22" height="56"/>
        <line x1="150" y1="104" x2="172" y2="104"/>
        <line x1="150" y1="112" x2="172" y2="112"/>
        <line x1="150" y1="120" x2="172" y2="120"/>
        <line x1="150" y1="128" x2="172" y2="128"/>
        <line x1="150" y1="136" x2="172" y2="136"/>
        <line x1="150" y1="144" x2="172" y2="144"/>
      </g>
      <!-- Windows & wide garage door -->
      ${cat_winH(68, 152, 66)}
      ${cat_winH(68, 50, 30)}
      ${cat_winH(162, 50, 42)}
      ${cat_winH(230, 152, 56)}
      ${cat_winV(54, 108, 30)}
      <!-- Labels -->
      ${cat_lbl(102, 126, r.living, `44 ${unit}`)}
      ${cat_lbl(81, 74, r.kitchen, `15 ${unit}`)}
      ${cat_lbl(129, 74, r.entry, `10 ${unit}`)}
      ${cat_lbl(184, 74, r.study, `14 ${unit}`)}
      ${cat_lbl(195, 126, r.tech, `9 ${unit}`)}
      ${cat_lbl(258, 100, r.garage, `36 ${unit}`)}
      <rect x="198" y="55" width="16" height="10.5" rx="1" fill="#C6A15A"/>
      <text x="206" y="62.5" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.4" font-weight="600" fill="#14110A">2F</text>
    </svg>`;
  }

  // Default / 'p215': Passive 2-storey residence with FVE array
  return `${cat_svgHeader(model.id, model.code, aria, model.dims, r.north)}
    ${cat_dimH(52, 296, 34, '14.0 m')}
    ${cat_dimV(30, 48, 154, '10.2 m')}
    <!-- Cantilevered terrace -->
    <rect x="52" y="154" width="194" height="32" fill="#171511"/>
    <rect x="52" y="154" width="194" height="32" fill="${deckFill}" stroke="#C6A15A" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="3 2.5"/>
    ${cat_lbl(149, 170, r.terrace, `34 ${unit}`)}
    <!-- Main passive thermal shell (thicker wall) -->
    <rect x="52" y="48" width="244" height="106" fill="#1A1814" stroke="#EAE3D5" stroke-width="4.0"/>
    <!-- FVE solar array diagram on eastern roof wing -->
    <g stroke="#C6A15A" stroke-opacity="0.65" stroke-width="0.85" fill="#C6A15A" fill-opacity="0.12">
      <rect x="226" y="58" width="58" height="34"/>
      <line x1="245" y1="58" x2="245" y2="92"/>
      <line x1="264" y1="58" x2="264" y2="92"/>
      <line x1="226" y1="75" x2="284" y2="75"/>
    </g>
    <!-- Partitions -->
    <g stroke="#7E776B" stroke-width="1.4" fill="none">
      <line x1="158" y1="48" x2="158" y2="154"/>
      <line x1="216" y1="48" x2="216" y2="154"/>
      <line x1="52" y1="98" x2="112" y2="98"/>
      <line x1="158" y1="102" x2="296" y2="102"/>
    </g>
    <!-- Void / gallery dashed X -->
    <g stroke="#C6A15A" stroke-opacity="0.45" stroke-width="0.9" stroke-dasharray="3 2.5">
      <line x1="160" y1="104" x2="214" y2="152"/>
      <line x1="214" y1="104" x2="160" y2="152"/>
    </g>
    <!-- Passive South triple-glazing strip -->
    ${cat_winH(68, 154, 78)}
    ${cat_winH(168, 154, 38)}
    ${cat_winH(230, 154, 48)}
    ${cat_winH(66, 48, 32)}
    ${cat_winH(170, 48, 32)}
    <!-- Labels -->
    ${cat_lbl(105, 128, r.living, `48 ${unit}`)}
    ${cat_lbl(82, 74, r.kitchen, `18 ${unit}`)}
    ${cat_lbl(135, 74, r.entry, `11 ${unit}`)}
    ${cat_lbl(187, 76, r.bath, `12 ${unit}`)}
    ${cat_lbl(187, 130, r.void, 'OPEN')}
    ${cat_lbl(255, 128, r.master, `22 ${unit}`)}
    <text x="255" y="99.5" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.3" fill="#E4C98A" font-weight="600">${cat_esc(r.fve)} · 10 kWp</text>
    <rect x="274" y="106" width="16" height="10.5" rx="1" fill="#C6A15A"/>
    <text x="282" y="113.5" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.4" font-weight="600" fill="#14110A">A+</text>
  </svg>`;
}

export function getModelEstimate(model) {
  return computeEstimate({
    mode: 'new-build',
    area: model.areaM2,
    plot: 'flat',
    wall: model.defaultWall,
    tierId: model.tier,
    addons: [...model.defaultAddons],
  });
}

export function renderCatalog() {
  if (typeof document === 'undefined') return;
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;

  const r = cat_getText();
  const unit = getAreaUnit();
  const fragment = document.createDocumentFragment();

  HOUSE_MODELS.forEach((model) => {
    const card = document.createElement('article');
    card.className = 'catalog-card';
    card.setAttribute('data-model-id', model.id);

    const planWrap = document.createElement('div');
    planWrap.className = 'catalog-plan-wrap';
    planWrap.innerHTML = cat_buildFloorplanSvg(model);

    const body = document.createElement('div');
    body.className = 'catalog-body';

    const topRow = document.createElement('div');
    topRow.className = 'catalog-head-row';

    const code = document.createElement('span');
    code.className = 'catalog-code';
    code.textContent = model.code;

    const badge = document.createElement('span');
    badge.className = model.tier === 'passive' ? 'catalog-energy catalog-energy-passive' : 'catalog-energy';
    badge.textContent = cat_loc(model.energyClass);

    topRow.appendChild(code);
    topRow.appendChild(badge);

    const title = document.createElement('h3');
    title.className = 'catalog-title';
    title.textContent = cat_loc(model.name);

    const specs = document.createElement('dl');
    specs.className = 'catalog-specs catalog-meta';

    const specItems = [
      [t('catalog_layout'), cat_loc(model.layout)],
      [t('hero_card_area_label'), `${model.areaM2} ${unit}`],
      [t('catalog_floors'), model.floors === 1 ? r.floorSuffix1 : r.floorSuffix2],
      [t('catalog_min_plot'), `${model.minPlotM2} ${unit}`],
      [t('catalog_energy'), cat_loc(model.energyClass)],
      [t('hero_card_turn_label'), `${model.duration} ${r.monthsUnit}`],
    ];

    specItems.forEach(([label, val]) => {
      const pair = document.createElement('div');
      pair.className = 'catalog-spec-item';
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = val;
      pair.appendChild(dt);
      pair.appendChild(dd);
      specs.appendChild(pair);
    });

    const footer = document.createElement('div');
    footer.className = 'catalog-footer';

    const modelEst = getModelEstimate(model);
    const priceWrap = document.createElement('div');
    priceWrap.className = 'catalog-price';
    priceWrap.textContent = formatRange(modelEst.totalMin, modelEst.totalMax);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-primary btn-catalog-calc';
    btn.setAttribute('data-model-calc', model.id);
    btn.textContent = t('catalog_btn_calc');
    btn.addEventListener('click', () => {
      applyPresetConfig({
        mode: 'new-build',
        area: model.areaM2,
        tier: model.tier,
        wall: model.defaultWall,
        plot: 'flat',
        addons: [...model.defaultAddons],
      });
    });

    footer.appendChild(priceWrap);
    footer.appendChild(btn);

    body.appendChild(topRow);
    body.appendChild(title);
    body.appendChild(specs);
    body.appendChild(footer);

    card.appendChild(planWrap);
    card.appendChild(body);
    fragment.appendChild(card);
  });

  grid.replaceChildren(fragment);
}

export function initCatalog() {
  if (typeof document === 'undefined') return;
  if (!cat_initialized) {
    cat_initialized = true;
    window.addEventListener('vertex:localechange', () => {
      renderCatalog();
    });
  }
  renderCatalog();
}
