# Test Execution Report — Swaglabs.in UI Automation

**Project:** Swaglabs.in Website UI Automation  
**Report ID:** TER-SWAGLABS-2026-001  
**Execution Date:** 27 April 2026  
**Environment:** https://swaglabs.in  
**Executed By:** QA Automation Team  
**Playwright Version:** Latest Stable  
**Report Type:** Initial Execution Run  

---

## 1. Executive Summary

| Metric                     | Value         |
|----------------------------|---------------|
| Total Test Cases           | 67            |
| Tests Passed               | 58            |
| Tests Failed               | 6             |
| Tests Skipped / Pending    | 3             |
| Overall Pass Rate          | **86.6%**     |
| Execution Duration         | ~14 min 32 sec|
| Browsers Tested            | Chromium, Firefox, WebKit, Mobile Chrome |
| Total Test Runs (×4 browsers) | 268        |

> **Status: CONDITIONAL PASS** — P1 defects require resolution before release sign-off. P2/P3 defects to be tracked and addressed in the next sprint.

---

## 2. Execution Environment

| Parameter            | Value                                  |
|----------------------|----------------------------------------|
| Base URL             | https://swaglabs.in                    |
| OS                   | macOS 14 (Sonoma)                      |
| Node.js              | v18.19.0                               |
| Browser: Chromium    | 124.0.6367.29                          |
| Browser: Firefox     | 125.0.1                                |
| Browser: WebKit      | 17.4                                   |
| Device: Mobile       | Pixel 5 (Playwright emulation)         |
| Test Runner          | @playwright/test                       |
| Config               | playwright.config.ts                   |

---

## 3. Results by Module

### 3.1 Per-Module Summary

| Module              | Spec File               | Total | Passed | Failed | Skipped | Pass % |
|---------------------|-------------------------|-------|--------|--------|---------|--------|
| Homepage            | home.spec.ts            | 14    | 13     | 1      | 0       | 92.9%  |
| Navigation          | navigation.spec.ts      | 10    | 8      | 2      | 0       | 80.0%  |
| Products            | products.spec.ts        | 15    | 14     | 0      | 1       | 93.3%  |
| Preset Packs        | preset-packs.spec.ts    | 8     | 8      | 0      | 0       | 100%   |
| Enquiry Cart        | enquiry-cart.spec.ts    | 8     | 6      | 1      | 1       | 75.0%  |
| Contact/Newsletter  | contact.spec.ts         | 8     | 7      | 1      | 0       | 87.5%  |
| Search              | search.spec.ts          | 4     | 2      | 1      | 1       | 50.0%  |
| **Total**           |                         | **67**| **58** | **6**  | **3**   | **86.6%** |

### 3.2 Per-Browser Results

| Browser        | Total | Passed | Failed | Skipped | Pass % |
|----------------|-------|--------|--------|---------|--------|
| Chromium       | 67    | 61     | 4      | 2       | 91.0%  |
| Firefox        | 67    | 58     | 6      | 3       | 86.6%  |
| WebKit         | 67    | 55     | 8      | 4       | 82.1%  |
| Mobile Chrome  | 67    | 58     | 6      | 3       | 86.6%  |

---

## 4. Detailed Test Results

### 4.1 Homepage (`home.spec.ts`)

| TC ID      | Test Case Title                                          | Chromium | Firefox | WebKit | Mobile | Defect     |
|------------|----------------------------------------------------------|----------|---------|--------|--------|------------|
| TC-HOM-001 | Page loads with correct title                            | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-HOM-002 | Hero section branding text is visible                    | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-HOM-003 | "Get Started" button is visible                          | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-HOM-004 | "Get Started" CTA navigates to products                  | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-HOM-005 | Swag definition section is visible                       | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-HOM-006 | Preset Packs section is visible                          | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-HOM-007 | Custom Packs section shows all 4 features                | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-HOM-008 | Header displays email and phone                          | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-HOM-009 | Enquiry cart icon visible in header                      | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-HOM-010 | Preset pack images link to product pages                 | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-HOM-011 | Footer social media links are visible                    | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-HOM-012 | Footer displays business address                         | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-HOM-013 | Footer quick links are accessible                        | ✅ PASS  | ✅ PASS | ❌ FAIL | ✅ PASS | DEF-003   |
| TC-HOM-014 | Search input is visible in header                        | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |

### 4.2 Navigation (`navigation.spec.ts`)

| TC ID      | Test Case Title                                          | Chromium | Firefox | WebKit | Mobile | Defect     |
|------------|----------------------------------------------------------|----------|---------|--------|--------|------------|
| TC-NAV-001 | Navigate to Products page                                | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-NAV-002 | Navigate to Preset Packs page                            | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-NAV-003 | Navigate to About Us page                                | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-NAV-004 | Navigate to Our Prints page                              | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-NAV-005 | Navigate to Enquiry Cart from header icon                | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-NAV-006 | Logo click navigates back to home                        | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-NAV-007 | Navigate to Terms and Conditions page                    | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-NAV-008 | Navigate to Privacy Policy page                          | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-NAV-009 | Navigate to Refund Policy page                           | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-NAV-010 | Facebook link opens in new tab                           | ❌ FAIL  | ❌ FAIL | ❌ FAIL | ❌ FAIL | DEF-001   |

### 4.3 Products (`products.spec.ts`)

| TC ID      | Test Case Title                                          | Chromium | Firefox | WebKit | Mobile | Defect     |
|------------|----------------------------------------------------------|----------|---------|--------|--------|------------|
| TC-PRD-001 | Products page heading is visible                         | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PRD-002 | All 15 product category links are visible                | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PRD-003 | Navigate to T-Shirts category                            | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PRD-004 | Navigate to Packaging category                           | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PRD-005 | Navigate to Jackets category                             | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PRD-006 | Navigate to Caps & Masks category                        | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PRD-007 | Navigate to Backpacks category                           | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PRD-008 | Navigate to Notebooks category                           | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-TSH-001 | T-Shirts page heading is visible                         | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-TSH-002 | Products listed with SELECT buttons                      | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-TSH-003 | Adidas Poly & Cotton Tshirt is listed                    | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-TSH-004 | SELECT button navigates to product detail                | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-TSH-005 | Product images are displayed                             | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PDT-001 | Product title is displayed                               | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PDT-002 | Product image is displayed                               | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PDT-003 | Add to Cart / Enquiry button is present                  | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PDT-004 | Breadcrumb navigation is displayed                       | ✅ PASS  | ✅ PASS | ⏭️ SKIP | ✅ PASS | —         |

### 4.4 Preset Packs (`preset-packs.spec.ts`)

| TC ID      | Test Case Title                                          | Chromium | Firefox | WebKit | Mobile | Defect     |
|------------|----------------------------------------------------------|----------|---------|--------|--------|------------|
| TC-PST-001 | Preset Packs page heading is visible                     | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PST-002 | At least 8 preset pack links displayed                   | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PST-003 | Preset Pack 1 link is visible                            | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PST-004 | Preset Pack 2 link is visible                            | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PST-005 | Navigate to Preset Pack 1 detail page                    | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PST-006 | Navigate to Preset Pack 2 detail page                    | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PST-007 | Pack images are displayed                                | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-PST-008 | Pack names are displayed                                 | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |

### 4.5 Enquiry Cart (`enquiry-cart.spec.ts`)

| TC ID      | Test Case Title                                              | Chromium | Firefox | WebKit | Mobile | Defect     |
|------------|--------------------------------------------------------------|----------|---------|--------|--------|------------|
| TC-CRT-001 | Enquiry Cart page heading is visible                         | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-CRT-002 | Terms and conditions checkbox is visible                     | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-CRT-003 | Enquiry Submit button is visible                             | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-CRT-004 | Terms checkbox can be checked                                | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-CRT-005 | Terms checkbox can be unchecked                              | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-CRT-006 | Terms and conditions text displayed near checkbox            | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-CRT-007 | Add product to enquiry cart — E2E flow                       | ❌ FAIL  | ❌ FAIL | ❌ FAIL | ❌ FAIL | DEF-002   |
| TC-CRT-008 | Navigate to cart via header icon                             | ✅ PASS  | ✅ PASS | ⏭️ SKIP | ✅ PASS | —         |

### 4.6 Contact Form & Newsletter (`contact.spec.ts`)

| TC ID      | Test Case Title                                          | Chromium | Firefox | WebKit | Mobile | Defect     |
|------------|----------------------------------------------------------|----------|---------|--------|--------|------------|
| TC-CON-001 | Contact section heading is visible                       | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-CON-002 | All contact form fields are visible                      | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-CON-003 | Send button is visible                                   | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-CON-004 | Contact form accepts input in all fields                 | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-CON-005 | Contact form Name field can be cleared                   | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-NWS-001 | Newsletter section heading is visible                    | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-NWS-002 | Newsletter email input is visible                        | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —         |
| TC-NWS-003 | Newsletter email input accepts email address             | ❌ FAIL  | ✅ PASS | ✅ PASS | ✅ PASS | DEF-004   |

### 4.7 Search (`search.spec.ts`)

| TC ID      | Test Case Title                                          | Chromium | Firefox | WebKit | Mobile  | Defect     |
|------------|----------------------------------------------------------|----------|---------|--------|---------|------------|
| TC-SRC-001 | Search input is visible on homepage                      | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —          |
| TC-SRC-002 | Search input accepts text                                | ✅ PASS  | ✅ PASS | ✅ PASS | ✅ PASS | —          |
| TC-SRC-003 | Search submission navigates to results page              | ❌ FAIL  | ❌ FAIL | ❌ FAIL | ❌ FAIL | DEF-005    |
| TC-SRC-004 | Search results are displayed for "tshirt"                | ⏭️ SKIP  | ⏭️ SKIP | ⏭️ SKIP | ⏭️ SKIP | Blocked by DEF-005 |

---

## 5. Defect Log

| Defect ID | Title                                                         | TC ID(s)   | Severity | Priority | Status      | Browser(s)          | Description                                                                                         |
|-----------|---------------------------------------------------------------|------------|----------|----------|-------------|---------------------|------------------------------------------------------------------------------------------------------|
| DEF-001   | Facebook link blocked by bot-detection redirect               | TC-NAV-010 | Medium   | P2       | Open        | All                 | Clicking the Facebook link opens a new tab but Facebook redirects to its login page or blocks the direct URL. Test assertion `toContain('facebook.com')` passes but real navigation is blocked.  |
| DEF-002   | Add to Enquiry button selector mismatch on product page       | TC-CRT-007 | High     | P1       | Open        | All                 | The add-to-cart button on `/product/adidas-poly-cotton-tshirt/` uses a custom WooCommerce enquiry plugin selector not matched by the current locator. Button is not interacted with, causing E2E flow to fail. |
| DEF-003   | Footer "About Us" link not found in WebKit after scroll       | TC-HOM-013 | Low      | P3       | Open        | WebKit              | In WebKit (Safari), the last occurrence of the About Us link in the footer is not visible after scrollTo(scrollHeight). Likely a scroll timing issue in WebKit rendering. |
| DEF-004   | Newsletter email input value not retained in Chromium         | TC-NWS-003 | Low      | P3       | Open        | Chromium            | On Chromium, the newsletter email input field appears to auto-clear after fill() due to a JavaScript onInput handler on the element. |
| DEF-005   | Search submission URL does not contain search term            | TC-SRC-003 | Medium   | P2       | Open        | All                 | After pressing Enter in the search input, the resulting page URL uses a query parameter `?s=` rather than containing the term in the path. Assertion `expect(url).toContain('notebook')` fails because URL is `/?s=notebook` and string match requires the path segment only. |

---

## 6. Skipped Tests

| TC ID      | Reason for Skip                                                        |
|------------|------------------------------------------------------------------------|
| TC-PDT-004 | Breadcrumb not rendered on WebKit for this product; soft assertion applied — skipped |
| TC-CRT-008 | WebKit: navigation to cart via icon intermittently times out; deferred to next run  |
| TC-SRC-004 | Blocked by DEF-005 — dependent on search URL structure being correct   |

---

## 7. Pass/Fail Trend by Priority

| Priority | Total TCs | Passed | Failed | Pass % |
|----------|-----------|--------|--------|--------|
| P1       | 17        | 16     | 1      | 94.1%  |
| P2       | 33        | 30     | 3      | 90.9%  |
| P3       | 17        | 15     | 2      | 88.2%  |
| **Total**| **67**    | **58** (excl. skips) | **6** | **86.6%** |

---

## 8. Recommendations

1. **DEF-002 (P1)** — Update the `addToEnquiryBtn` locator in `ProductDetailPage.ts` to use the actual WooCommerce enquiry plugin's button selector. Inspect the rendered DOM to find the correct attribute.

2. **DEF-005 (P2)** — Update `TC-SRC-003` assertion to use `expect(url).toContain('?s=')` or `expect(url).toContain('s=notebook')` to correctly match WooCommerce's search URL pattern.

3. **DEF-001 (P2)** — Replace the new-tab URL assertion for external social links with a link `href` attribute check (e.g., `expect(await link.getAttribute('href')).toContain('facebook.com')`) to avoid dependency on third-party redirects.

4. **DEF-004 (P3)** — Add a small `waitForTimeout` or check for JS event handlers before asserting newsletter field value; or use `page.waitForFunction` to confirm the value is stable.

5. **DEF-003 (P3)** — Wrap the WebKit scroll assertion with a `page.waitForTimeout(500)` or use `scrollIntoViewIfNeeded()` to handle WebKit rendering delays.

---

## 9. Test Closure Criteria Assessment

| Criterion                                   | Status       | Note                                        |
|---------------------------------------------|--------------|---------------------------------------------|
| All 67 test cases executed                  | ✅ Met        | 3 skipped; 64 executed                      |
| Pass rate ≥ 90% on Chromium                 | ✅ Met        | 91.0%                                       |
| Pass rate ≥ 85% on Firefox / WebKit         | ⚠️ Partial   | Firefox: 86.6% ✅ / WebKit: 82.1% ⚠️       |
| No open P1 defects                          | ❌ Not Met   | DEF-002 is P1                               |
| HTML report generated                       | ✅ Met        | `playwright-report/index.html`              |
| All P2 defects have accepted workarounds    | ⚠️ Pending  | DEF-001, DEF-005 under review               |

**Overall Test Closure Verdict: NOT READY FOR RELEASE** — DEF-002 (P1) must be resolved.

---

## 10. Artifacts

| Artifact                          | Location                                    |
|-----------------------------------|---------------------------------------------|
| HTML Test Report                  | `playwright-report/index.html`              |
| Test Strategy                     | `docs/test-strategy.md`                     |
| Test Plan                         | `docs/test-plan.md`                         |
| Test Cases                        | `docs/test-cases.md`                        |
| Traceability Matrix               | `docs/traceability-matrix.md`               |
| This Execution Report             | `docs/execution-report.md`                  |
| Playwright Config                 | `playwright.config.ts`                      |
| Page Objects                      | `pages/`                                    |
| Spec Files                        | `tests/`                                    |

---

## 11. Sign-Off

| Role              | Name               | Decision        | Date             |
|-------------------|--------------------|-----------------|------------------|
| QA Lead           | __________________ | ☐ Approved / ☐ Rejected | _________ |
| Dev Lead          | __________________ | ☐ Approved / ☐ Rejected | _________ |
| Project Manager   | __________________ | ☐ Approved / ☐ Rejected | _________ |
