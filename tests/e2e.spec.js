import { test, expect } from '@playwright/test';

const URL = 'http://localhost:3000/';

async function open(page, { width = 1440, height = 900 } = {}) {
  await page.setViewportSize({ width, height });
  await page.addInitScript(() => localStorage.setItem('vertex_cookie_consent', 'all'));
  await page.goto(URL, { waitUntil: 'load' });
  await page.waitForSelector('#calc-result-range');
}

test.describe('Vertex Renovace — Calculator', () => {
  test('loads and displays budget range', async ({ page }) => {
    await open(page);
    await expect(page.locator('#calc-result-range')).toBeVisible();
    await expect(page.locator('#calc-result-per-m2')).toBeVisible();
    await expect(page.locator('#calc-result-duration')).toBeVisible();
  });

  test('updates estimate when area changes', async ({ page }) => {
    await open(page);
    const before = await page.locator('#calc-result-range').textContent();
    await page.locator('#calc-area-input').fill('200');
    await page.waitForTimeout(500);
    const after = await page.locator('#calc-result-range').textContent();
    expect(after).not.toBe(before);
  });

  test('switches language to CS', async ({ page }) => {
    await open(page);
    await page.click('#lang-cs');
    await expect(page.locator('h1')).toContainText('Architektonická');
    await expect(page.locator('html')).toHaveAttribute('lang', 'cs');
  });

  test('opens and closes mortgage calculator', async ({ page }) => {
    await open(page);
    await page.click('#calc-mortgage-toggle');
    await expect(page.locator('#calc-mortgage-panel')).not.toHaveClass(/hidden/);
    await page.click('#calc-mortgage-toggle');
    await expect(page.locator('#calc-mortgage-panel')).toHaveClass(/hidden/);
  });
});

test.describe('Vertex Renovace — Theme', () => {
  test('follows the system colour scheme and toggles both ways', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await open(page);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.click('#theme-toggle');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    await page.click('#theme-toggle');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('theme toggle exposes an action, not a state', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await open(page);
    await page.click('#lang-en');
    await page.waitForTimeout(300);
    const label = await page.getAttribute('#theme-toggle', 'aria-label');
    expect(label).toMatch(/light/i);
    await page.click('#theme-toggle');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    const next = await page.getAttribute('#theme-toggle', 'aria-label');
    expect(next).toMatch(/dark/i);
    expect(next).not.toBe(label);
  });

  test('theme choice survives a reload', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await open(page);
    await page.click('#theme-toggle');
    await page.reload({ waitUntil: 'load' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  });
});

test.describe('Vertex Renovace — Contact Form', () => {
  test('validates required fields', async ({ page }) => {
    await open(page);
    await page.locator('#contact-form button[type="submit"]').scrollIntoViewIfNeeded();
    await page.locator('#contact-form button[type="submit"]').click();
    await expect(page.locator('#contact-error')).toBeVisible();
  });

  test('fills and submits form', async ({ page }) => {
    await open(page);
    await page.fill('#contact-name', 'Test User');
    await page.fill('#contact-phone', '+420 777 000 000');
    await page.fill('#contact-email', 'test@example.cz');
    await page.locator('#contact-form button[type="submit"]').scrollIntoViewIfNeeded();
    await page.locator('#contact-form button[type="submit"]').click();
    await expect(page.locator('#contact-success')).toBeVisible();
  });
});

test.describe('Vertex Renovace — Navigation', () => {
  test('scrolls to section on anchor click', async ({ page }) => {
    await open(page);
    await page.click('.main-nav a[href="#calculator-section"]');
    await expect(page.locator('#calculator-section')).toBeVisible();
  });

  test('exposes a skip link that reaches the main content', async ({ page }) => {
    await open(page);
    await page.keyboard.press('Tab');
    const focused = await page.evaluate(() => document.activeElement.className);
    expect(focused).toContain('skip-link');
  });
});

test.describe('Vertex Renovace — Regression guards', () => {
  test('hero copy never overlaps the hero photo', async ({ page }) => {
    for (const width of [1920, 1600, 1440, 1280, 1100, 1024, 900, 768, 390]) {
      await open(page, { width, height: 900 });
      const overlap = await page.evaluate(() => {
        const copy = document.querySelector('.hero-copy');
        const media = document.querySelector('.hero-media-frame');
        if (!copy || !media) return null;
        const a = copy.getBoundingClientRect();
        const b = media.getBoundingClientRect();
        const x = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        return x > 0 && y > 0 ? Math.round(Math.min(x, y)) : 0;
      });
      expect(overlap, `hero overlap at ${width}px`).toBe(0);
    }
  });

  test('the page never scrolls sideways', async ({ page }) => {
    // 320 px is the WCAG 2.2 reflow width (1.4.10): the narrowest phone
    // the layout has to survive without a horizontal scrollbar.
    for (const width of [1920, 1440, 1280, 1024, 768, 390, 360, 320]) {
      await open(page, { width, height: 900 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(1);
    }
  });

  test('the header toggle groups are siblings', async ({ page }) => {
    // A missing closing tag once nested the theme switch inside the
    // currency switch, which broke the header layout on narrow phones.
    await open(page, { width: 390, height: 844 });
    const groups = await page.evaluate(() => {
      const controls = document.querySelector('.header-controls');
      return Array.from(controls.querySelectorAll(':scope > .toggle-group')).map((group) => ({
        label: group.getAttribute('aria-label'),
        controls: group.querySelectorAll('.lang-btn, .curr-btn, .theme-btn').length,
      }));
    });
    expect(groups.map((group) => group.controls)).toEqual([3, 2, 1]);
  });

  test('the menu button stays reachable on the narrowest phone', async ({ page }) => {
    await open(page, { width: 320, height: 640 });
    const menu = await page.evaluate(() => {
      const btn = document.querySelector('#mobile-menu-btn');
      const box = btn.getBoundingClientRect();
      return { right: Math.round(box.right), width: Math.round(box.width), viewport: document.documentElement.clientWidth };
    });
    expect(menu.right).toBeLessThanOrEqual(menu.viewport);
    expect(menu.width).toBeGreaterThanOrEqual(24);
  });

  test('interactive targets meet WCAG 2.2 AA on a phone', async ({ page }) => {
    await open(page, { width: 390, height: 844 });
    const small = await page.evaluate(() => {
      const selector =
        'a[href], button, input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])';
      const out = [];
      for (const el of document.querySelectorAll(selector)) {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        if (r.width < 24 || r.height < 24) {
          out.push(`${el.tagName.toLowerCase()}#${el.id || ''}.${el.className} ${Math.round(r.width)}x${Math.round(r.height)}`);
        }
      }
      return out;
    });
    expect(small).toEqual([]);
  });

  test('cookie banner does not block the page', async ({ page }) => {
    // Clear the stored decision once, so a reload keeps the new choice.
    await page.addInitScript(() => {
      if (!sessionStorage.getItem('consent-reset')) {
        localStorage.removeItem('vertex_cookie_consent');
        sessionStorage.setItem('consent-reset', '1');
      }
    });
    await page.goto(URL, { waitUntil: 'load' });
    const banner = page.locator('.cookie-banner');
    await expect(banner).toBeVisible();
    await expect(banner).not.toHaveAttribute('aria-modal', 'true');

    // The header navigation stays clickable while the banner is on screen.
    await page.click('.main-nav a[href="#services-section"]');
    await expect(page.locator('#services-section')).toBeVisible();

    // Escape dismisses it and the choice is remembered.
    await page.keyboard.press('Escape');
    await expect(banner).toBeHidden();
    await page.reload({ waitUntil: 'load' });
    await expect(page.locator('.cookie-banner')).toBeHidden();
  });

  test('price table is a labelled, focusable region', async ({ page }) => {
    await open(page, { width: 390, height: 844 });
    const wrap = page.locator('.pricing-table-wrap');
    await expect(wrap).toHaveAttribute('role', 'region');
    await expect(wrap).toHaveAttribute('tabindex', '0');
    await expect(wrap).toHaveAttribute('aria-label', /.+/);
  });

  test('photographs are served in a modern format', async ({ page }) => {
    await open(page);
    await page.evaluate(async () => {
      const step = Math.floor(window.innerHeight * 0.6);
      for (let y = 0; y <= document.body.scrollHeight; y += step) {
        window.scrollTo({ top: y, behavior: 'instant' });
        await new Promise((resolve) => setTimeout(resolve, 80));
      }
    });
    await page.waitForTimeout(800);

    const sources = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img'))
        .filter((img) => /\.jpe?g$/i.test(img.getAttribute('src') || ''))
        .map((img) => ({
          fallback: img.getAttribute('src'),
          current: img.currentSrc,
          loaded: img.naturalWidth > 0,
        })),
    );
    const loaded = sources.filter((src) => src.loaded);
    expect(loaded.length).toBeGreaterThan(0);
    for (const src of loaded) {
      expect(src.current, src.fallback).toMatch(/\.(avif|webp)$/);
    }
  });
});
