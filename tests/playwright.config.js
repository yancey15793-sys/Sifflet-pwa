import { defineConfig } from '@playwright/test';

const REC = process.env.FS_RECORD === '1';
export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: !REC,
  workers: REC ? 1 : undefined,
  retries: 0, // tout est figé : un échec n'est jamais un hasard
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never', outputFolder: 'rapport' }]] : 'list',
  outputDir: 'resultats',
  use: {
    baseURL: 'http://localhost:8790',
    timezoneId: 'America/Guadeloupe',
    locale: 'fr-FR',
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    hasTouch: true,
    serviceWorkers: 'block',
    screenshot: 'only-on-failure',
    trace: 'off'
  },
  webServer: { command: 'node support/server.mjs', url: 'http://localhost:8790/index.html', reuseExistingServer: !process.env.CI }
});
