/**
 * TERRA K9 — Единый файл настроек сайта.
 * Поменяйте здесь контакты, ссылки на соцсети, Google Maps и цены —
 * они автоматически обновятся на всех трёх языках (RU / SR / EN).
 */
export const SITE_CONFIG = {
  brandName: 'TERRA K9',
  // Контакты (замените на ваши реальные)
  phoneDisplay: '+381 60 000 00 00',
  phoneRaw: '381600000000', // без "+" и пробелов — используется для WhatsApp и Viber
  telegramUsername: 'terrak9_rs', // без "@"
  instagramHandle: '@terrak9_rs',
  instagramUrl: 'https://instagram.com/terrak9_rs',
  googleMapsUrl: 'https://maps.google.com/?q=Belgrade+Novi+Sad+Serbia',
  email: 'hello@terrak9.rs',

  // Валюта и базовые тарифы (RSD — основной расчёт, EUR пересчитывается по курсу)
  rsdPerEur: 117,
  weeklyCapacity: 10,

  prices: {
    singleSession: 3000,   // 1 индивидуальное занятие
    basePack5: 15000,      // Базовый пакет: 5 занятий (5 × 3 000 RSD)
    groupSingle: 2000,     // 1 групповое занятие на площадке
    groupPack8: 12000,     // Абонемент в группу совершенствования (8 занятий)
    hotelDay: 3000,        // Камерный пансион с поддержанием навыков / сутки
    hotelSport14: 49000,   // Спортивная дрессировка + проживание 14 дней + 2 handover-урока
    hotelSport28: 91000,   // Полный курс Board & Train 28 дней + 3 handover-урока
  },

  // Приоритетный порядок мессенджеров для каждого языка
  messengerOrderByLang: {
    ru: ['telegram', 'whatsapp', 'viber'],
    sr: ['viber', 'whatsapp', 'telegram'],
    en: ['whatsapp', 'viber', 'telegram'],
  },
};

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
  if (channel === 'whatsapp') {
    return `https://wa.me/${SITE_CONFIG.phoneRaw}?text=${encoded}`;
  }
  // Viber
  return `viber://chat?number=%2B${SITE_CONFIG.phoneRaw}&text=${encoded}`;
}
