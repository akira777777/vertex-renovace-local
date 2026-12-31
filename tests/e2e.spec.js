import { test, expect } from '@playwright/test';

test.describe('Vertex Renovace — Calculator', () => {
  test('loads and displays budget range', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    await expect(page.locator('#calc-result-range')).toBeVisible();
    await expect(page.locator('#calc-result-per-m2')).toBeVisible();
    await expect(page.locator('#calc-result-duration')).toBeVisible();
  });

  test('updates estimate when area changes', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    const before = await page.locator('#calc-result-range').textContent();
    await page.locator('#calc-area-input').fill('200');
    await page.waitForTimeout(500);
    const after = await page.locator('#calc-result-range').textContent();
    expect(after).not.toBe(before);
  });

  test('switches language to CS', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    await page.click('#lang-cs');
    await expect(page.locator('h1')).toContainText('Architektonická');
  });

  test('opens and closes mortgage calculator', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    await page.click('#calc-mortgage-toggle');
    await expect(page.locator('#calc-mortgage-panel')).not.toHaveClass(/hidden/);
    await page.click('#calc-mortgage-toggle');
    await expect(page.locator('#calc-mortgage-panel')).toHaveClass(/hidden/);
  });

  test('toggles dark/light theme', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    await expect(page.locator('html')).not.toHaveAttribute('data-theme', 'light');
    await page.click('#theme-toggle');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.click('#theme-toggle');
    await expect(page.locator('html')).not.toHaveAttribute('data-theme', 'light');
  });
});

test.describe('Vertex Renovace — Contact Form', () => {
  test('validates required fields', async ({ page }) => {
    await page.goto('http://localhost:3000/#contact-section');
    await page.click('button[type="submit"]');
    await expect(page.locator('#contact-error')).toBeVisible();
  });

  test('fills and submits form', async ({ page }) => {
    await page.goto('http://localhost:3000/#contact-section');
    await page.fill('#contact-name', 'Test User');
    await page.fill('#contact-phone', '+420 777 000 000');
    await page.fill('#contact-email', 'test@example.cz');
    await page.click('button[type="submit"]');
    await expect(page.locator('#contact-success')).toBeVisible();
  });
});

test.describe('Vertex Renovace — Navigation', () => {
  test('scrolls to section on anchor click', async ({ page }) => {
    await page.goto('http://localhost:3000/');
    await page.click('a[href="#calculator-section"]');
    await expect(page.locator('#calculator-section')).toBeVisible();
  });
});
