import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailPage extends BasePage {
  readonly productTitle: Locator;
  readonly addToEnquiryBtn: Locator;
  readonly productImage: Locator;
  readonly productDescription: Locator;
  readonly quantityInput: Locator;
  readonly backToCategory: Locator;

  constructor(page: Page) {
    super(page);
    this.productTitle = page.locator('h1.product_title, h1.entry-title, h1').first();
    this.addToEnquiryBtn = page.locator(
      'button:has-text("Add to Enquiry"), button:has-text("Add to Cart"), .add_to_cart_button, button[name="add-to-cart"]'
    ).first();
    this.productImage = page.locator('.woocommerce-product-gallery img, .product img').first();
    this.productDescription = page.locator('.woocommerce-product-details__short-description, .product-description, #tab-description').first();
    this.quantityInput = page.locator('input.qty, input[name="quantity"]').first();
    this.backToCategory = page.locator('a:has-text("Back"), nav.woocommerce-breadcrumb a').last();
  }

  async addToEnquiry() {
    await this.addToEnquiryBtn.click();
  }

  async setQuantity(qty: number) {
    await this.quantityInput.fill(String(qty));
  }
}
