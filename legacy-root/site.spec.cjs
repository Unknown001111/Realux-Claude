const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
// Inline local assets so the tests also work in environments that block localhost.
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8')
  .replace('<link rel="stylesheet" href="style.css">', `<style>${fs.readFileSync(path.join(root, 'style.css'), 'utf8')}</style>`)
  .replace('<script src="script.js"></script>', `<script>${fs.readFileSync(path.join(root, 'script.js'), 'utf8')}</script>`);
test.beforeEach(async ({ page }) => { await page.setContent(html, { waitUntil: 'domcontentloaded' }); });
test('journey links select the right business category', async ({ page }) => {
  await page.locator('[data-go="materials"]').click();
  await expect(page.locator('[data-category="materials"]')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#category-label')).toHaveText('MATERIALS');
});
test('planning tools calculate and switch', async ({ page }) => {
  await expect(page.locator('#emi-result')).toHaveText('₹43,391');
  await page.locator('[data-tool="area"]').click();
  await expect(page.locator('#sqm-result')).toHaveText('92.90 m²');
  await page.locator('#area-input').fill('2000');
  await expect(page.locator('#sqm-result')).toHaveText('185.81 m²');
});
test('layout fits the viewport', async ({ page }) => {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
});
