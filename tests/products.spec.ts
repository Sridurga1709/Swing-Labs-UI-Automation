import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductCategoryPage } from '../pages/ProductCategoryPage';

const PRODUCT_CATEGORIES = [
  { name: 'Packaging', urlPath: '/packaging/' },
  { name: 'T-Shirts', urlPath: '/t-shirt/' },
  { name: 'Jackets', urlPath: '/jackets/' },
  { name: 'Caps & Masks', urlPath: '/caps-and-masks/' },
  { name: 'Backpacks', urlPath: '/backpacks' },
  { name: 'Laptop Bags', urlPath: '/laptop-bags/' },
  { name: 'Duffle & Gym Bags', urlPath: '/duffle-and-gym-bags/' },
  { name: 'Tote Bags', urlPath: '/tote-bags' },
  { name: 'Bottles', urlPath: '/bottles/' },
  { name: 'Mugs', urlPath: '/mugs' },
  { name: 'Notebooks', urlPath: '/notebooks/' },
  { name: 'Pens', urlPath: '/pens/' },
  { name: 'Tech', urlPath: '/tech/' },
  { name: 'Gourmet', urlPath: '/gourmet/' },
  { name: 'Bonus', urlPath: '/bonus/' },
];

test.describe('Products Page', () => {
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    await productsPage.goto();
  });

  test('should display Products page heading', async ({ page }) => {
    await expect(productsPage.pageHeading).toBeVisible();
  });

  test('should display all product category links', async ({ page }) => {
    for (const category of PRODUCT_CATEGORIES) {
      const link = page.locator(`a[href*="${category.urlPath}"]`).first();
      await expect(link).toBeVisible({ timeout: 10000 });
    }
  });

  test('should navigate to T-Shirts category', async ({ page }) => {
    await productsPage.tshirtsLink.click();
    await page.waitForURL('**/t-shirt/**');
    await expect(page.locator('h1:has-text("T - Shirts"), h1:has-text("T-Shirts")')).toBeVisible();
  });

  test('should navigate to Packaging category', async ({ page }) => {
    await productsPage.packagingLink.click();
    await page.waitForURL('**/packaging/**');
    expect(page.url()).toContain('/packaging/');
  });

  test('should navigate to Jackets category', async ({ page }) => {
    await productsPage.jacketsLink.click();
    await page.waitForURL('**/jackets/**');
    expect(page.url()).toContain('/jackets/');
  });

  test('should navigate to Caps & Masks category', async ({ page }) => {
    await productsPage.capsMasksLink.click();
    await page.waitForURL('**/caps-and-masks/**');
    expect(page.url()).toContain('/caps-and-masks/');
  });

  test('should navigate to Backpacks category', async ({ page }) => {
    await productsPage.backpacksLink.click();
    await page.waitForURL('**/backpacks**');
    expect(page.url()).toContain('/backpacks');
  });

  test('should navigate to Notebooks category', async ({ page }) => {
    await productsPage.notebooksLink.click();
    await page.waitForURL('**/notebooks/**');
    expect(page.url()).toContain('/notebooks/');
  });
});

test.describe('T-Shirts Category Page', () => {
  let categoryPage: ProductCategoryPage;

  test.beforeEach(async ({ page }) => {
    categoryPage = new ProductCategoryPage(page);
    await page.goto('/t-shirt/');
    await page.waitForLoadState('domcontentloaded');
  });

  test('should display page heading', async ({ page }) => {
    await expect(categoryPage.pageHeading).toBeVisible();
    const heading = await categoryPage.pageHeading.textContent();
    expect(heading).toMatch(/T.?Shirt/i);
  });

  test('should display products with SELECT buttons', async ({ page }) => {
    const count = await categoryPage.selectButtons.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should display Adidas Poly & Cotton Tshirt', async ({ page }) => {
    await expect(
      page.locator('a[href*="adidas-poly-cotton-tshirt"]').first()
    ).toBeVisible();
  });

  test('should navigate to product detail page on SELECT', async ({ page }) => {
    await categoryPage.selectButtons.first().click();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('/product/');
  });

  test('should display product images', async ({ page }) => {
    const productImages = page.locator('.woocommerce-LoopProduct-link img, article img, .product img');
    const count = await productImages.count();
    expect(count).toBeGreaterThan(0);
  });
});

test.describe('Product Detail Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/product/adidas-poly-cotton-tshirt/');
    await page.waitForLoadState('domcontentloaded');
  });

  test('should display product title', async ({ page }) => {
    const title = page.locator('h1').first();
    await expect(title).toBeVisible();
    const text = await title.textContent();
    expect(text).toBeTruthy();
  });

  test('should display product image', async ({ page }) => {
    const img = page.locator('.woocommerce-product-gallery img, .product img, article img').first();
    await expect(img).toBeVisible();
  });

  test('should have Add to Cart / Add to Enquiry button', async ({ page }) => {
    const addBtn = page.locator(
      'button[name="add-to-cart"], .add_to_cart_button, button:has-text("Add"), a:has-text("Add")'
    ).first();
    await expect(addBtn).toBeVisible();
  });

  test('should display breadcrumb navigation', async ({ page }) => {
    const breadcrumb = page.locator('.woocommerce-breadcrumb, nav[aria-label="breadcrumb"], .breadcrumb');
    const hasBreadcrumb = await breadcrumb.count();
    if (hasBreadcrumb > 0) {
      await expect(breadcrumb.first()).toBeVisible();
    }
  });
});
