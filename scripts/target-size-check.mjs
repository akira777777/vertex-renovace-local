/**
 * Touch target size checker (dev tool).
 *
 * WCAG 2.2 AA (2.5.8) requires 24x24 CSS px; 44x44 is the comfortable
 * minimum recommended for touch. This lists interactive elements that fall
 * short, so they can be enlarged or given spacing.
 *
 * Usage: node scripts/target-size-check.mjs [width] [height]
 */
import { chromium } from 'playwright';

const width = Number(process.argv[2] || 390);
const height = Number(process.argv[3] || 844);
const AA = 24;
const COMFORT = 44;
const URL = process.env.SITE_URL || 'http://127.0.0.1:3000/';

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width, height },
  locale: 'cs-CZ',
  isMobile: width < 768,
  hasTouch: width < 768,
});
await ctx.addInitScript(() => localStorage.setItem('vertex_cookie_consent', 'all'));
const page = await ctx.newPage();
await page.goto(URL, { waitUntil: 'load' });
await page.waitForTimeout(500);
await page.evaluate(async () => {
  const step = Math.floor(window.innerHeight * 0.6);
  for (let y = 0; y <= document.body.scrollHeight; y += step) {
    window.scrollTo({ top: y, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 80));
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
});
await page.waitForTimeout(500);

const rows = await page.evaluate(
  ([aa, comfort]) => {
    const sel = 'a[href], button, input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])';
    const out = [];
    const seen = new Set();
    for (const el of document.querySelectorAll(sel)) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const key = `${el.tagName}.${el.className}|${Math.round(r.width)}x${Math.round(r.height)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const tooSmall = r.width < aa || r.height < aa;
      const notComfortable = r.width < comfort || r.height < comfort;
      if (!notComfortable) continue;
      out.push({
        tag: el.tagName.toLowerCase(),
        id: el.id,
        cls: String(el.className || '').slice(0, 50),
        w: Math.round(r.width),
        h: Math.round(r.height),
        aaFail: tooSmall,
        text: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30),
      });
    }
    return out.sort((a, b) => Number(b.aaFail) - Number(a.aaFail) || a.h - b.h);
  },
  [AA, COMFORT],
);

console.log(`\n### interactive targets @ ${width}x${height} — ${rows.length} below ${COMFORT}px`);
console.log(`### ${rows.filter((r) => r.aaFail).length} of them fail WCAG 2.2 AA (${AA}x${AA})\n`);
for (const r of rows) {
  console.log(
    `  ${r.aaFail ? 'AA-FAIL' : 'small   '} ${String(r.w).padStart(3)}x${String(r.h).padStart(3)}  ${r.tag}${r.id ? '#' + r.id : ''}${r.cls ? '.' + r.cls.split(' ').join('.') : ''}  "${r.text}"`,
  );
}

await browser.close();
