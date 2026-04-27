import { test, expect } from '@playwright/test';
import { PresetPacksPage } from '../pages/PresetPacksPage';

test.describe('Preset Packs Page', () => {
  let presetPacksPage: PresetPacksPage;

  test.beforeEach(async ({ page }) => {
    presetPacksPage = new PresetPacksPage(page);
    await presetPacksPage.goto();
  });

  test('should display Preset Packs page heading', async ({ page }) => {
    await expect(presetPacksPage.pageHeading).toBeVisible();
  });

  test('should display multiple preset packs', async ({ page }) => {
    const count = await presetPacksPage.getPackCount();
    expect(count).toBeGreaterThanOrEqual(8);
  });

  test('should display Preset Pack 1 link', async ({ page }) => {
    await expect(
      page.locator('a[href*="preset-pack-1"]').first()
    ).toBeVisible();
  });

  test('should display Preset Pack 2 link', async ({ page }) => {
    await expect(
      page.locator('a[href*="preset-pack-2"]').first()
    ).toBeVisible();
  });

  test('should navigate to Preset Pack 1 detail page', async ({ page }) => {
    await page.locator('a[href*="preset-pack-1"]').first().click();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('preset-pack-1');
  });

  test('should navigate to Preset Pack 2 detail page', async ({ page }) => {
    await page.locator('a[href*="preset-pack-2"]').first().click();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('preset-pack-2');
  });

  test('should display pack images', async ({ page }) => {
    const packImages = page.locator('a[href*="preset-pack"] img');
    const count = await packImages.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should have pack names displayed', async ({ page }) => {
    const packName = page.locator('text=Preset Pack').first();
    await expect(packName).toBeVisible();
  });
});
