import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'list',
  timeout: 30000,
  use: {
    baseURL: 'http://localhost:3000',
    headless: true,
    // The default Playwright viewport is 1280x720, which is narrower than the
    // 1320px breakpoint where the main navigation collapses into the mobile
    // drawer. Tests that click header links need the wider viewport.
    viewport: { width: 1440, height: 900 },
  },
  webServer: {
    command: 'node server.cjs',
    port: 3000,
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
});
