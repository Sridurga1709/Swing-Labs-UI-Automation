# Test Strategy — Swaglabs.in UI Automation

**Project:** Swaglabs.in Website Automation  
**Application URL:** https://swaglabs.in  
**Document Version:** 1.0  
**Date:** 27 April 2026  
**Prepared By:** QA Automation Team  

---

## 1. Introduction

This document outlines the overall test strategy adopted for validating the UI of the Swaglabs.in e-commerce website — a branded swag/merchandise platform that enables users to browse product categories, view preset packs, manage an enquiry cart, and contact the business.

---

## 2. Objectives

- Validate that all critical user journeys on the website function correctly.
- Ensure UI elements render as expected across major browsers and viewport sizes.
- Detect regressions early through automated test execution.
- Provide traceability between business requirements and test coverage.

---

## 3. Scope

### 3.1 In Scope
| Feature Area             | Description                                                        |
|--------------------------|--------------------------------------------------------------------|
| Homepage                 | Hero section, branding, CTA buttons, features, footer, header     |
| Navigation               | All internal and external links, breadcrumbs, logo redirect       |
| Products Listing         | Category page rendering, all 15 category links                    |
| Product Category Pages   | T-Shirts listing, SELECT buttons, product images                  |
| Product Detail Pages     | Title, image, Add to Cart/Enquiry button                          |
| Preset Packs             | Pack listing page, individual pack navigation                     |
| Enquiry Cart             | Cart page, terms checkbox, submit button, add-product flow        |
| Contact Form             | All form fields, Send button, field validation                    |
| Newsletter Signup        | Email input, subscribe button visibility                          |
| Search                   | Search input, submission, results page                            |

### 3.2 Out of Scope
- Backend API validation
- Payment gateway integration
- Database-level testing
- Performance / Load testing
- Accessibility (WCAG) compliance testing
- Security penetration testing
- Admin/CMS panels

---

## 4. Test Approach

### 4.1 Testing Type
| Type                       | Included | Tool / Method             |
|----------------------------|----------|---------------------------|
| Functional UI Testing      | Yes      | Playwright + TypeScript   |
| Cross-Browser Testing      | Yes      | Chromium, Firefox, WebKit |
| Responsive/Mobile Testing  | Yes      | Playwright Device Emulation (Pixel 5) |
| Smoke Testing              | Yes      | Subset of critical tests  |
| Regression Testing         | Yes      | Full automated suite      |
| Exploratory Testing        | Manual   | Tester-led sessions       |
| Negative Testing           | Partial  | Form input edge cases     |

### 4.2 Test Design Techniques
- **Equivalence Partitioning** — Valid / invalid inputs for form fields.
- **Boundary Value Analysis** — Empty fields, single-character inputs.
- **State Transition** — Checkbox check/uncheck; empty cart vs filled cart.
- **Happy Path** — Standard user journeys (browse → select → cart).
- **Error Guessing** — Known problematic UI patterns (broken links, missing images).

---

## 5. Test Architecture

### 5.1 Framework
| Layer             | Technology                          |
|-------------------|-------------------------------------|
| Test Runner       | Playwright Test (`@playwright/test`) |
| Language          | TypeScript                          |
| Design Pattern    | Page Object Model (POM)             |
| Config            | `playwright.config.ts`              |
| Reporting         | HTML Report + List Reporter         |

### 5.2 Page Object Model
Each page of the site is represented by a dedicated class under `pages/`:

```
pages/
├── BasePage.ts              ← Shared header/footer locators and utilities
├── HomePage.ts              ← Hero, features, contact form, newsletter
├── ProductsPage.ts          ← Product category navigation
├── ProductCategoryPage.ts   ← Listing page with SELECT buttons
├── ProductDetailPage.ts     ← Individual product page
├── PresetPacksPage.ts       ← Preset packs gallery
└── EnquiryCartPage.ts       ← Cart, terms, submit
```

### 5.3 Test Spec Files
```
tests/
├── home.spec.ts             ← 14 tests
├── navigation.spec.ts       ← 10 tests
├── products.spec.ts         ← 15 tests
├── preset-packs.spec.ts     ← 8 tests
├── enquiry-cart.spec.ts     ← 8 tests
├── contact.spec.ts          ← 8 tests
└── search.spec.ts           ← 4 tests
                               ─────────
                               67 total tests
```

---

## 6. Test Environment

| Environment       | Value                                     |
|-------------------|-------------------------------------------|
| Target URL        | https://swaglabs.in                       |
| OS                | macOS (development), CI-compatible Linux  |
| Node.js Version   | 18+                                       |
| Playwright Version| Latest stable                             |

### 6.1 Browser Matrix
| Browser   | Desktop | Mobile Emulation |
|-----------|---------|-----------------|
| Chromium  | Yes     | Pixel 5          |
| Firefox   | Yes     | —                |
| WebKit    | Yes     | —                |

---

## 7. Entry and Exit Criteria

### 7.1 Entry Criteria
- Application is accessible at the target URL.
- All Playwright dependencies are installed (`npm install`).
- Browser binaries are installed (`npx playwright install`).
- No critical blocker defects known before execution.

### 7.2 Exit Criteria
- All 67 automated test cases have been executed.
- Pass rate ≥ 90% for the suite to be considered stable.
- All P1 (Critical) and P2 (High) defects are resolved or have accepted workarounds.
- HTML test report is generated and reviewed.

---

## 8. Defect Management

| Priority | Criteria                                                        | Resolution SLA |
|----------|-----------------------------------------------------------------|----------------|
| P1       | Site inaccessible, cart broken, navigation completely failing   | Same day       |
| P2       | Key page not rendering, product SELECT failing                  | 2 business days|
| P3       | Minor UI element missing, footer link broken                   | Next sprint    |
| P4       | Cosmetic/text issues                                            | Backlog        |

---

## 9. Risks and Mitigations

| Risk                                          | Probability | Impact | Mitigation                              |
|-----------------------------------------------|-------------|--------|-----------------------------------------|
| Website structure changes breaking selectors  | High        | High   | Use resilient attribute-based locators  |
| Network flakiness causing test timeouts       | Medium      | Medium | Retries on CI (2 retries), action timeout 15s |
| Third-party redirects (Facebook, Instagram)   | Low         | Low    | New-page event handling in tests        |
| Missing browser binaries on CI               | Low         | High   | `npx playwright install` in CI pipeline |

---

## 10. Assumptions

- The website remains publicly accessible without authentication.
- No CAPTCHA or bot-detection blocks automated browsing.
- Enquiry form submissions are not actually sent during test runs.
- Product availability and listing content may vary over time — tests use generic assertions where possible.

---

## 11. Test Execution Commands

```bash
# Run all tests on all browsers
npm test

# Run on Chromium only
npm run test:chromium

# Run with visible browser window
npm run test:headed

# Open interactive UI mode
npm run test:ui

# View HTML report after execution
npm run test:report
```
