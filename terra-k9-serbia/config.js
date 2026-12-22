/**
 * Леонид Вакалов — Единый файл настроек сайта.
 * Актуальные контакты из Telegram (@Leonic66) и Instagram (@vakalovleonid).
 * Как только укажете сербский номер в phoneRaw (например, '381601234567'),
 * кнопки Viber и WhatsApp включатся автоматически.
 */
export const SITE_CONFIG = {
  brandName: 'LEONID VAKALOV',
  brandShort: 'LV · K9',
  // Реальные контакты
  telegramUsername: 'Leonic66',
  instagramHandle: '@vakalovleonid',
  instagramUrl: 'https://www.instagram.com/vakalovleonid/',
  facebookGroupUrl: 'https://m.facebook.com/groups/1815558478721666/?ref=share',
  googleMapsUrl: 'https://maps.google.com/?q=Belgrade+Novi+Sad+Serbia',

  // Оставьте пустым, пока не добавите реальный номер — тогда на сайте не будет фейкового номера
  phoneDisplay: '',
  phoneRaw: '',

  // Валюта и базовые тарифы
  rsdPerEur: 117,
  weeklyCapacity: 10,

  prices: {
    singleSession: 3000,   // 1 индивидуальное занятие
    basePack5: 15000,      // Базовый пакет: 5 занятий (5 × 3 000 RSD)
    groupSingle: 2000,     // 1 групповое занятие на площадке
    groupPack8: 12000,     // Абонемент в группу совершенствования (8 занятий)
    hotelDay: 3000,        // Камерная мини-гостиница с поддержанием навыков / сутки
    hotelSport14: 49000,   // Спортивная дрессировка + проживание 14 дней + 2 handover-урока
    hotelSport28: 91000,   // Полный курс Board & Train 28 дней + 3 handover-урока
  },

  // Подборка реальных публикаций и Reels из @vakalovleonid (официальные публичные embed-ы Instagram)
  instagramPosts: [
    {
      id: 'DeOn8Ujiwsz',
      type: 'reel',
      category: 'sport',
      url: 'https://www.instagram.com/vakalovleonid/reel/DeOn8Ujiwsz/',
      embedUrl: 'https://www.instagram.com/reel/DeOn8Ujiwsz/embed/captioned/',
      tag: { ru: 'Комплексная работа · ВНД', sr: 'Kompleksan rad · VND', en: 'Working Drive · VND' },
      title: {
        ru: 'ВЕО Тай: комплексная работа (сильный тип ВНД)',
        sr: 'VEO Taj: kompleksan rad (snažan tip nervnog sistema)',
        en: 'East European Shepherd Tai: full working-temperament session',
      },
    },
    {
      id: 'DeoR5bniHsL',
      type: 'p',
      category: 'sport',
      url: 'https://www.instagram.com/vakalovleonid/p/DeoR5bniHsL/',
      embedUrl: 'https://www.instagram.com/p/DeoR5bniHsL/embed/captioned/',
      tag: { ru: 'Дог-фризби · Спорт', sr: 'Dog frizbi · Sport', en: 'Disc Dog · Sport' },
      title: {
        ru: 'С Плюшей на тренировке по фризби: техника высыла и броска',
        sr: 'Sa Pljušom na treningu frizbija: tehnika slanja i bacanja',
        en: 'Frisbee session with Plyusha: refining send-outs and throws',
      },
    },
    {
      id: 'DgZ1l-Rift7',
      type: 'reel',
      category: 'sport',
      url: 'https://www.instagram.com/vakalovleonid/reel/DgZ1l-Rift7/',
      embedUrl: 'https://www.instagram.com/reel/DgZ1l-Rift7/embed/captioned/',
      tag: { ru: 'BH & Мини-аджилити', sr: 'BH & Mini-agiliti', en: 'BH & Mini-Agility' },
      title: {
        ru: 'Чихуахуа Люцик (5 лет): старт в BH и мини-аджилити',
        sr: 'Čivava Ljucik (5 god.): početak BH i mini-agilitija',
        en: '5-year-old Chihuahua Lyutsik starting BH & mini-agility',
      },
    },
    {
      id: 'Cx8dYmdK2x2',
      type: 'p',
      category: 'method',
      url: 'https://www.instagram.com/vakalovleonid/p/Cx8dYmdK2x2/',
      embedUrl: 'https://www.instagram.com/p/Cx8dYmdK2x2/embed/captioned/',
      tag: { ru: 'Авторский спорт · Журнал «ДРУГ»', sr: 'Autorski sport · Časopis DRUG', en: 'Founder of Fast-Track' },
      title: {
        ru: '«Фаст — значит быстрый»: как создавалась дисциплина Фаст-трек',
        sr: '„Fast znači brz“: kako je nastala disciplina Fast-Track',
        en: '“Fast Means Quick”: the creation of the Fast-Track discipline',
      },
    },
    {
      id: 'Cxt-ZP0qEN6',
      type: 'p',
      category: 'method',
      url: 'https://www.instagram.com/vakalovleonid/p/Cxt-ZP0qEN6/',
      embedUrl: 'https://www.instagram.com/p/Cxt-ZP0qEN6/embed/captioned/',
      tag: { ru: '30+ лет практики · FCI / UKU', sr: '30+ god. prakse · FCI / UKU', en: '30+ Years · FCI / UKU' },
      title: {
        ru: 'О профессии: инструктор по дрессировке и спорту со служебными собаками',
        sr: 'O profesiji: instruktor za dresuru i sport sa radnim psima',
        en: 'On the craft: working-dog training & sport instructor',
      },
    },
    {
      id: 'Cx5xg1QqgOx',
      type: 'p',
      category: 'method',
      url: 'https://www.instagram.com/vakalovleonid/p/Cx5xg1QqgOx/',
      embedUrl: 'https://www.instagram.com/p/Cx5xg1QqgOx/embed/captioned/',
      tag: { ru: 'История · С 1994 года', sr: 'Istorija · Od 1994.', en: 'Background · Since 1994' },
      title: {
        ru: 'Московский зоопарк, МГКСС, школа «Из Никитское» и работа на Балканах',
        sr: 'Moskovski zoo-vrt, MGKSS, škola „Iz Nikitskoje“ i rad na Balkanu',
        en: 'Moscow Zoo, MGKSS, Iz Nikitskoye school & Balkan practice',
      },
    },
  ],
};

export function getActiveMessengers(lang = 'ru') {
  const hasPhone = Boolean(SITE_CONFIG.phoneRaw && SITE_CONFIG.phoneRaw.trim().length > 5);
  if (!hasPhone) {
    return ['telegram', 'instagram'];
  }
  const byLang = {
    ru: ['telegram', 'whatsapp', 'viber'],
    sr: ['viber', 'whatsapp', 'telegram'],
    en: ['whatsapp', 'viber', 'telegram'],
  };
  return byLang[lang] || byLang.ru;
}

export function formatMoney(rsdAmount, currency = 'RSD') {
  if (currency === 'EUR') {
    const eur = Math.round(rsdAmount / SITE_CONFIG.rsdPerEur);
    return `~${eur.toLocaleString('ru-RU')} €`;
  }
  return `${rsdAmount.toLocaleString('ru-RU')} RSD`;
}

export function formatSecondaryMoney(rsdAmount, currency = 'RSD') {
  if (currency === 'EUR') {
    return `${rsdAmount.toLocaleString('ru-RU')} RSD`;
  }
  const eur = Math.round(rsdAmount / SITE_CONFIG.rsdPerEur);
  return `≈ ${eur.toLocaleString('ru-RU')} €`;
}

export function buildMessengerLink(channel, text) {
  const encoded = encodeURIComponent(text);
  if (channel === 'telegram') {
    return `https://t.me/${SITE_CONFIG.telegramUsername}?text=${encoded}`;
  }
  if (channel === 'instagram') {
    return SITE_CONFIG.instagramUrl;
  }
  if (channel === 'whatsapp' && SITE_CONFIG.phoneRaw) {
    return `https://wa.me/${SITE_CONFIG.phoneRaw}?text=${encoded}`;
  }
  if (channel === 'viber' && SITE_CONFIG.phoneRaw) {
    return `viber://chat?number=%2B${SITE_CONFIG.phoneRaw}&text=${encoded}`;
  }
  return `https://t.me/${SITE_CONFIG.telegramUsername}?text=${encoded}`;
}
