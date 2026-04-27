# Test Plan — Swaglabs.in UI Automation

**Project:** Swaglabs.in Website UI Automation  
**Application URL:** https://swaglabs.in  
**Document Version:** 1.0  
**Date:** 27 April 2026  
**Prepared By:** QA Automation Team  
**Review Status:** Draft  

---

## 1. Test Plan Identifier

`TP-SWAGLABS-2026-001`

---

## 2. Introduction

This test plan describes the scope, approach, resources, and schedule for the UI automation testing of the Swaglabs.in website. The site is a branded swag e-commerce platform offering preset product packs and individual product categories. Users can browse products, view details, add items to an enquiry cart, fill contact forms, and subscribe to newsletters.

The automation suite is built using Playwright with TypeScript, following the Page Object Model design pattern.

---

## 3. Test Items

The following areas of the application are subject to testing:

| Test Item ID | Feature                   | URL Path                        |
|--------------|---------------------------|---------------------------------|
| TI-01        | Homepage                  | `/`                             |
| TI-02        | Products Listing          | `/products/`                    |
| TI-03        | T-Shirts Category         | `/t-shirt/`                     |
| TI-04        | Product Detail            | `/product/{slug}/`              |
| TI-05        | Preset Packs              | `/preset-packs/`                |
| TI-06        | Enquiry Cart              | `/enquiry-cart/`                |
| TI-07        | Contact Form              | `/` (scroll to footer section)  |
| TI-08        | Newsletter Signup         | `/` (scroll to footer section)  |
| TI-09        | Navigation Links          | All internal + external links   |
| TI-10        | Search Functionality      | `/` (header search bar)         |
| TI-11        | About Us                  | `/about-us/`                    |
| TI-12        | Our Prints                | `/our-prints/`                  |
| TI-13        | Policy Pages              | Terms, Privacy, Refund          |

---

## 4. Features to be Tested

| Feature                                  | Priority | Automated |
|------------------------------------------|----------|-----------|
| Homepage loads with correct title        | P1       | Yes       |
| Hero section and CTA button render       | P1       | Yes       |
| Get Started navigates to products        | P1       | Yes       |
| All product categories are accessible   | P1       | Yes       |
| Products listing page renders correctly  | P1       | Yes       |
| T-Shirts category lists products         | P1       | Yes       |
| SELECT button navigates to product detail| P1       | Yes       |
| Preset Packs page loads with all packs   | P2       | Yes       |
| Enquiry Cart page renders                | P1       | Yes       |
| Terms checkbox interaction               | P2       | Yes       |
| Enquiry Submit button present            | P2       | Yes       |
| Add product to enquiry cart flow         | P1       | Yes       |
| Contact form fields accept input         | P2       | Yes       |
| Newsletter email input                   | P3       | Yes       |
| Search input and submission              | P2       | Yes       |
| Navigation to About Us                   | P2       | Yes       |
| Navigation to Our Prints                 | P2       | Yes       |
| Footer links (social media)              | P3       | Yes       |
| Footer quick links (Terms, Privacy, etc.)| P3       | Yes       |
| Logo navigates back to home              | P2       | Yes       |
| Header contact info visible              | P3       | Yes       |

---

## 5. Features Not to be Tested

| Feature                           | Reason for Exclusion                          |
|-----------------------------------|-----------------------------------------------|
| Admin/WordPress CMS               | No access; out of scope                       |
| Payment processing                | No payment flows exist on site                |
| Email delivery from contact form  | Backend integration; not UI testable          |
| Image CDN / performance           | Requires separate performance tools           |
| SEO meta tags                     | Out of scope for functional UI testing        |
| CAPTCHA bypass                    | Not applicable; no CAPTCHA present            |
| Mobile native app                 | Web-only project                              |

---

## 6. Test Approach

### 6.1 Test Levels
- **UI Functional Testing** — Primary focus; validates visible behavior of every page.
- **Integration Testing** — Navigation flows that cross page boundaries.
- **End-to-End Testing** — Full user journey: homepage → product → cart.

### 6.2 Test Execution Strategy

| Phase     | Description                                      | Tests Included            |
|-----------|--------------------------------------------------|---------------------------|
| Smoke     | Quick sanity check; verifies core pages load     | home, navigation (5 each) |
| Regression| Full suite run on every code change              | All 67 tests              |
| Cross-Browser | Suite run on Chromium, Firefox, WebKit, Mobile | All 67 × 4 projects = 268 |

### 6.3 Test Data
| Data Type         | Value / Approach                                     |
|-------------------|------------------------------------------------------|
| Contact form name | `Test User`                                          |
| Contact email     | `test@example.com`                                   |
| Contact phone     | `9876543210`                                         |
| Contact message   | `This is a test message for automation.`             |
| Newsletter email  | `newsletter@example.com`                             |
| Search terms      | `T-Shirt`, `notebook`, `tshirt`                      |
| Product slug      | `adidas-poly-cotton-tshirt`                          |

---

## 7. Test Environment

### 7.1 Software Requirements

| Component             | Version / Detail                     |
|-----------------------|--------------------------------------|
| Node.js               | 18.x or later                        |
| npm                   | 9.x or later                         |
| @playwright/test      | Latest stable                        |
| TypeScript            | 5.x                                  |
| Operating System      | macOS / Ubuntu (CI)                  |

### 7.2 Setup Commands

```bash
npm install
npx playwright install
npm test
```

### 7.3 Network Requirements
- Outbound HTTPS access to `https://swaglabs.in`
- Outbound access to `https://www.facebook.com` for social link test

---

## 8. Test Schedule

| Phase                        | Planned Date       | Duration  | Owner         |
|------------------------------|--------------------|-----------|---------------|
| Test strategy & plan sign-off| 27 April 2026      | 1 day     | QA Lead       |
| Test case authoring          | 27 April 2026      | 1 day     | QA Engineer   |
| Automation framework setup   | 27 April 2026      | 1 day     | Automation QA |
| Initial test execution       | 28 April 2026      | 1 day     | Automation QA |
| Defect logging & triage      | 28–29 April 2026   | 2 days    | QA Team       |
| Regression cycle             | 30 April 2026      | 1 day     | Automation QA |
| Test closure & report        | 30 April 2026      | 0.5 day   | QA Lead       |

---

## 9. Staffing and Resources

| Role              | Responsibility                                       |
|-------------------|------------------------------------------------------|
| QA Lead           | Strategy, planning, test closure, sign-off           |
| Automation QA     | Framework setup, spec authoring, execution reporting |
| QA Engineer       | Test case documentation, manual exploratory testing  |
| Dev Team          | Defect fixes, environment support                    |

---

## 10. Risks and Contingencies

| Risk ID | Risk Description                                 | Probability | Impact | Contingency                                        |
|---------|--------------------------------------------------|-------------|--------|----------------------------------------------------|
| R-01    | Website selector changes after deployment        | High        | High   | Maintain POM; update selectors immediately         |
| R-02    | Network timeout in CI environment               | Medium      | Medium | Set `navigationTimeout: 30s`; retry on failure     |
| R-03    | New product categories added to the site         | Medium      | Low    | Update `PRODUCT_CATEGORIES` array in products spec |
| R-04    | External social links redirect to login page     | Low         | Low    | Test only that new page opens; skip content check  |
| R-05    | Test execution blocked by bot detection          | Low         | High   | Use headed mode; add realistic viewport settings   |

---

## 11. Approval and Sign-Off

| Role            | Name              | Signature  | Date             |
|-----------------|-------------------|------------|------------------|
| QA Lead         | _________________  | _________  | _____________    |
| Project Manager | _________________  | _________  | _____________    |
| Dev Lead        | _________________  | _________  | _____________    |

---

## 12. Defect Reporting

All defects identified during test execution should be raised with:

- **Title:** Clear one-line description of the failure.
- **Severity:** P1 / P2 / P3 / P4.
- **Steps to Reproduce:** Step-by-step sequence.
- **Expected Result:** What should happen.
- **Actual Result:** What actually happened.
- **Screenshot / Trace:** Attach Playwright screenshot or trace file from `playwright-report/`.
- **Browser:** Chromium / Firefox / WebKit / Mobile Chrome.
- **Test Case ID:** Reference to the failing test case (e.g., `TC-NAV-003`).

---

## 13. Pass / Fail Criteria

| Metric                             | Pass Threshold    |
|------------------------------------|-------------------|
| Overall test pass rate             | ≥ 90%             |
| P1 (Critical) defects open         | 0                 |
| P2 (High) defects open             | 0 (or workaround) |
| Chromium pass rate                 | ≥ 95%             |
| Firefox / WebKit pass rate         | ≥ 85%             |
| Mobile Chrome pass rate            | ≥ 80%             |
