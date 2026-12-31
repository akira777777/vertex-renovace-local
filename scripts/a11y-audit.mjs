/**
 * Accessibility audit runner (dev tool).
 *
 * Loads axe-core into the running site and reports WCAG violations per theme.
 * Usage: node scripts/a11y-audit.mjs [rule|tag] [comma,separated,names] [url]
 *
 * Examples:
 *   node scripts/a11y-audit.mjs rule color-contrast
 *   node scripts/a11y-audit.mjs tag wcag2a,wcag2aa,wcag21aa,wcag22aa
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const AXE = fs.readFileSync(path.join(root, 'node_modules/axe-core/axe.min.js'), 'utf8');
const runType = process.argv[2] || 'rule';
const runValues = (process.argv[3] || 'color-contrast').split(',').map((s) => s.trim());
const URL = process.argv[4] || 'http://127.0.0.1:3000/';

const browser = await chromium.launch();

for (const theme of ['dark', 'light']) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'cs-CZ' });
  await ctx.addInitScript((t) => {
    localStorage.setItem('vertex_cookie_consent', 'all');
    localStorage.setItem('vertex_theme', t);
  }, theme);
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: 'load' });
  await page.waitForTimeout(400);
  // Scroll through the page so scroll-reveal elements become visible
  // (axe skips elements that are still opacity:0).
  await page.evaluate(async () => {
    const step = Math.floor(window.innerHeight * 0.6);
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForTimeout(700);
  await page.addScriptTag({ content: AXE });

  const violations = await page.evaluate(
    async ([t, values]) => {
      const r = await window.axe.run(document, {
        runOnly: { type: t, values },
        resultTypes: ['violations', 'incomplete'],
      });
      const pick = (list) =>
        list.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          count: v.nodes.length,
          nodes: v.nodes.slice(0, 80).map((n) => ({
            target: n.target.join(' '),
            summary: (n.failureSummary || '').split('\n').slice(0, 2).join(' | '),
            html: n.html.replace(/\s+/g, ' ').slice(0, 120),
          })),
        }));
      return { violations: pick(r.violations), incomplete: pick(r.incomplete) };
    },
    [runType, runValues],
  );

  const groups = new Map();
  for (const v of violations.violations) {
    for (const n of v.nodes) {
      const m = n.summary.match(/foreground color: (#[0-9a-f]{6}), background color: (#[0-9a-f]{6})/i);
      if (!m) continue;
      const key = `${m[1]} on ${m[2]}`;
      if (!groups.has(key)) groups.set(key, { count: 0, samples: new Set() });
      const g = groups.get(key);
      g.count += 1;
      const cls = n.target.match(/\.([a-z0-9-]+)/i);
      if (cls && g.samples.size < 12) g.samples.add(cls[1]);
    }
  }
  console.log(`\n########## THEME: ${theme} ##########`);
  console.log(`violations: ${violations.violations.length}  incomplete: ${violations.incomplete.length}`);
  for (const v of violations.violations) {
    console.log(`\n--- [${v.impact}] ${v.id}: ${v.help} (${v.count} nodes)`);
    for (const n of v.nodes) {
      console.log(`  * ${n.target}`);
      console.log(`    ${n.summary}`);
      console.log(`    <${n.html}>`);
    }
  }
  for (const v of violations.incomplete) {
    console.log(`\n--- INCOMPLETE [${v.impact}] ${v.id}: ${v.help} (${v.count} nodes)`);
    for (const n of v.nodes) {
      console.log(`  * ${n.target}`);
      console.log(`    <${n.html}>`);
    }
  }
}

await browser.close();
