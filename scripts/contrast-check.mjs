/**
 * Contrast checker (dev tool + regression source).
 *
 * axe-core cannot resolve text sitting on a semi-transparent background, so it
 * reports those nodes as "incomplete". This script composites every ancestor
 * background layer (alpha included) and reports real WCAG AA failures.
 *
 * Usage: node scripts/contrast-check.mjs [width] [height]
 */
import { chromium } from 'playwright';

const width = Number(process.argv[2] || 1440);
const height = Number(process.argv[3] || 900);
const URL = process.env.SITE_URL || 'http://127.0.0.1:3000/';

const browser = await chromium.launch();
let totalFailures = 0;

for (const theme of ['dark', 'light']) {
  const ctx = await browser.newContext({ viewport: { width, height }, locale: 'cs-CZ' });
  await ctx.addInitScript((t) => {
    localStorage.setItem('vertex_cookie_consent', 'all');
    localStorage.setItem('vertex_theme', t);
  }, theme);
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: 'load' });
  await page.waitForTimeout(400);
  await page.evaluate(async () => {
    const step = Math.floor(window.innerHeight * 0.6);
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForTimeout(600);

  const report = await page.evaluate(() => {
    const parseColor = (value) => {
      if (!value) return null;
      const v = value.trim();
      if (v === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };
      let m = v.match(/^rgba?\(([^)]+)\)$/i);
      if (m) {
        const parts = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
        return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
      }
      m = v.match(/^#([0-9a-f]{3,8})$/i);
      if (m) {
        let hex = m[1];
        if (hex.length === 3 || hex.length === 4) hex = hex.split('').map((c) => c + c).join('');
        const r = parseInt(hex.slice(0, 2), 16);
        const g = parseInt(hex.slice(2, 4), 16);
        const b = parseInt(hex.slice(4, 6), 16);
        const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;
        return { r, g, b, a };
      }
      return null;
    };

    const over = (fg, bg) => ({
      r: fg.r * fg.a + bg.r * (1 - fg.a),
      g: fg.g * fg.a + bg.g * (1 - fg.a),
      b: fg.b * fg.a + bg.b * (1 - fg.a),
      a: 1,
    });

    const luminance = (c) => {
      const f = (v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
    };

    const ratio = (a, b) => {
      const l1 = luminance(a);
      const l2 = luminance(b);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    };

    const hasImage = (el) => {
      let n = el;
      while (n && n.nodeType === 1) {
        const bg = getComputedStyle(n).backgroundImage;
        if (bg && bg !== 'none') return true;
        n = n.parentElement;
      }
      return false;
    };

    /** Composite every ancestor background down to an opaque base. */
    const resolveBg = (el) => {
      const layers = [];
      let n = el;
      while (n && n.nodeType === 1) {
        const cs = getComputedStyle(n);
        const c = parseColor(cs.backgroundColor);
        if (c && c.a > 0) {
          layers.push(c);
          if (c.a === 1) break;
        }
        n = n.parentElement;
      }
      let base = { r: 255, g: 255, b: 255, a: 1 };
      for (let i = layers.length - 1; i >= 0; i--) base = over(layers[i], base);
      return base;
    };

    const out = [];
    const unresolved = [];
    const seen = new Set();

    const nodes = document.querySelectorAll(
      'p,h1,h2,h3,h4,h5,h6,li,a,button,label,td,th,span,legend,dt,dd,summary,figcaption,strong,em,small'
    );

    for (const el of nodes) {
      if (!el.textContent || !el.textContent.trim()) continue;
      // Only leaf-ish nodes: skip containers whose text lives in children.
      const hasElementChild = Array.from(el.childNodes).some((n) => n.nodeType === 1);
      if (hasElementChild) continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      if (Number(cs.opacity) < 0.95) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;

      const fg = parseColor(cs.color);
      if (!fg) continue;
      const bg = resolveBg(el);
      const eff = fg.a < 1 ? over(fg, bg) : fg;
      const fs = parseFloat(cs.fontSize);
      const bold = Number(cs.fontWeight) >= 700;
      const large = fs >= 24 || (fs >= 18.66 && bold);
      const need = large ? 3 : 4.5;
      const r = ratio(eff, bg);

      const key = `${cs.color}|${cs.fontSize}|${cs.fontWeight}|${el.className}`;
      if (seen.has(key)) continue;
      seen.add(key);

      const rec = {
        tag: el.tagName.toLowerCase(),
        cls: String(el.className || '').slice(0, 60),
        fg: cs.color,
        bg: `rgb(${Math.round(bg.r)}, ${Math.round(bg.g)}, ${Math.round(bg.b)})`,
        size: cs.fontSize,
        weight: cs.fontWeight,
        ratio: Math.round(r * 100) / 100,
        need,
        text: el.textContent.trim().slice(0, 40),
      };
      if (r < need) {
        if (hasImage(el)) unresolved.push(rec);
        else out.push(rec);
      }
    }
    return { failures: out, unresolved };
  });

  console.log(`\n########## THEME: ${theme} @ ${width}x${height} ##########`);
  console.log(`failures: ${report.failures.length}   unresolved (gradient bg): ${report.unresolved.length}`);
  for (const f of report.failures) {
    console.log(
      `  ${f.ratio.toFixed(2)} (need ${f.need})  ${f.tag}.${f.cls}  ${f.fg} on ${f.bg}  ${f.size}/${f.weight}  "${f.text}"`,
    );
  }
  if (report.unresolved.length) {
    console.log('  -- unresolved (background-image in the chain):');
    for (const f of report.unresolved.slice(0, 20)) {
      console.log(`     ${f.ratio.toFixed(2)} ${f.tag}.${f.cls} ${f.fg} on ${f.bg} "${f.text}"`);
    }
  }
  totalFailures += report.failures.length;
  await ctx.close();
}

await browser.close();
console.log(`\nTOTAL contrast failures: ${totalFailures}`);
process.exit(totalFailures > 0 ? 1 : 0);
