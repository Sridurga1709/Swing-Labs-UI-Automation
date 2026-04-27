# Test Cases — Swaglabs.in UI Automation

**Project:** Swaglabs.in Website UI Automation  
**Document Version:** 1.0  
**Date:** 27 April 2026  
**Total Test Cases:** 67  

---

## Legend

| Column     | Description                                                   |
|------------|---------------------------------------------------------------|
| TC ID      | Unique test case identifier                                   |
| Spec File  | Playwright spec file containing this test                     |
| Priority   | P1 = Critical, P2 = High, P3 = Medium, P4 = Low              |
| Type       | Functional / Navigation / UI / E2E / Negative                |
| Status     | Active / Draft / Deprecated                                   |

---

## Module 1: Homepage (`home.spec.ts`)

| TC ID      | Test Case Title                                          | Pre-condition                | Test Steps                                                                                  | Expected Result                                              | Priority | Type         | Status |
|------------|----------------------------------------------------------|------------------------------|---------------------------------------------------------------------------------------------|--------------------------------------------------------------|----------|--------------|--------|
| TC-HOM-001 | Page loads with correct title                            | Site accessible              | 1. Navigate to `/` <br>2. Read page title                                                  | Title contains "swag" (case-insensitive)                     | P1       | Functional   | Active |
| TC-HOM-002 | Hero section branding text is visible                    | Homepage loaded              | 1. Navigate to `/` <br>2. Check hero heading element                                       | Hero heading is visible                                      | P1       | UI           | Active |
| TC-HOM-003 | "Get Started For Free" button is visible                 | Homepage loaded              | 1. Navigate to `/` <br>2. Check Get Started button                                         | Button is visible on page                                    | P1       | UI           | Active |
| TC-HOM-004 | "Get Started" CTA navigates to products                  | Homepage loaded              | 1. Navigate to `/` <br>2. Click "Get Started For Free" button                              | URL contains `/products`; products page loads                | P1       | Navigation   | Active |
| TC-HOM-005 | Swag definition section is visible                       | Homepage loaded              | 1. Navigate to `/` <br>2. Check "Swag (Noun)" section                                     | Definition section is visible                                | P2       | UI           | Active |
| TC-HOM-006 | Preset Packs section is visible                          | Homepage loaded              | 1. Navigate to `/` <br>2. Scroll to mid-page <br>3. Check Preset Packs section             | "Preset Packs" section is visible                            | P2       | UI           | Active |
| TC-HOM-007 | Custom Packs section shows all 4 features                | Homepage loaded              | 1. Navigate to `/` <br>2. Scroll to mid-page <br>3. Verify Design, Shipping, Inventory, Support | All 4 feature blocks are visible                        | P2       | UI           | Active |
| TC-HOM-008 | Header displays email and phone                          | Homepage loaded              | 1. Navigate to `/` <br>2. Check email and phone in header                                  | `hello@swaglabs.in` and phone number visible in header       | P2       | UI           | Active |
| TC-HOM-009 | Enquiry cart icon visible in header                      | Homepage loaded              | 1. Navigate to `/` <br>2. Locate enquiry cart link                                         | Cart icon/link is visible                                    | P1       | UI           | Active |
| TC-HOM-010 | Preset pack images link to product pages                 | Homepage loaded              | 1. Navigate to `/` <br>2. Count `a[href*="preset-pack"]` links                             | At least 1 preset pack image link is present                 | P2       | UI           | Active |
| TC-HOM-011 | Footer social media links are visible                    | Homepage loaded              | 1. Navigate to `/` <br>2. Scroll to bottom <br>3. Check Facebook, Instagram, LinkedIn     | All 3 social links are visible                               | P3       | UI           | Active |
| TC-HOM-012 | Footer displays business address                         | Homepage loaded              | 1. Navigate to `/` <br>2. Scroll to bottom <br>3. Check address text                       | "Star Gifting Solutions" address is visible                  | P3       | UI           | Active |
| TC-HOM-013 | Footer quick links are accessible                        | Homepage loaded              | 1. Navigate to `/` <br>2. Scroll to bottom <br>3. Check About Us link                     | About Us link is visible in footer                           | P3       | UI           | Active |
| TC-HOM-014 | Search input is visible in header                        | Homepage loaded              | 1. Navigate to `/` <br>2. Locate search input                                              | Search input field is visible                                | P2       | UI           | Active |

---

## Module 2: Navigation (`navigation.spec.ts`)

| TC ID      | Test Case Title                                          | Pre-condition                | Test Steps                                                                                       | Expected Result                                              | Priority | Type         | Status |
|------------|----------------------------------------------------------|------------------------------|--------------------------------------------------------------------------------------------------|--------------------------------------------------------------|----------|--------------|--------|
| TC-NAV-001 | Navigate to Products page                                | Homepage loaded              | 1. Navigate to `/` <br>2. Click Products link                                                    | URL changes to `/products/`; "Products" h1 visible           | P1       | Navigation   | Active |
| TC-NAV-002 | Navigate to Preset Packs page                            | Homepage loaded              | 1. Navigate to `/` <br>2. Click Preset Packs link                                               | URL changes to `/preset-packs/`; "Preset Packs" h1 visible   | P2       | Navigation   | Active |
| TC-NAV-003 | Navigate to About Us page                                | Homepage loaded              | 1. Navigate to `/` <br>2. Click About Us link                                                   | URL contains `/about-us`                                     | P2       | Navigation   | Active |
| TC-NAV-004 | Navigate to Our Prints page                              | Homepage loaded              | 1. Navigate to `/` <br>2. Click Our Prints link                                                 | URL contains `/our-prints`                                   | P2       | Navigation   | Active |
| TC-NAV-005 | Navigate to Enquiry Cart from header icon                | Homepage loaded              | 1. Navigate to `/` <br>2. Click enquiry cart icon in header                                     | URL changes to `/enquiry-cart/`; "Enquiry Cart" h1 visible   | P1       | Navigation   | Active |
| TC-NAV-006 | Logo click navigates back to home                        | Products page loaded         | 1. Navigate to `/products/` <br>2. Click site logo                                              | URL returns to root `https://swaglabs.in/`                   | P2       | Navigation   | Active |
| TC-NAV-007 | Navigate to Terms and Conditions page                    | Homepage loaded              | 1. Navigate to `/` <br>2. Scroll to footer <br>3. Click Terms & Conditions link                 | URL contains `terms`                                         | P3       | Navigation   | Active |
| TC-NAV-008 | Navigate to Privacy Policy page                          | Homepage loaded              | 1. Navigate to `/` <br>2. Scroll to footer <br>3. Click Privacy Policy link                     | URL contains `privacy`                                       | P3       | Navigation   | Active |
| TC-NAV-009 | Navigate to Refund Policy page                           | Homepage loaded              | 1. Navigate to `/` <br>2. Scroll to footer <br>3. Click Refund Policy link                      | URL contains `refund` or `return`                            | P3       | Navigation   | Active |
| TC-NAV-010 | Facebook link opens in new tab                           | Homepage loaded              | 1. Navigate to `/` <br>2. Scroll to footer <br>3. Click Facebook icon <br>4. Capture new tab    | New tab opens with URL containing `facebook.com`             | P3       | Navigation   | Active |

---

## Module 3: Products (`products.spec.ts`)

### 3.1 Products Listing Page

| TC ID      | Test Case Title                                          | Pre-condition                | Test Steps                                                                                      | Expected Result                                              | Priority | Type         | Status |
|------------|----------------------------------------------------------|------------------------------|-------------------------------------------------------------------------------------------------|--------------------------------------------------------------|----------|--------------|--------|
| TC-PRD-001 | Products page heading is visible                         | Products page loaded         | 1. Navigate to `/products/` <br>2. Check h1 heading                                            | "Products" heading is visible                                | P1       | UI           | Active |
| TC-PRD-002 | All 15 product category links are visible                | Products page loaded         | 1. Navigate to `/products/` <br>2. Verify link for each of the 15 categories                   | All 15 category links are visible                            | P1       | UI           | Active |
| TC-PRD-003 | Navigate to T-Shirts category                            | Products page loaded         | 1. Navigate to `/products/` <br>2. Click T-Shirts link                                         | URL changes to `/t-shirt/`; heading visible                  | P1       | Navigation   | Active |
| TC-PRD-004 | Navigate to Packaging category                           | Products page loaded         | 1. Navigate to `/products/` <br>2. Click Packaging link                                        | URL contains `/packaging/`                                   | P2       | Navigation   | Active |
| TC-PRD-005 | Navigate to Jackets category                             | Products page loaded         | 1. Navigate to `/products/` <br>2. Click Jackets link                                          | URL contains `/jackets/`                                     | P2       | Navigation   | Active |
| TC-PRD-006 | Navigate to Caps & Masks category                        | Products page loaded         | 1. Navigate to `/products/` <br>2. Click Caps & Masks link                                     | URL contains `/caps-and-masks/`                              | P2       | Navigation   | Active |
| TC-PRD-007 | Navigate to Backpacks category                           | Products page loaded         | 1. Navigate to `/products/` <br>2. Click Backpacks link                                        | URL contains `/backpacks`                                    | P2       | Navigation   | Active |
| TC-PRD-008 | Navigate to Notebooks category                           | Products page loaded         | 1. Navigate to `/products/` <br>2. Click Notebooks link                                        | URL contains `/notebooks/`                                   | P2       | Navigation   | Active |

### 3.2 T-Shirts Category Page

| TC ID      | Test Case Title                                          | Pre-condition                | Test Steps                                                                                      | Expected Result                                              | Priority | Type         | Status |
|------------|----------------------------------------------------------|------------------------------|-------------------------------------------------------------------------------------------------|--------------------------------------------------------------|----------|--------------|--------|
| TC-TSH-001 | T-Shirts page heading is visible                         | T-Shirts page loaded         | 1. Navigate to `/t-shirt/` <br>2. Check h1 heading                                             | Heading matches "T-Shirt" (case-insensitive regex)           | P1       | UI           | Active |
| TC-TSH-002 | Products are listed with SELECT buttons                  | T-Shirts page loaded         | 1. Navigate to `/t-shirt/` <br>2. Count SELECT buttons                                         | At least 1 SELECT button is present                          | P1       | UI           | Active |
| TC-TSH-003 | Adidas Poly & Cotton Tshirt is listed                    | T-Shirts page loaded         | 1. Navigate to `/t-shirt/` <br>2. Check `a[href*="adidas-poly-cotton-tshirt"]`                 | Product link is visible                                      | P2       | UI           | Active |
| TC-TSH-004 | SELECT button navigates to product detail page           | T-Shirts page loaded         | 1. Navigate to `/t-shirt/` <br>2. Click first SELECT button                                    | URL contains `/product/`; product detail page loads          | P1       | Navigation   | Active |
| TC-TSH-005 | Product images are displayed                             | T-Shirts page loaded         | 1. Navigate to `/t-shirt/` <br>2. Count product images                                         | At least 1 product image is present                          | P2       | UI           | Active |

### 3.3 Product Detail Page

| TC ID      | Test Case Title                                          | Pre-condition                      | Test Steps                                                                                         | Expected Result                                              | Priority | Type         | Status |
|------------|----------------------------------------------------------|------------------------------------|-----------------------------------------------------------------------------------------------------|--------------------------------------------------------------|----------|--------------|--------|
| TC-PDT-001 | Product title is displayed                               | Product detail page loaded         | 1. Navigate to `/product/adidas-poly-cotton-tshirt/` <br>2. Check h1 element                       | H1 title is visible and non-empty                            | P1       | UI           | Active |
| TC-PDT-002 | Product image is displayed                               | Product detail page loaded         | 1. Navigate to `/product/adidas-poly-cotton-tshirt/` <br>2. Check product gallery image            | At least one product image is visible                        | P1       | UI           | Active |
| TC-PDT-003 | Add to Cart / Enquiry button is present                  | Product detail page loaded         | 1. Navigate to `/product/adidas-poly-cotton-tshirt/` <br>2. Check add button                       | Add to Cart or Enquiry button is visible                     | P1       | UI           | Active |
| TC-PDT-004 | Breadcrumb navigation is displayed (if present)          | Product detail page loaded         | 1. Navigate to `/product/adidas-poly-cotton-tshirt/` <br>2. Check breadcrumb element               | Breadcrumb is visible (soft assertion — may be optional)     | P3       | UI           | Active |

---

## Module 4: Preset Packs (`preset-packs.spec.ts`)

| TC ID      | Test Case Title                                          | Pre-condition                | Test Steps                                                                                       | Expected Result                                              | Priority | Type         | Status |
|------------|----------------------------------------------------------|------------------------------|--------------------------------------------------------------------------------------------------|--------------------------------------------------------------|----------|--------------|--------|
| TC-PST-001 | Preset Packs page heading is visible                     | Preset Packs page loaded     | 1. Navigate to `/preset-packs/` <br>2. Check h1 heading                                          | "Preset Packs" heading is visible                            | P1       | UI           | Active |
| TC-PST-002 | At least 8 preset pack links are displayed               | Preset Packs page loaded     | 1. Navigate to `/preset-packs/` <br>2. Count `a[href*="/product/preset-pack-"]`                  | Count ≥ 8                                                    | P2       | UI           | Active |
| TC-PST-003 | Preset Pack 1 link is visible                            | Preset Packs page loaded     | 1. Navigate to `/preset-packs/` <br>2. Check `a[href*="preset-pack-1"]`                          | Preset Pack 1 link is visible                                | P2       | UI           | Active |
| TC-PST-004 | Preset Pack 2 link is visible                            | Preset Packs page loaded     | 1. Navigate to `/preset-packs/` <br>2. Check `a[href*="preset-pack-2"]`                          | Preset Pack 2 link is visible                                | P2       | UI           | Active |
| TC-PST-005 | Navigate to Preset Pack 1 detail page                    | Preset Packs page loaded     | 1. Navigate to `/preset-packs/` <br>2. Click Preset Pack 1 link                                  | URL contains `preset-pack-1`                                 | P2       | Navigation   | Active |
| TC-PST-006 | Navigate to Preset Pack 2 detail page                    | Preset Packs page loaded     | 1. Navigate to `/preset-packs/` <br>2. Click Preset Pack 2 link                                  | URL contains `preset-pack-2`                                 | P2       | Navigation   | Active |
| TC-PST-007 | Pack images are displayed                                | Preset Packs page loaded     | 1. Navigate to `/preset-packs/` <br>2. Count images within preset-pack links                      | At least 1 pack image is present                             | P3       | UI           | Active |
| TC-PST-008 | Pack names are displayed                                 | Preset Packs page loaded     | 1. Navigate to `/preset-packs/` <br>2. Check text "Preset Pack"                                  | "Preset Pack" text is visible                                | P3       | UI           | Active |

---

## Module 5: Enquiry Cart (`enquiry-cart.spec.ts`)

| TC ID      | Test Case Title                                              | Pre-condition                | Test Steps                                                                                         | Expected Result                                              | Priority | Type         | Status |
|------------|--------------------------------------------------------------|------------------------------|----------------------------------------------------------------------------------------------------|--------------------------------------------------------------|----------|--------------|--------|
| TC-CRT-001 | Enquiry Cart page heading is visible                         | Cart page loaded             | 1. Navigate to `/enquiry-cart/` <br>2. Check h1 heading                                            | "Enquiry Cart" heading is visible                            | P1       | UI           | Active |
| TC-CRT-002 | Terms and conditions checkbox is visible                     | Cart page loaded             | 1. Navigate to `/enquiry-cart/` <br>2. Check checkbox element                                     | Checkbox is visible                                          | P2       | UI           | Active |
| TC-CRT-003 | Enquiry Submit button is visible                             | Cart page loaded             | 1. Navigate to `/enquiry-cart/` <br>2. Check submit button                                        | Submit button is visible                                     | P2       | UI           | Active |
| TC-CRT-004 | Terms checkbox can be checked                                | Cart page loaded             | 1. Navigate to `/enquiry-cart/` <br>2. Click checkbox                                             | Checkbox state becomes checked                               | P2       | Functional   | Active |
| TC-CRT-005 | Terms checkbox can be unchecked                              | Cart page loaded             | 1. Navigate to `/enquiry-cart/` <br>2. Check then uncheck checkbox                                | Checkbox state becomes unchecked                             | P2       | Functional   | Active |
| TC-CRT-006 | Terms and conditions text is displayed near checkbox         | Cart page loaded             | 1. Navigate to `/enquiry-cart/` <br>2. Look for terms text label                                  | "terms and conditions" text is visible                       | P3       | UI           | Active |
| TC-CRT-007 | Add product to enquiry cart — end-to-end flow                | Site accessible              | 1. Navigate to product page <br>2. Click Add to Enquiry/Cart <br>3. Navigate to enquiry cart      | Cart page loads successfully after product addition          | P1       | E2E          | Active |
| TC-CRT-008 | Navigate to cart via header icon                             | Homepage loaded              | 1. Navigate to `/` <br>2. Click enquiry cart icon in header                                       | URL changes to `/enquiry-cart/`; heading visible             | P1       | Navigation   | Active |

---

## Module 6: Contact Form & Newsletter (`contact.spec.ts`)

| TC ID      | Test Case Title                                          | Pre-condition                | Test Steps                                                                                          | Expected Result                                              | Priority | Type         | Status |
|------------|----------------------------------------------------------|------------------------------|-----------------------------------------------------------------------------------------------------|--------------------------------------------------------------|----------|--------------|--------|
| TC-CON-001 | Contact section heading is visible                       | Homepage loaded, scrolled   | 1. Navigate to `/` <br>2. Scroll to bottom <br>3. Check "Questions" heading                         | "Questions" heading is visible                               | P2       | UI           | Active |
| TC-CON-002 | All contact form fields are visible                      | Homepage loaded, scrolled   | 1. Navigate to `/` <br>2. Scroll to bottom <br>3. Check Name, Email, Phone, Message fields          | All 4 fields are visible                                     | P2       | UI           | Active |
| TC-CON-003 | Send button is visible                                   | Homepage loaded, scrolled   | 1. Navigate to `/` <br>2. Scroll to bottom <br>3. Check Send button                                 | Send button is visible                                       | P2       | UI           | Active |
| TC-CON-004 | Contact form accepts input in all fields                 | Homepage loaded, scrolled   | 1. Navigate to `/` <br>2. Scroll to bottom <br>3. Fill all fields with test data                   | All fields retain the entered values                         | P2       | Functional   | Active |
| TC-CON-005 | Contact form Name field can be cleared                   | Contact form visible         | 1. Fill Name field with "Test User" <br>2. Clear the field                                          | Name field value is empty after clear                        | P3       | Negative     | Active |
| TC-NWS-001 | Newsletter section heading is visible                    | Homepage loaded, scrolled   | 1. Navigate to `/` <br>2. Scroll to bottom <br>3. Check newsletter text                             | "Sign-Up For More" or "Newsletter" text is visible           | P3       | UI           | Active |
| TC-NWS-002 | Newsletter email input is visible                        | Homepage loaded, scrolled   | 1. Navigate to `/` <br>2. Scroll to bottom <br>3. Locate email input                               | Email input is visible                                       | P3       | UI           | Active |
| TC-NWS-003 | Newsletter email input accepts email address             | Homepage loaded, scrolled   | 1. Navigate to `/` <br>2. Scroll to bottom <br>3. Fill email input with `newsletter@example.com`   | Input retains the entered email value                        | P3       | Functional   | Active |

---

## Module 7: Search (`search.spec.ts`)

| TC ID      | Test Case Title                                          | Pre-condition                | Test Steps                                                                                         | Expected Result                                              | Priority | Type         | Status |
|------------|----------------------------------------------------------|------------------------------|----------------------------------------------------------------------------------------------------|--------------------------------------------------------------|----------|--------------|--------|
| TC-SRC-001 | Search input is visible on homepage                      | Homepage loaded              | 1. Navigate to `/` <br>2. Locate search input field                                                | Search input is visible                                      | P2       | UI           | Active |
| TC-SRC-002 | Search input accepts text                                | Homepage loaded              | 1. Navigate to `/` <br>2. Type "T-Shirt" in search box                                            | Input field value equals "T-Shirt"                           | P2       | Functional   | Active |
| TC-SRC-003 | Search submission navigates to results page              | Homepage loaded              | 1. Navigate to `/` <br>2. Type "notebook" <br>3. Press Enter                                      | URL contains "notebook"; results page loads                  | P2       | Functional   | Active |
| TC-SRC-004 | Search results are displayed for "tshirt"                | Homepage loaded              | 1. Navigate to `/` <br>2. Type "tshirt" <br>3. Press Enter <br>4. Check result elements           | At least one result element is visible                       | P2       | Functional   | Active |

---

## Summary

| Module           | Spec File              | Test Count | P1 | P2 | P3 | P4 |
|------------------|------------------------|------------|----|----|----|----|
| Homepage         | home.spec.ts           | 14         | 4  | 5  | 5  | 0  |
| Navigation       | navigation.spec.ts     | 10         | 2  | 4  | 4  | 0  |
| Products         | products.spec.ts       | 15         | 7  | 6  | 2  | 0  |
| Preset Packs     | preset-packs.spec.ts   | 8          | 1  | 5  | 2  | 0  |
| Enquiry Cart     | enquiry-cart.spec.ts   | 8          | 3  | 4  | 1  | 0  |
| Contact/Newsletter | contact.spec.ts      | 8          | 0  | 5  | 3  | 0  |
| Search           | search.spec.ts         | 4          | 0  | 4  | 0  | 0  |
| **Total**        |                        | **67**     |**17**|**33**|**17**|**0**|
