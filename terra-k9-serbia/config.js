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

  // Подборка реальных публикаций и Reels из @vakalovleonid (нативные карточки — без пустых iframe-блоков)
  instagramPosts: [
    {
      id: 'DeOn8Ujiwsz',
      type: 'reel',
      category: 'sport',
      date: { ru: 'Reel · Окт 2026', sr: 'Reel · Okt 2026', en: 'Reel · Oct 2026' },
      likes: '33',
      url: 'https://www.instagram.com/vakalovleonid/reel/DeOn8Ujiwsz/',
      tag: { ru: 'Комплексная работа · ВНД', sr: 'Kompleksan rad · VND', en: 'Working Drive · VND' },
      subject: { ru: 'ВЕО Тай', sr: 'VEO Taj', en: 'VEO Tai' },
      title: {
        ru: 'ВЕО Тай: комплексная работа (сильный тип ВНД)',
        sr: 'VEO Taj: kompleksan rad (snažan tip nervnog sistema)',
        en: 'East European Shepherd Tai: working-temperament session',
      },
      excerpt: {
        ru: 'Живая работа на площадке с кобелём восточно-европейской овчарки: контакт, выдержка и управление собакой с сильным типом нервной системы.',
        sr: 'Praktičan rad na terenu sa mužjakom istočnoevropskog ovčara: kontakt, stabilnost i kontrola psa snažnog tipa nervnog sistema.',
        en: 'Hands-on outdoor session with an East European Shepherd: clear engagement, steadiness, and channeling a high-drive temperament.',
      },
    },
    {
      id: 'DeoR5bniHsL',
      type: 'p',
      category: 'sport',
      date: { ru: 'Пост · Окт 2026', sr: 'Objava · Okt 2026', en: 'Post · Oct 2026' },
      likes: '14',
      url: 'https://www.instagram.com/vakalovleonid/p/DeoR5bniHsL/',
      tag: { ru: 'Дог-фризби · Спорт', sr: 'Dog frizbi · Sport', en: 'Disc Dog · Sport' },
      subject: { ru: 'Плюша · Фризби', sr: 'Pljuša · Frizbi', en: 'Plyusha · Frisbee' },
      title: {
        ru: 'С Плюшей на тренировке по фризби: техника высыла и броска',
        sr: 'Sa Pljušom na treningu frizbija: tehnika slanja i bacanja',
        en: 'Frisbee session with Plyusha: refining send-outs & throws',
      },
      excerpt: {
        ru: '«Какое же удовольствие быть просто спортсменом. Мы с Плюшей на тренировке по фризби — меняем технику высыла и броска».',
        sr: '„Kakvo je zadovoljstvo biti prosto sportista. Sa Pljušom na treningu frizbija — menjamo tehniku slanja i bacanja.“',
        en: '“What a joy to simply be an athlete. Out on the field with Plyusha refining our send-out and disc-throw mechanics.”',
      },
    },
    {
      id: 'DgZ1l-Rift7',
      type: 'reel',
      category: 'sport',
      date: { ru: 'Reel · Дек 2026', sr: 'Reel · Dec 2026', en: 'Reel · Dec 2026' },
      likes: '9',
      url: 'https://www.instagram.com/vakalovleonid/reel/DgZ1l-Rift7/',
      tag: { ru: 'BH & Мини-аджилити', sr: 'BH & Mini-agiliti', en: 'BH & Mini-Agility' },
      subject: { ru: 'Чихуахуа Люцик · 5 лет', sr: 'Čivava Ljucik · 5 god.', en: 'Chihuahua Lyutsik · 5 yrs' },
      title: {
        ru: 'Чихуахуа Люцик (5 лет): старт в BH и мини-аджилити',
        sr: 'Čivava Ljucik (5 god.): početak BH i mini-agilitija',
        en: '5-year-old Chihuahua Lyutsik starting BH & mini-agility',
      },
      excerpt: {
        ru: '«В минусах — возраст и отсутствие игровой мотивации. В плюсах — желание работать и пищевая мотивация. Посмотрим, что получится».',
        sr: '„U minusu su godine i nedostatak igračke motivacije. U plusu — želja za radom i motivacija hranom. Videćemo rezultat.“',
        en: '“Challenges: age and low toy drive. Strengths: eagerness to work and solid food motivation. Size never blocks real sport.”',
      },
    },
    {
      id: 'Cx8dYmdK2x2',
      type: 'p',
      category: 'method',
      date: { ru: 'Закреплено · Журнал «ДРУГ»', sr: 'Zakačeno · Časopis DRUG', en: 'Pinned · DRUG Magazine' },
      likes: '16',
      url: 'https://www.instagram.com/vakalovleonid/p/Cx8dYmdK2x2/',
      tag: { ru: 'Авторский спорт', sr: 'Autorski sport', en: 'Sport Founder' },
      subject: { ru: 'Дисциплина «Фаст-трек»', sr: 'Disciplina Fast-Track', en: 'Fast-Track Discipline' },
      title: {
        ru: '«Фаст — значит быстрый»: как создавалась дисциплина Фаст-трек',
        sr: '„Fast znači brz“: kako je nastala disciplina Fast-Track',
        en: '“Fast Means Quick”: creating the Fast-Track discipline',
      },
      excerpt: {
        ru: 'Доступная спортивная альтернатива профессиональному аджилити, объединившая полосу препятствий, зону выдержки и прикладную работу.',
        sr: 'Pristupačna sportska alternativa profesionalnom agilitiju koja spaja prepreke, zonu poslušnosti i praktičan rad.',
        en: 'An accessible sport alternative to classic agility combining obstacles, stay-control zones, and practical working elements.',
      },
    },
    {
      id: 'Cxt-ZP0qEN6',
      type: 'p',
      category: 'method',
      date: { ru: 'Закреплено · 181 лайк', sr: 'Zakačeno · 181 lajk', en: 'Pinned · 181 likes' },
      likes: '181',
      url: 'https://www.instagram.com/vakalovleonid/p/Cxt-ZP0qEN6/',
      tag: { ru: '30+ лет практики · FCI / UKU', sr: '30+ god. prakse · FCI / UKU', en: '30+ Years · FCI / UKU' },
      subject: { ru: 'О профессии', sr: 'O profesiji', en: 'On the Craft' },
      title: {
        ru: '«Это странное слово КИНОЛОГ»: инструктор, фигурант и судья',
        sr: '„Ta čudna reč KINOLOG“: instruktor, figurant i sudija',
        en: '“That Strange Word Cynologist”: instructor, helper & judge',
      },
      excerpt: {
        ru: 'Почему практическая дрессировка и спорт со служебными собаками — это ремесло, подкреплённое школой МГКСС, Московского зоопарка и дипломами FCI / UKU.',
        sr: 'Zašto su praktična dresura i sport sa radnim psima zanat zasnovan na školi MGKSS, Moskovskog zoo-vrta i diplomama FCI / UKU.',
        en: 'Why working-dog training and sport is a real craft backed by MGKSS, Moscow Zoo mentorship, and FCI / UKU credentials.',
      },
    },
    {
      id: 'Cx5xg1QqgOx',
      type: 'p',
      category: 'method',
      date: { ru: 'Закреплено · История с 1994 г.', sr: 'Zakačeno · Od 1994.', en: 'Pinned · Since 1994' },
      likes: '26',
      url: 'https://www.instagram.com/vakalovleonid/p/Cx5xg1QqgOx/',
      tag: { ru: 'История школы', sr: 'Istorija škole', en: 'School Heritage' },
      subject: { ru: 'Питомник «Из Никитское»', sr: 'Škola „Iz Nikitskoje“', en: 'Iz Nikitskoye School' },
      title: {
        ru: 'Московский зоопарк, школа «Из Никитское» и работа на Балканах',
        sr: 'Moskovski zoo-vrt, škola „Iz Nikitskoje“ i rad na Balkanu',
        en: 'Moscow Zoo, Iz Nikitskoye school & Balkan practice',
      },
      excerpt: {
        ru: 'Путь от питомника Московского зоопарка до собственной школы с дрессировкой, соревнованиями и передержкой (1994), Черногории (2017) и Сербии.',
        sr: 'Put od odgajivačnice Moskovskog zoo-vrta do sopstvene škole sa dresurom, takmičenjima i pansionom (1994), Crne Gore (2017) i Srbije.',
        en: 'From the Moscow Zoo working kennel to founding a school-kennel in 1994, Balkan competitions since 2017, and coaching in Serbia today.',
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
