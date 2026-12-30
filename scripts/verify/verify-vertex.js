const { chromium } = require('playwright');
const fs = require('fs');

const EVID = require('path').join(__dirname, '..', '..', 'archive', 'ux-verification-evidence').replace(/\\/g, '/');
fs.mkdirSync(EVID, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => pageErrors.push(String(e && e.stack ? e.stack : e)));
  page.on('requestfailed', (r) => failedRequests.push('REQFAIL ' + r.url() + ' :: ' + (r.failure() ? r.failure().errorText : '?')));
  page.on('response', (r) => { if (r.status() >= 400) failedRequests.push('HTTP' + r.status() + ' ' + r.url()); });

  const report = { consoleErrors, pageErrors, failedRequests, steps: {}, stepErrors: {} };
  const dump = () => { try { fs.writeFileSync(EVID + '/report.json', JSON.stringify(report, null, 2)); } catch (e) {} };
  const step = async (name, fn) => { try { await fn(); } catch (e) { report.stepErrors[name] = String(e).split('\n')[0]; dump(); } };

  const grab = () => page.evaluate(() => {
    const txt = (sel) => { const el = document.querySelector(sel); return el ? el.textContent.trim() : null; };
    const hdr = document.getElementById('site-header');
    const hero = document.getElementById('hero-image');
    const logo = document.querySelector('.brand-emblem-img');
    return {
      url: location.href,
      htmlLang: document.documentElement.lang,
      navLinks: Array.from(document.querySelectorAll('.main-nav .nav-link')).map((a) => a.textContent.trim()),
      headerCta: txt('#header-cta-btn'),
      heroEyebrow: txt('.hero-eyebrow'),
      heroTitle: txt('.hero-title'),
      heroSubtitle: txt('.hero-subtitle'),
      heroPrimaryCta: txt('#hero-calc-cta'),
      heroSecondaryCta: txt('#hero-portfolio-cta'),
      heroStartingPrice: txt('#hero-starting-price'),
      activeLang: (document.querySelector('.lang-btn.active') || {}).id || null,
      activeCurr: (document.querySelector('.curr-btn.active') || {}).id || null,
      currLabels: Array.from(document.querySelectorAll('.curr-btn')).map((b) => b.id + '=' + b.textContent.trim()),
      headerPos: getComputedStyle(hdr).position,
      brandName: txt('.brand-name'),
      brandSub: txt('.brand-sub'),
      heroImg: hero ? { complete: hero.complete, w: hero.naturalWidth, h: hero.naturalHeight } : null,
      logoImg: logo ? { complete: logo.complete, w: logo.naturalWidth } : null,
    };
  });

  // ===== CHECK 1: load RU =====
  let resp = null;
  await step('goto', async () => { resp = await page.goto('http://127.0.0.1:8080/', { waitUntil: 'load', timeout: 45000 }); });
  report.steps.httpStatus = resp ? resp.status() : null;
  await sleep(2000);
  await step('ruState', async () => { report.steps.ruInitial = await grab(); });
  await step('marker', async () => { await page.evaluate(() => { window.__noReloadMarker = 42; }); });
  await step('shot1', async () => { await page.screenshot({ path: EVID + '/01-load-ru-hero.png' }); });
  dump();

  await step('scrollCalc', async () => { await page.locator('#calculator-section').scrollIntoViewIfNeeded(); });
  await sleep(1500);
  await step('ruCalc', async () => {
    report.steps.ruCalcInitial = await page.evaluate(() => ({
      sectionTitle: document.querySelector('#calculator-section .section-title').textContent.trim(),
      resultRange: document.getElementById('calc-result-range').textContent.trim(),
      perM2: document.getElementById('calc-result-per-m2').textContent.trim(),
      duration: document.getElementById('calc-result-duration').textContent.trim(),
      resultOnScreen: (function () { const r = document.getElementById('calc-result-range').getBoundingClientRect(); return r.top > -50 && r.top < window.innerHeight; })(),
    }));
  });
  await step('shot2', async () => { await page.screenshot({ path: EVID + '/02-load-ru-calculator.png' }); });
  dump();

  // ===== CHECK 2: language switch =====
  await step('toTop', async () => { await page.evaluate(() => window.scrollTo(0, 0)); });
  await sleep(500);
  await step('clickCs', async () => { await page.click('#lang-cs'); });
  await sleep(900);
  await step('csState', async () => { report.steps.afterCs = await grab(); report.steps.noReloadAfterCs = await page.evaluate(() => window.__noReloadMarker === 42); });
  await step('shot3', async () => { await page.screenshot({ path: EVID + '/03-lang-cs-header-hero.png' }); });
  dump();

  await step('clickEn', async () => { await page.click('#lang-en'); });
  await sleep(900);
  await step('enState', async () => { report.steps.afterEn = await grab(); report.steps.noReloadAfterEn = await page.evaluate(() => window.__noReloadMarker === 42); });
  await step('shot4', async () => { await page.screenshot({ path: EVID + '/04-lang-en-header-hero.png' }); });
  dump();

  await step('clickRu', async () => { await page.click('#lang-ru'); });
  await sleep(900);

  // ===== CHECK 3: calculator =====
  await step('scrollCalc2', async () => { await page.locator('#calculator-section').scrollIntoViewIfNeeded(); });
  await sleep(600);
  await step('tiers', async () => {
    report.steps.tiers = await page.evaluate(() => Array.from(document.querySelectorAll('#calc-tiers .tier-card')).map((c) => ({
      tier: c.getAttribute('data-tier'),
      active: c.classList.contains('active'),
      title: c.querySelector('.tier-card-title') ? c.querySelector('.tier-card-title').textContent.trim() : null,
      price: c.querySelector('.tier-card-price') ? c.querySelector('.tier-card-price').textContent.trim() : null,
    })));
  });
  await step('plotSlope', async () => { await page.click('#plot-slope'); });
  await step('wallYtong', async () => { await page.click('#wall-ytong'); });
  await step('area180', async () => { await page.click('[data-area-preset="180"]'); });
  await sleep(350);
  await step('tier2', async () => { const n = await page.locator('#calc-tiers .tier-card').count(); if (n > 1) await page.locator('#calc-tiers .tier-card').nth(1).click(); });
  await sleep(350);
  await step('addonProject', async () => { await page.click('label.addon-card[for="addon-project"] .addon-title'); });
  await sleep(250);
  await step('addonEnergy', async () => { await page.click('label.addon-card[for="addon-energy"] .addon-title'); });
  await sleep(600);

  await step('calcCzk', async () => {
    report.steps.calcCzk = await page.evaluate(() => ({
      resultRange: document.getElementById('calc-result-range').textContent.trim(),
      perM2: document.getElementById('calc-result-per-m2').textContent.trim(),
      reserve: document.getElementById('calc-result-reserve').textContent.trim(),
      duration: document.getElementById('calc-result-duration').textContent.trim(),
      areaInput: document.getElementById('calc-area-input').value,
      plotActive: (document.querySelector('#calc-plot-group .seg-btn.active') || {}).id || null,
      wallActive: (document.querySelector('#calc-wall-group .seg-btn.active') || {}).id || null,
      tierActive: (document.querySelector('#calc-tiers .tier-card.active') || {}).getAttribute('data-tier'),
      addonProjectChecked: document.getElementById('addon-project').checked,
      addonEnergyChecked: document.getElementById('addon-energy').checked,
      addonProjectPrice: document.getElementById('addon-project-price').textContent.trim(),
      breakdownRows: Array.from(document.querySelectorAll('#calc-breakdown-bars .breakdown-row')).slice(0, 3).map((r) => r.textContent.trim().replace(/\s+/g, ' ')),
    }));
  });
  await step('shot5', async () => { await page.screenshot({ path: EVID + '/05-calculator-czk.png' }); });
  dump();

  await step('clickEur', async () => { await page.click('#curr-eur'); });
  await sleep(900);
  await step('calcEur', async () => {
    report.steps.calcEur = await page.evaluate(() => ({
      resultRange: document.getElementById('calc-result-range').textContent.trim(),
      perM2: document.getElementById('calc-result-per-m2').textContent.trim(),
      reserve: document.getElementById('calc-result-reserve').textContent.trim(),
      activeCurr: (document.querySelector('.curr-btn.active') || {}).id || null,
      currPressed: Array.from(document.querySelectorAll('.curr-btn')).map((b) => b.id + '=' + b.getAttribute('aria-pressed')),
      heroStartingPrice: document.querySelector('#hero-starting-price').textContent.trim(),
    }));
    report.steps.noReloadAfterCurr = await page.evaluate(() => window.__noReloadMarker === 42);
  });
  await step('scrollCalc3', async () => { await page.locator('#calc-result-range').scrollIntoViewIfNeeded(); });
  await sleep(500);
  await step('shot6', async () => { await page.screenshot({ path: EVID + '/06-calculator-eur.png' }); });
  dump();

  // ===== broken images sweep =====
  await step('sweep', async () => {
    await page.evaluate(() => window.scrollTo(0, 0));
    const h = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < h; y += 1500) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await sleep(140); }
    await sleep(800);
  });
  await step('images', async () => {
    report.steps.images = await page.evaluate(() => {
      const imgs = Array.from(document.images);
      return {
        total: imgs.length,
        broken: imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
        notComplete: imgs.filter((i) => !i.complete).map((i) => i.currentSrc || i.src),
      };
    });
  });
  dump();

  console.log('DONE consoleErrors=' + consoleErrors.length + ' pageErrors=' + pageErrors.length + ' failedRequests=' + failedRequests.length + ' stepErrors=' + Object.keys(report.stepErrors).length);
  await browser.close();
  process.exit(0);
})().catch((e) => { console.error('FATAL', e); process.exit(1); });

