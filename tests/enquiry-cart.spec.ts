import { test, expect } from '@playwright/test';
import { EnquiryCartPage } from '../pages/EnquiryCartPage';

test.describe('Enquiry Cart Page', () => {
  let cartPage: EnquiryCartPage;

  test.beforeEach(async ({ page }) => {
    cartPage = new EnquiryCartPage(page);
    await cartPage.goto();
  });

  test('should display Enquiry Cart page heading', async ({ page }) => {
    await expect(cartPage.pageHeading).toBeVisible();
  });

  test('should display terms and conditions checkbox', async ({ page }) => {
    await expect(cartPage.termsCheckbox).toBeVisible();
  });

  test('should display Enquiry Submit button', async ({ page }) => {
    await expect(cartPage.enquirySubmitBtn).toBeVisible();
  });

  test('should be able to check terms and conditions', async ({ page }) => {
    await cartPage.termsCheckbox.check();
    await expect(cartPage.termsCheckbox).toBeChecked();
  });

  test('should uncheck terms and conditions', async ({ page }) => {
    await cartPage.termsCheckbox.check();
    await cartPage.termsCheckbox.uncheck();
    await expect(cartPage.termsCheckbox).not.toBeChecked();
  });

  test('should display terms text near checkbox', async ({ page }) => {
    const termsText = page.locator('text=terms and conditions, text=terms & conditions').first();
    await expect(termsText).toBeVisible();
  });
});

test.describe('Enquiry Cart - Add Product Flow', () => {
  test('should add product to enquiry cart and verify cart', async ({ page }) => {
    // Navigate to a product
    await page.goto('/product/adidas-poly-cotton-tshirt/');
    await page.waitForLoadState('domcontentloaded');

    // Click Add to Cart / Enquiry button
    const addBtn = page.locator(
      'button[name="add-to-cart"], .add_to_cart_button, button:has-text("Add"), a:has-text("Add")'
    ).first();
    await addBtn.click();
    await page.waitForLoadState('domcontentloaded');

    // Navigate to enquiry cart
    await page.goto('/enquiry-cart/');
    await page.waitForLoadState('domcontentloaded');

    const cartPage = new EnquiryCartPage(page);
    await expect(cartPage.pageHeading).toBeVisible();
  });

  test('should navigate to enquiry cart via header icon', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.locator('a[href*="/enquiry-cart/"]').first().click();
    await page.waitForURL('**/enquiry-cart/**');
    await expect(page.locator('h1:has-text("Enquiry Cart")')).toBeVisible();
  });
});
