import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class PresetPacksPage extends BasePage {
  readonly pageHeading: Locator;
  readonly presetPacks: Locator;
  readonly presetPackLinks: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1:has-text("Preset Packs")');
    this.presetPacks = page.locator('a[href*="preset-pack"]');
    this.presetPackLinks = page.locator('a[href*="/product/preset-pack-"]');
  }

  async goto() {
    await this.page.goto('/preset-packs/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getPackCount(): Promise<number> {
    return this.presetPackLinks.count();
  }

  async selectPack(index: number) {
    await this.presetPackLinks.nth(index).click();
    await this.page.waitForLoadState('domcontentloaded');
  }
}
