const { defineConfig, devices } = require('@playwright/test');
module.exports = defineConfig({
  webServer: { command: 'node scripts/preview-production.cjs', url: 'http://127.0.0.1:4174', reuseExistingServer: false },
  testDir: './tests',
  testMatch: '**/restoration.spec.js',
  use: { browserName: 'chromium', launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } : {} },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['iPhone 13'], defaultBrowserType: 'chromium' } },
  ],
});
