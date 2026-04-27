import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  // Header elements
  readonly headerEmail: Locator;
  readonly headerPhone: Locator;
  readonly searchInput: Locator;
  readonly logoLink: Locator;
  readonly enquiryCartLink: Locator;

  // Footer elements
  readonly footerAddress: Locator;
  readonly footerFacebook: Locator;
  readonly footerInstagram: Locator;
  readonly footerLinkedin: Locator;
  readonly newsletterEmailInput: Locator;
  readonly newsletterSubscribeBtn: Locator;

  constructor(page: Page) {
    this.page = page;

    // Header
    this.headerEmail = page.locator('a[href="mailto:hello@swaglabs.in"]').first();
    this.headerPhone = page.locator('a[href="tel:919900787629"]').first();
    this.searchInput = page.locator('input[type="search"], input[placeholder*="Search"], input[placeholder*="search"]').first();
    this.logoLink = page.locator('header a img, .site-logo a, a.custom-logo-link').first();
    this.enquiryCartLink = page.locator('a[href*="enquiry-cart"]').first();

    // Footer
    this.footerAddress = page.locator('text=Star Gifting Solutions').first();
    this.footerFacebook = page.locator('a[href*="facebook.com"]').first();
    this.footerInstagram = page.locator('a[href*="instagram.com"]').first();
    this.footerLinkedin = page.locator('a[href*="linkedin.com"]').first();
    this.newsletterEmailInput = page.locator('input[type="email"]').first();
    this.newsletterSubscribeBtn = page.locator('button:has-text("Subscribe"), input[value="Subscribe"]').first();
  }

  async navigateTo(path: string) {
    await this.page.goto(path);
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  async searchFor(term: string) {
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
  }

  async goToEnquiryCart() {
    await this.enquiryCartLink.click();
    await this.page.waitForURL('**/enquiry-cart/**');
  }

  async verifyFooterLinks() {
    await expect(this.footerFacebook).toBeVisible();
    await expect(this.footerInstagram).toBeVisible();
    await expect(this.footerLinkedin).toBeVisible();
  }

  async subscribeToNewsletter(email: string) {
    await this.newsletterEmailInput.fill(email);
    await this.newsletterSubscribeBtn.click();
  }
}
