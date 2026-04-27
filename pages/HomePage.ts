import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly heroHeading: Locator;
  readonly getStartedBtn: Locator;
  readonly swagDefinitionSection: Locator;
  readonly presetPacksSection: Locator;
  readonly customPacksSection: Locator;
  readonly designFeature: Locator;
  readonly shippingFeature: Locator;
  readonly inventoryFeature: Locator;
  readonly supportFeature: Locator;
  readonly contactForm: Locator;
  readonly contactName: Locator;
  readonly contactEmail: Locator;
  readonly contactPhone: Locator;
  readonly contactMessage: Locator;
  readonly contactSendBtn: Locator;
  readonly presetPackImages: Locator;

  constructor(page: Page) {
    super(page);
    this.heroHeading = page.locator('h1, h2, h3').filter({ hasText: /Design|Pack|Store|Ship/ }).first();
    this.getStartedBtn = page.locator('a:has-text("Get Started"), a:has-text("Get Started For Free")');
    this.swagDefinitionSection = page.locator('text=Swag (Noun)').first();
    this.presetPacksSection = page.locator('h2:has-text("Preset Packs"), section:has-text("Preset Packs")').first();
    this.customPacksSection = page.locator('h2:has-text("Make Your Custom Packs"), section:has-text("Make Your Custom Packs")').first();
    this.designFeature = page.locator('h3:has-text("Design"), text=Design').first();
    this.shippingFeature = page.locator('h3:has-text("Shipping"), text=Shipping').first();
    this.inventoryFeature = page.locator('h3:has-text("Inventory"), text=Inventory').first();
    this.supportFeature = page.locator('h3:has-text("Support"), text=Support').first();
    this.contactForm = page.locator('form').filter({ has: page.locator('input[name*="name"], input[placeholder*="Name"]') }).first();
    this.contactName = page.locator('input[name*="name"], input[placeholder*="Name"]').first();
    this.contactEmail = page.locator('input[name*="email"], input[placeholder*="Email"]').first();
    this.contactPhone = page.locator('input[name*="phone"], input[placeholder*="Phone"]').first();
    this.contactMessage = page.locator('textarea[name*="message"], textarea[placeholder*="Message"], textarea[placeholder*="Mesage"]').first();
    this.contactSendBtn = page.locator('button:has-text("Send"), input[value="Send"]').first();
    this.presetPackImages = page.locator('a[href*="preset-pack"]');
  }

  async goto() {
    await this.page.goto('/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickGetStarted() {
    await this.getStartedBtn.click();
    await this.page.waitForURL('**/products/**');
  }

  async fillContactForm(name: string, email: string, phone: string, message: string) {
    await this.contactName.fill(name);
    await this.contactEmail.fill(email);
    await this.contactPhone.fill(phone);
    await this.contactMessage.fill(message);
  }

  async submitContactForm() {
    await this.contactSendBtn.click();
  }

  async clickPresetPackImage(index: number) {
    await this.presetPackImages.nth(index).click();
  }
}
