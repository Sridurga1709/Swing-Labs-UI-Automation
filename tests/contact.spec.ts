import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Contact Form', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
    // Scroll to contact section
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  });

  test('should display contact section heading', async ({ page }) => {
    const contactHeading = page.locator('h2:has-text("Questions"), h3:has-text("Questions"), text=Questions').first();
    await expect(contactHeading).toBeVisible();
  });

  test('should display contact form fields', async ({ page }) => {
    await expect(homePage.contactName).toBeVisible();
    await expect(homePage.contactEmail).toBeVisible();
    await expect(homePage.contactPhone).toBeVisible();
    await expect(homePage.contactMessage).toBeVisible();
  });

  test('should display Send button', async ({ page }) => {
    await expect(homePage.contactSendBtn).toBeVisible();
  });

  test('should accept input in all form fields', async ({ page }) => {
    await homePage.contactName.fill('Test User');
    await expect(homePage.contactName).toHaveValue('Test User');

    await homePage.contactEmail.fill('test@example.com');
    await expect(homePage.contactEmail).toHaveValue('test@example.com');

    await homePage.contactPhone.fill('9876543210');
    await expect(homePage.contactPhone).toHaveValue('9876543210');

    await homePage.contactMessage.fill('This is a test message for automation.');
    await expect(homePage.contactMessage).toHaveValue('This is a test message for automation.');
  });

  test('should clear form fields', async ({ page }) => {
    await homePage.contactName.fill('Test User');
    await homePage.contactName.clear();
    await expect(homePage.contactName).toHaveValue('');
  });
});

test.describe('Newsletter Signup', () => {
  test('should display newsletter section', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const newsletterSection = page.locator('text=Sign-Up For More, text=Sign Up For More, text=Newsletter').first();
    await expect(newsletterSection).toBeVisible();
  });

  test('should display newsletter email input', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const emailInput = page.locator('input[type="email"]').first();
    await expect(emailInput).toBeVisible();
  });

  test('should accept email input in newsletter form', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const emailInput = page.locator('input[type="email"]').first();
    await emailInput.fill('newsletter@example.com');
    await expect(emailInput).toHaveValue('newsletter@example.com');
  });
});
