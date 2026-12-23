import { SITE_CONFIG } from '/config.js';
import { QR_MATRICES } from '/club-card/qr-matrices.js';

const COPY = {
  ru: {
    backToSite: '← На сайт',
    eyebrow: 'CR80 · 85.6 × 54 мм · 300 DPI · Реальный QR-код',
    title: 'Клубная карта −10% на все услуги',
    lead: 'Готова к отправке клиенту в Telegram / Viber / WhatsApp и к типографской печати (стандарт 85.6 × 54 мм). Можно выпустить именную карту или оставить поля пустыми для универсального тиража.',
    frontLabel: 'Лицевая сторона',
    backLabel: 'Оборотная сторона с QR-кодом',
    settingsHeading: 'Настройка карты',
    qrTargetLabel: 'Куда ведёт QR-код',
    ownerLabel: 'Имя владельца (необязательно)',
    ownerPlaceholder: 'Например: Александр (или пусто для тиража)',
    dogLabel: 'Кличка собаки (необязательно)',
    dogPlaceholder: 'Например: Тай или Плюша',
    cardNoLabel: 'Номер карты',
    downloadBoth: 'Скачать обе стороны (PNG · 300 DPI)',
    downloadFront: 'Лицевая PNG',
    downloadBack: 'Оборот PNG',
    printCard: 'Распечатать в размере 85.6 × 54 мм',
    hint: 'QR-код сгенерирован с повышенной коррекцией ошибок (уровень Q) — уверенно сканируется камерой смартфона даже при печати на пластике или плотной бумаге.',
    card: {
      cityLine: 'БЕЛГРАД · НОВИ-САД · СЕРБИЯ',
      badge: 'CLUB CARD',
      discountTitle: 'НА ВСЕ УСЛУГИ',
      servicesLine: 'Послушание · Спорт · Мини-гостиница',
      defaultMember: 'ЧЛЕН КЛУБА',
      memberCaption: 'ВЛАДЕЛЕЦ КАРТЫ',
      backTitle: 'Клубная привилегия −10%',
      backSub: 'Скидка действует при предъявлении карты:',
      perks: [
        'Выездное занятие — 2 700 RSD (вместо 3 000)',
        'Базовый пакет 5 занятий — 13 500 RSD (вместо 15 000)',
        'Группы («разговорный клуб») — 900 RSD',
        'Мини-гостиница — 1 800 RSD / сутки',
      ],
      scanCaption: 'НАВЕДИТЕ КАМЕРУ',
    },
  },
  sr: {
    backToSite: '← Nazad na sajt',
    eyebrow: 'CR80 · 85.6 × 54 mm · 300 DPI · Pravi QR kod',
    title: 'Klubska kartica −10% na sve usluge',
    lead: 'Spremna za slanje klijentima na Viber / WhatsApp / Telegram i za štampu (standard 85.6 × 54 mm). Možete uneti ime člana ili ostaviti prazno za univerzalnu seriju.',
    frontLabel: 'Prednja strana',
    backLabel: 'Poleđina sa QR kodom',
    settingsHeading: 'Podešavanje kartice',
    qrTargetLabel: 'Gde vodi QR kod',
    ownerLabel: 'Ime vlasnika (opciono)',
    ownerPlaceholder: 'Npr. Nikola (ili prazno za štampu)',
    dogLabel: 'Ime psa (opciono)',
    dogPlaceholder: 'Npr. Taj ili Pljuša',
    cardNoLabel: 'Broj kartice',
    downloadBoth: 'Preuzmi obe strane (PNG · 300 DPI)',
    downloadFront: 'Prednja PNG',
    downloadBack: 'Poleđina PNG',
    printCard: 'Štampaj u formatu 85.6 × 54 mm',
    hint: 'QR kod koristi visok nivo korekcije grešaka (Q) i pouzdano se skenira na plastičnim i papirnim karticama.',
    card: {
      cityLine: 'BEOGRAD · NOVI SAD · SRBIJA',
      badge: 'CLUB CARD',
      discountTitle: 'NA SVE USLUGE',
      servicesLine: 'Poslušnost · Sport · Mini-pansion',
      defaultMember: 'ČLAN KLUBA',
      memberCaption: 'VLASNIK KARTICE',
      backTitle: 'Klubska pogodnost −10%',
      backSub: 'Popust važi uz pokazivanje kartice:',
      perks: [
        'Individualni čas — 2.700 RSD (umesto 3.000)',
        'Osnovni paket 5 časova — 13.500 RSD (umesto 15.000)',
        'Grupe usavršavanja — 900 RSD',
        'Mini-pansion — 1.800 RSD / dan',
      ],
      scanCaption: 'SKENIRAJ KAMEROM',
    },
  },
  en: {
    backToSite: '← Back to site',
    eyebrow: 'CR80 · 85.6 × 54 mm · 300 DPI · Real QR Code',
    title: 'Club Card — 10% Off All Services',
    lead: 'Ready to share via WhatsApp / Telegram / Viber or send straight to print (CR80 85.6 × 54 mm standard). Personalize per member or leave blank for a universal print batch.',
    frontLabel: 'Front Side',
    backLabel: 'Back Side with QR Code',
    settingsHeading: 'Card Settings',
    qrTargetLabel: 'QR Destination',
    ownerLabel: 'Owner Name (optional)',
    ownerPlaceholder: 'e.g. David (or blank for print batch)',
    dogLabel: 'Dog Name (optional)',
    dogPlaceholder: 'e.g. Tai or Plyusha',
    cardNoLabel: 'Card Number',
    downloadBoth: 'Download Both Sides (PNG · 300 DPI)',
    downloadFront: 'Front PNG',
    downloadBack: 'Back PNG',
    printCard: 'Print at 85.6 × 54 mm',
    hint: 'QR code is encoded with Level-Q error correction for instant smartphone scanning in both digital and printed formats.',
    card: {
      cityLine: 'BELGRADE · NOVI SAD · SERBIA',
      badge: 'CLUB CARD',
      discountTitle: 'OFF ALL SERVICES',
      servicesLine: 'Obedience · Sport · Mini-Hotel',
      defaultMember: 'CLUB MEMBER',
      memberCaption: 'CARDHOLDER',
      backTitle: 'Club Membership −10%',
      backSub: 'Present this card to receive 10% off:',
      perks: [
        'Private mobile session — 2,700 RSD (reg. 3,000)',
        'Base 5-session pack — 13,500 RSD (reg. 15,000)',
        'Sport refinement group — 900 RSD',
        'Mini-hotel stay — 1,800 RSD / day',
      ],
      scanCaption: 'SCAN WITH CAMERA',
    },
  },
};

const QR_SHORT_LABELS = {
  site: 'leonid-vakalov.vercel.app',
  telegram: 't.me/Leonic66',
  group: 't.me/montedog',
  instagram: 'instagram.com/vakalovleonid',
};

const state = {
  lang: localStorage.getItem('terrak9_lang') || 'ru',
  qrTarget: 'site',
  owner: '',
  dog: '',
  cardNo: 'LV-001',
};

if (!COPY[state.lang]) state.lang = 'ru';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawFront(canvas) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const c = COPY[state.lang].card;

  ctx.clearRect(0, 0, W, H);

  // Background deep forest gradient
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#132019');
  bg.addColorStop(0.55, '#1A2D23');
  bg.addColorStop(1, '#121E17');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Soft warm copper ambient glow top-right
  const glow = ctx.createRadialGradient(W * 0.84, H * 0.18, 20, W * 0.84, H * 0.18, 420);
  glow.addColorStop(0, 'rgba(184, 88, 53, 0.28)');
  glow.addColorStop(1, 'rgba(184, 88, 53, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Subtle topographic Danube contour curves
  ctx.save();
  ctx.strokeStyle = 'rgba(246, 243, 236, 0.065)';
  ctx.lineWidth = 2;
  const curves = [
    [-40, 520, 220, 440, 480, 550, 1060, 390],
    [-40, 440, 260, 350, 540, 460, 1060, 280],
    [-40, 340, 290, 240, 620, 340, 1060, 160],
    [160, 660, 480, 510, 760, 560, 1060, 470],
  ];
  curves.forEach(([x0, y0, c1x, c1y, c2x, c2y, x1, y1]) => {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.bezierCurveTo(c1x, c1y, c2x, c2y, x1, y1);
    ctx.stroke();
  });
  ctx.restore();

  // Inner copper hairline frame
  ctx.strokeStyle = 'rgba(217, 152, 118, 0.34)';
  ctx.lineWidth = 2;
  roundRect(ctx, 28, 28, W - 56, H - 56, 20);
  ctx.stroke();

  // Top-left monogram emblem
  const mx = 68;
  const my = 66;
  ctx.strokeStyle = '#E8C4AD';
  ctx.lineWidth = 2.6;
  roundRect(ctx, mx, my, 56, 56, 13);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(mx + 15, my + 16);
  ctx.lineTo(mx + 15, my + 40);
  ctx.lineTo(mx + 27, my + 40);
  ctx.moveTo(mx + 30, my + 16);
  ctx.lineTo(mx + 37, my + 40);
  ctx.lineTo(mx + 44, my + 16);
  ctx.strokeStyle = '#F6F3EC';
  ctx.lineWidth = 2.8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(mx + 25.5, my + 18, 3.6, 0, Math.PI * 2);
  ctx.fillStyle = '#D98562';
  ctx.fill();

  // Brand name & city line
  ctx.fillStyle = '#F6F3EC';
  ctx.font = '700 28px "Manrope", sans-serif';
  ctx.fillText(SITE_CONFIG.brandName, 142, 92);

  ctx.fillStyle = 'rgba(246, 243, 236, 0.62)';
  ctx.font = '500 15px "JetBrains Mono", monospace';
  ctx.fillText(c.cityLine, 142, 118);

  // Top-right CLUB CARD badge
  ctx.fillStyle = 'rgba(184, 88, 53, 0.24)';
  ctx.strokeStyle = 'rgba(217, 133, 98, 0.65)';
  ctx.lineWidth = 1.8;
  roundRect(ctx, W - 238, 68, 170, 44, 22);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F4C3AB';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(c.badge, W - 153, 96);
  ctx.textAlign = 'left';

  // Centerpiece: −10% + title
  const foil = ctx.createLinearGradient(68, 220, 420, 390);
  foil.addColorStop(0, '#F7DFC9');
  foil.addColorStop(0.5, '#E4A480');
  foil.addColorStop(1, '#C56B45');
  ctx.fillStyle = foil;
  ctx.font = '600 184px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('−10%', 64, 376);

  // Vertical hairline divider
  ctx.strokeStyle = 'rgba(246, 243, 236, 0.22)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(476, 250);
  ctx.lineTo(476, 386);
  ctx.stroke();

  // Right text next to -10%
  ctx.fillStyle = '#F6F3EC';
  ctx.font = '700 32px "Manrope", sans-serif';
  ctx.fillText(c.discountTitle, 512, 306);

  ctx.fillStyle = 'rgba(246, 243, 236, 0.76)';
  ctx.font = '500 22px "Manrope", sans-serif';
  ctx.fillText(c.servicesLine, 512, 348);

  ctx.fillStyle = '#E8B294';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  ctx.fillText('BH · TRACK · RELAY · FREE-GILITY', 512, 384);

  // Bottom bar divider
  ctx.strokeStyle = 'rgba(246, 243, 236, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(68, 492);
  ctx.lineTo(W - 68, 492);
  ctx.stroke();

  // Bottom left: Member name & dog
  ctx.fillStyle = 'rgba(246, 243, 236, 0.5)';
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillText(c.memberCaption, 68, 526);

  const memberParts = [state.owner.trim(), state.dog.trim()].filter(Boolean);
  const memberLine = memberParts.length ? memberParts.join(' & ').toUpperCase() : c.defaultMember;
  ctx.fillStyle = '#F6F3EC';
  ctx.font = '600 25px "Manrope", sans-serif';
  ctx.fillText(memberLine.slice(0, 34), 68, 562);

  // Bottom right: Card number
  const cardNoText = (state.cardNo.trim() || 'LV-001').toUpperCase();
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(246, 243, 236, 0.5)';
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillText('CARD ID', W - 68, 526);

  ctx.fillStyle = '#F0B092';
  ctx.font = '500 26px "JetBrains Mono", monospace';
  ctx.fillText(`№ ${cardNoText}`, W - 68, 562);
  ctx.textAlign = 'left';
}

function drawBack(canvas) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const c = COPY[state.lang].card;
  const qrData = QR_MATRICES[state.qrTarget] || QR_MATRICES.site;

  ctx.clearRect(0, 0, W, H);

  // Warm limestone paper base
  ctx.fillStyle = '#F6F3EC';
  ctx.fillRect(0, 0, W, H);

  // Top pine accent stripe
  ctx.fillStyle = '#17251D';
  ctx.fillRect(0, 0, W, 16);

  // Inner subtle frame
  ctx.strokeStyle = 'rgba(23, 37, 29, 0.14)';
  ctx.lineWidth = 2;
  roundRect(ctx, 28, 38, W - 56, H - 66, 20);
  ctx.stroke();

  // Left Column: Heading + Benefits
  ctx.fillStyle = '#B85835';
  ctx.font = '500 15px "JetBrains Mono", monospace';
  ctx.fillText(`${SITE_CONFIG.brandName} · ${c.badge}`, 64, 88);

  ctx.fillStyle = '#17251D';
  ctx.font = '600 44px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(c.backTitle, 64, 142);

  ctx.fillStyle = '#5A6960';
  ctx.font = '500 19px "Manrope", sans-serif';
  ctx.fillText(c.backSub, 64, 178);

  // Discounted pricing bullets
  let py = 228;
  c.perks.forEach((line) => {
    ctx.fillStyle = '#B85835';
    ctx.beginPath();
    ctx.arc(72, py - 6, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#17251D';
    ctx.font = '600 20px "Manrope", sans-serif';
    ctx.fillText(line, 92, py);
    py += 44;
  });

  // Divider above contacts
  ctx.strokeStyle = 'rgba(23, 37, 29, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(64, 424);
  ctx.lineTo(615, 424);
  ctx.stroke();

  // Contacts block (real phone, Telegram, IG, site)
  ctx.fillStyle = '#17251D';
  ctx.font = '700 23px "JetBrains Mono", monospace';
  ctx.fillText(SITE_CONFIG.phoneDisplay, 64, 466);

  ctx.fillStyle = '#5A6960';
  ctx.font = '500 16px "Manrope", sans-serif';
  ctx.fillText('Viber · WhatsApp · Telegram', 64, 494);

  ctx.fillStyle = '#17251D';
  ctx.font = '500 17px "JetBrains Mono", monospace';
  ctx.fillText(`TG: @${SITE_CONFIG.telegramUsername}  ·  ${SITE_CONFIG.telegramGroupHandle}`, 64, 534);
  ctx.fillText(`IG: ${SITE_CONFIG.instagramHandle}  ·  leonid-vakalov.vercel.app`, 64, 566);

  // Right Column: Scannable QR card
  const boxX = 650;
  const boxY = 82;
  const boxW = 296;
  const boxH = 382;

  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = 'rgba(23, 37, 29, 0.14)';
  ctx.lineWidth = 2;
  roundRect(ctx, boxX, boxY, boxW, boxH, 20);
  ctx.fill();
  ctx.stroke();

  // Draw crisp ISO QR matrix with generous quiet zone
  const quiet = 26;
  const qrArea = boxW - quiet * 2;
  const cell = Math.floor(qrArea / qrData.size);
  const actualSize = cell * qrData.size;
  const startX = boxX + Math.floor((boxW - actualSize) / 2);
  const startY = boxY + 28;

  ctx.fillStyle = '#15221B';
  for (let r = 0; r < qrData.size; r++) {
    const row = qrData.rows[r];
    for (let col = 0; col < qrData.size; col++) {
      if (row[col] === '1') {
        ctx.fillRect(startX + col * cell, startY + r * cell, cell, cell);
      }
    }
  }

  // Caption inside QR box
  ctx.textAlign = 'center';
  ctx.fillStyle = '#B85835';
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillText(c.scanCaption, boxX + boxW / 2, startY + actualSize + 36);

  ctx.fillStyle = '#17251D';
  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillText(QR_SHORT_LABELS[state.qrTarget], boxX + boxW / 2, startY + actualSize + 62);

  // Bottom-right card ID
  const cardNoText = (state.cardNo.trim() || 'LV-001').toUpperCase();
  ctx.textAlign = 'right';
  ctx.fillStyle = '#5A6960';
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillText(`№ ${cardNoText}`, W - 64, 566);
  ctx.textAlign = 'left';
}

function renderUI() {
  const t = COPY[state.lang];
  document.documentElement.lang = state.lang;
  document.getElementById('backToSiteBtn').textContent = t.backToSite;
  document.getElementById('backToSiteBtn').href = state.lang === 'ru' ? '/' : `/${state.lang}/`;
  document.getElementById('studioEyebrow').textContent = t.eyebrow;
  document.getElementById('studioTitle').textContent = t.title;
  document.getElementById('studioLead').textContent = t.lead;
  document.getElementById('frontLabel').textContent = t.frontLabel;
  document.getElementById('backLabel').textContent = t.backLabel;
  document.getElementById('activeQrUrlBadge').textContent = QR_SHORT_LABELS[state.qrTarget];
  document.getElementById('settingsHeading').textContent = t.settingsHeading;
  document.getElementById('qrTargetLabel').textContent = t.qrTargetLabel;
  document.getElementById('ownerLabel').textContent = t.ownerLabel;
  document.getElementById('ownerInput').placeholder = t.ownerPlaceholder;
  document.getElementById('dogLabel').textContent = t.dogLabel;
  document.getElementById('dogInput').placeholder = t.dogPlaceholder;
  document.getElementById('cardNoLabel').textContent = t.cardNoLabel;
  document.getElementById('downloadBothBtn').textContent = t.downloadBoth;
  document.getElementById('downloadFrontBtn').textContent = t.downloadFront;
  document.getElementById('downloadBackBtn').textContent = t.downloadBack;
  document.getElementById('printCardBtn').textContent = t.printCard;
  document.getElementById('studioHint').textContent = t.hint;

  document.querySelectorAll('[data-card-lang]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.cardLang === state.lang);
  });
  document.querySelectorAll('[data-qr]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.qr === state.qrTarget);
  });

  drawFront(document.getElementById('frontCanvas'));
  drawBack(document.getElementById('backCanvas'));
}

function downloadCanvas(canvas, filename) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function downloadCombined() {
  const front = document.getElementById('frontCanvas');
  const back = document.getElementById('backCanvas');
  const pad = 48;
  const combined = document.createElement('canvas');
  combined.width = front.width + pad * 2;
  combined.height = front.height * 2 + pad * 3;
  const ctx = combined.getContext('2d');
  ctx.fillStyle = '#EDE7DA';
  ctx.fillRect(0, 0, combined.width, combined.height);
  ctx.drawImage(front, pad, pad);
  ctx.drawImage(back, pad, front.height + pad * 2);
  const slug = (state.cardNo.trim() || 'LV-001').replace(/[^a-zA-Z0-9_-]/g, '');
  downloadCanvas(combined, `leonid-vakalov-club-card-${slug}-${state.lang}.png`);
}

function bindEvents() {
  document.querySelectorAll('[data-card-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.cardLang;
      renderUI();
    });
  });

  document.querySelectorAll('[data-qr]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.qrTarget = btn.dataset.qr;
      renderUI();
    });
  });

  document.getElementById('ownerInput').addEventListener('input', (e) => {
    state.owner = e.target.value;
    drawFront(document.getElementById('frontCanvas'));
  });

  document.getElementById('dogInput').addEventListener('input', (e) => {
    state.dog = e.target.value;
    drawFront(document.getElementById('frontCanvas'));
  });

  document.getElementById('cardNoInput').addEventListener('input', (e) => {
    state.cardNo = e.target.value;
    drawFront(document.getElementById('frontCanvas'));
    drawBack(document.getElementById('backCanvas'));
  });

  document.getElementById('downloadFrontBtn').addEventListener('click', () => {
    const slug = (state.cardNo.trim() || 'LV-001').replace(/[^a-zA-Z0-9_-]/g, '');
    downloadCanvas(document.getElementById('frontCanvas'), `leonid-vakalov-card-front-${slug}.png`);
  });

  document.getElementById('downloadBackBtn').addEventListener('click', () => {
    const slug = (state.cardNo.trim() || 'LV-001').replace(/[^a-zA-Z0-9_-]/g, '');
    downloadCanvas(document.getElementById('backCanvas'), `leonid-vakalov-card-back-qr-${slug}.png`);
  });

  document.getElementById('downloadBothBtn').addEventListener('click', downloadCombined);
  document.getElementById('printCardBtn').addEventListener('click', () => window.print());
}

async function init() {
  bindEvents();
  renderUI();
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
    renderUI();
  }
}

init();
