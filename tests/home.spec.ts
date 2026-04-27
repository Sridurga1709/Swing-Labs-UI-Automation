import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Homepage', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  test('should load with correct title', async ({ page }) => {
    const title = await homePage.getTitle();
    expect(title.toLowerCase()).toContain('swag');
  });

  test('should display hero section with branding text', async ({ page }) => {
    await expect(homePage.heroHeading).toBeVisible();
  });

  test('should display Get Started button', async ({ page }) => {
    await expect(homePage.getStartedBtn).toBeVisible();
  });

  test('should navigate to products page when Get Started is clicked', async ({ page }) => {
    await homePage.clickGetStarted();
    expect(page.url()).toContain('/products');
  });

  test('should display Swag definition section', async ({ page }) => {
    await expect(homePage.swagDefinitionSection).toBeVisible();
  });

  test('should display Preset Packs section', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    await expect(homePage.presetPacksSection).toBeVisible();
  });

  test('should display Make Your Custom Packs section with all features', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    await expect(homePage.customPacksSection).toBeVisible();
    await expect(homePage.designFeature).toBeVisible();
    await expect(homePage.shippingFeature).toBeVisible();
    await expect(homePage.inventoryFeature).toBeVisible();
    await expect(homePage.supportFeature).toBeVisible();
  });

  test('should display contact information in header', async ({ page }) => {
    await expect(homePage.headerEmail).toBeVisible();
    await expect(homePage.headerPhone).toBeVisible();
  });

  test('should display enquiry cart link', async ({ page }) => {
    await expect(homePage.enquiryCartLink).toBeVisible();
  });

  test('should display preset pack images linking to products', async ({ page }) => {
    const packCount = await homePage.presetPackImages.count();
    expect(packCount).toBeGreaterThan(0);
  });

  test('should display footer social links', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await homePage.verifyFooterLinks();
  });

  test('should display footer address', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(homePage.footerAddress).toBeVisible();
  });

  test('should display footer quick links', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const aboutLink = page.locator('footer a[href*="/about-us/"], a[href*="/about-us/"]').last();
    await expect(aboutLink).toBeVisible();
  });

  test('should display search input', async ({ page }) => {
    await expect(homePage.searchInput).toBeVisible();
  });
});
