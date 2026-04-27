import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class EnquiryCartPage extends BasePage {
  readonly pageHeading: Locator;
  readonly cartTable: Locator;
  readonly termsCheckbox: Locator;
  readonly enquirySubmitBtn: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1:has-text("Enquiry Cart")');
    this.cartTable = page.locator('table').first();
    this.termsCheckbox = page.locator('input[type="checkbox"]').first();
    this.enquirySubmitBtn = page.locator('button:has-text("Enquiry Submit"), input[value="Enquiry Submit"]').first();
    this.emptyCartMessage = page.locator('text=No products, .woocommerce-info, .cart-empty').first();
  }

  async goto() {
    await this.page.goto('/enquiry-cart/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async acceptTerms() {
    const isChecked = await this.termsCheckbox.isChecked();
    if (!isChecked) {
      await this.termsCheckbox.check();
    }
  }

  async submitEnquiry() {
    await this.acceptTerms();
    await this.enquirySubmitBtn.click();
  }

  async isCartEmpty(): Promise<boolean> {
    const tableVisible = await this.cartTable.isVisible().catch(() => false);
    return !tableVisible;
  }
}
