import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';

test.describe('Navigation', () => {
  test('should navigate to Products page', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.locator('a[href*="/products/"]').first().click();
    await page.waitForURL('**/products/**');
    await expect(page.locator('h1:has-text("Products")')).toBeVisible();
  });

  test('should navigate to Preset Packs page', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.locator('a[href*="/preset-packs/"]').first().click();
    await page.waitForURL('**/preset-packs/**');
    await expect(page.locator('h1:has-text("Preset Packs")')).toBeVisible();
  });

  test('should navigate to About Us page', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.locator('a[href*="/about-us/"]').first().click();
    await page.waitForURL('**/about-us/**');
    expect(page.url()).toContain('/about-us');
  });

  test('should navigate to Our Prints page', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.locator('a[href*="/our-prints/"]').first().click();
    await page.waitForURL('**/our-prints/**');
    expect(page.url()).toContain('/our-prints');
  });

  test('should navigate to Enquiry Cart from header icon', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.locator('a[href*="/enquiry-cart/"]').first().click();
    await page.waitForURL('**/enquiry-cart/**');
    await expect(page.locator('h1:has-text("Enquiry Cart")')).toBeVisible();
  });

  test('should navigate back to home via logo', async ({ page }) => {
    await page.goto('/products/');
    await page.waitForLoadState('domcontentloaded');
    await page.locator('a[href="https://swaglabs.in/"], a[href="/"]').first().click();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toMatch(/https?:\/\/swaglabs\.in\/?$/);
  });

  test('should navigate to Terms and Conditions page', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.locator('a[href*="terms-of-service"]').first().click();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('terms');
  });

  test('should navigate to Privacy Policy page', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.locator('a[href*="privacy-policy"]').first().click();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('privacy');
  });

  test('should navigate to Refund Policy page', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.locator('a[href*="refund"], a[href*="return"]').first().click();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toMatch(/refund|return/);
  });

  test('should open Facebook link', async ({ page, context }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.locator('a[href*="facebook.com"]').first().click(),
    ]);
    expect(newPage.url()).toContain('facebook.com');
    await newPage.close();
  });
});
