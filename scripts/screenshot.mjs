/**
 * Screenshot helper (dev tool).
 *
 * Captures every section in both themes at desktop width plus a mobile pass.
 * Usage: node scripts/screenshot.mjs [outDir]
 */
import { chromium } from 'playwright';

const OUT = process.argv[2] || 'C:/Users/fear7/AppData/Local/Temp/opencode';
const URL = process.argv[3] || 'http://127.0.0.1:3000/';

const SECTIONS = [
  'hero-section',
  'services-section',
  'trade-section',
  'process-section',
  'catalog-section',
  'portfolio-section',
  'pricing-section',
  'calculator-section',
  'faq-section',
  'contact-section',
];

const browser = await chromium.launch();

async function run(prefix, width, height, mobile, theme) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    locale: 'cs-CZ',
    isMobile: mobile,
    hasTouch: mobile,
  });
  await ctx.addInitScript((t) => {
    localStorage.setItem('vertex_cookie_consent', 'all');
    localStorage.setItem('vertex_theme', t);
  }, theme);
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: 'load' });
  await page.evaluate(async () => {
    const step = Math.floor(window.innerHeight * 0.7);
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 110));
    }
  });
  await page.waitForTimeout(500);
  let i = 1;
  for (const id of SECTIONS) {
    const el = await page.$('#' + id);
    if (!el) continue;
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.screenshot({ path: `${OUT}/${prefix}-${String(i).padStart(2, '0')}-${id}.png` });
    i++;
  }
  await ctx.close();
}

await run('L', 1440, 900, false, 'light');
await run('D', 1440, 900, false, 'dark');
await run('ML', 390, 844, true, 'light');
await run('MD', 390, 844, true, 'dark');
await browser.close();
console.log('screenshots written to ' + OUT);
