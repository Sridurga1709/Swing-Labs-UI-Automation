import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly pageHeading: Locator;
  readonly productCategories: Locator;
  readonly packagingLink: Locator;
  readonly tshirtsLink: Locator;
  readonly jacketsLink: Locator;
  readonly capsMasksLink: Locator;
  readonly backpacksLink: Locator;
  readonly laptopBagsLink: Locator;
  readonly duffleGymBagsLink: Locator;
  readonly toteBagsLink: Locator;
  readonly bottlesLink: Locator;
  readonly mugsLink: Locator;
  readonly notebooksLink: Locator;
  readonly pensLink: Locator;
  readonly techLink: Locator;
  readonly gourmetLink: Locator;
  readonly bonusLink: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1:has-text("Products")');
    this.productCategories = page.locator('.product-category, article, .wp-block-post');
    this.packagingLink = page.locator('a[href*="/packaging/"]').first();
    this.tshirtsLink = page.locator('a[href*="/t-shirt/"]').first();
    this.jacketsLink = page.locator('a[href*="/jackets/"]').first();
    this.capsMasksLink = page.locator('a[href*="/caps-and-masks/"]').first();
    this.backpacksLink = page.locator('a[href*="/backpacks"]').first();
    this.laptopBagsLink = page.locator('a[href*="/laptop-bags/"]').first();
    this.duffleGymBagsLink = page.locator('a[href*="/duffle-and-gym-bags/"]').first();
    this.toteBagsLink = page.locator('a[href*="/tote-bags"]').first();
    this.bottlesLink = page.locator('a[href*="/bottles/"]').first();
    this.mugsLink = page.locator('a[href*="/mugs"]').first();
    this.notebooksLink = page.locator('a[href*="/notebooks/"]').first();
    this.pensLink = page.locator('a[href*="/pens/"]').first();
    this.techLink = page.locator('a[href*="/tech/"]').first();
    this.gourmetLink = page.locator('a[href*="/gourmet/"]').first();
    this.bonusLink = page.locator('a[href*="/bonus/"]').first();
  }

  async goto() {
    await this.page.goto('/products/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async navigateToCategory(categoryLink: Locator): Promise<string> {
    const href = await categoryLink.getAttribute('href') ?? '';
    await categoryLink.click();
    await this.page.waitForLoadState('domcontentloaded');
    return href;
  }
}
