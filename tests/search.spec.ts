import { test, expect } from '@playwright/test';

test.describe('Search Functionality', () => {
  test('should display search input on homepage', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    const searchInput = page.locator('input[type="search"], input[placeholder*="Search"], input[placeholder*="search"]').first();
    await expect(searchInput).toBeVisible();
  });

  test('should accept text in search input', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    const searchInput = page.locator('input[type="search"], input[placeholder*="Search"], input[placeholder*="search"]').first();
    await searchInput.fill('T-Shirt');
    await expect(searchInput).toHaveValue('T-Shirt');
  });

  test('should navigate to search results page on submit', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    const searchInput = page.locator('input[type="search"], input[placeholder*="Search"], input[placeholder*="search"]').first();
    await searchInput.fill('notebook');
    await searchInput.press('Enter');
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('notebook');
  });

  test('should show search results for t-shirt', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    const searchInput = page.locator('input[type="search"], input[placeholder*="Search"], input[placeholder*="search"]').first();
    await searchInput.fill('tshirt');
    await searchInput.press('Enter');
    await page.waitForLoadState('domcontentloaded');
    const results = page.locator('article, .product, .search-result, h2, h3').first();
    await expect(results).toBeVisible();
  });
});
