import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductCategoryPage extends BasePage {
  readonly pageHeading: Locator;
  readonly productItems: Locator;
  readonly selectButtons: Locator;
  readonly productLinks: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1').first();
    this.productItems = page.locator('article, .product, li.product, .wc-block-grid__product').first();
    this.selectButtons = page.locator('a:has-text("SELECT"), a:has-text("Select")');
    this.productLinks = page.locator('a[href*="/product/"]');
  }

  async selectProduct(index: number) {
    await this.selectButtons.nth(index).click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getProductCount(): Promise<number> {
    return this.selectButtons.count();
  }

  async getProductNames(): Promise<string[]> {
    const names: string[] = [];
    const count = await this.selectButtons.count();
    for (let i = 0; i < count; i++) {
      const productLink = this.productLinks.nth(i);
      const text = await productLink.textContent();
      if (text) names.push(text.trim());
    }
    return names;
  }
}
