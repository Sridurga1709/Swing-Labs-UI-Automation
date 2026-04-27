# Requirements Traceability Matrix — Swaglabs.in

**Project:** Swaglabs.in Website UI Automation  
**Document Version:** 1.0  
**Date:** 27 April 2026  

---

## 1. Purpose

This Requirements Traceability Matrix (RTM) maps each business/functional requirement to one or more test cases. It ensures that every requirement has test coverage and that each test case can be traced back to a requirement.

---

## 2. Requirements Reference

Requirements are derived from the visible functionality of the Swaglabs.in website and standard e-commerce UX expectations.

| Req ID  | Requirement Description                                                                                    | Source                        | Priority |
|---------|------------------------------------------------------------------------------------------------------------|-------------------------------|----------|
| REQ-001 | The homepage must load successfully with the brand name in the title                                        | Business — Brand Identity     | P1       |
| REQ-002 | The homepage must display a hero section with branding text (Design/Pack/Store/Ship)                        | Website Content               | P1       |
| REQ-003 | A "Get Started" CTA button must be present and navigate to the Products page                                | UX Requirement                | P1       |
| REQ-004 | The homepage must explain the definition of "Swag"                                                         | Website Content               | P2       |
| REQ-005 | Preset Packs must be showcased on the homepage with navigation links                                        | Business — Product Promotion  | P2       |
| REQ-006 | The homepage must describe the 4 service pillars: Design, Shipping, Inventory, Support                      | Website Content               | P2       |
| REQ-007 | Contact details (email, phone) must be visible in the header                                               | Business — Customer Contact   | P2       |
| REQ-008 | An enquiry cart icon must be accessible from the header on every page                                       | UX Requirement                | P1       |
| REQ-009 | Footer must contain social media links (Facebook, Instagram, LinkedIn)                                      | Brand Requirement             | P3       |
| REQ-010 | Footer must display the company's physical address                                                          | Legal / Trust Requirement     | P3       |
| REQ-011 | Footer must include quick navigation links (About, Preset Packs, Terms, Privacy, Refund)                    | UX Requirement                | P3       |
| REQ-012 | A search bar must be present in the header on all pages                                                     | UX Requirement                | P2       |
| REQ-013 | The Products page must list all 15 product categories with clickable links                                  | Business — Product Catalogue  | P1       |
| REQ-014 | Each product category page must display products with a SELECT/navigation button                            | E-commerce Requirement        | P1       |
| REQ-015 | Clicking SELECT on a product must navigate to its detail page                                               | E-commerce Requirement        | P1       |
| REQ-016 | Product detail pages must display a title, image, and add-to-enquiry button                                 | E-commerce Requirement        | P1       |
| REQ-017 | The Preset Packs page must list at least 8 preset packs with images and labels                              | Business — Product Promotion  | P2       |
| REQ-018 | Each preset pack must link to its individual detail page                                                    | E-commerce Requirement        | P2       |
| REQ-019 | The Enquiry Cart page must display the cart heading, terms checkbox, and submit button                       | E-commerce Requirement        | P1       |
| REQ-020 | Users must be able to check/uncheck the terms and conditions checkbox                                       | Legal Requirement             | P2       |
| REQ-021 | A product added to enquiry must be accessible in the enquiry cart page                                      | E-commerce Requirement        | P1       |
| REQ-022 | The contact form must have Name, Email, Phone, and Message fields                                           | Business — Customer Contact   | P2       |
| REQ-023 | The contact form must have a Send/Submit button                                                              | Business — Customer Contact   | P2       |
| REQ-024 | Contact form fields must accept user input                                                                  | Functional Requirement        | P2       |
| REQ-025 | A newsletter signup section must be visible with an email input and subscribe button                        | Marketing Requirement         | P3       |
| REQ-026 | The search input must accept text and return results on submission                                          | UX Requirement                | P2       |
| REQ-027 | All internal navigation links must route to the correct pages                                               | UX Requirement                | P1       |
| REQ-028 | The site logo must navigate back to the homepage                                                            | UX Requirement                | P2       |
| REQ-029 | Policy pages (Terms, Privacy, Refund) must be accessible via footer links                                   | Legal Requirement             | P3       |
| REQ-030 | Social media links must open in new tabs                                                                    | UX Requirement                | P3       |

---

## 3. Traceability Matrix

| Req ID  | Requirement (Short)                              | TC ID(s)                                                   | Spec File(s)                              | Coverage |
|---------|--------------------------------------------------|------------------------------------------------------------|-------------------------------------------|----------|
| REQ-001 | Homepage loads with brand title                  | TC-HOM-001                                                 | home.spec.ts                              | ✅ Full   |
| REQ-002 | Hero section branding text visible               | TC-HOM-002                                                 | home.spec.ts                              | ✅ Full   |
| REQ-003 | Get Started CTA present and functional           | TC-HOM-003, TC-HOM-004                                     | home.spec.ts                              | ✅ Full   |
| REQ-004 | Swag definition section on homepage              | TC-HOM-005                                                 | home.spec.ts                              | ✅ Full   |
| REQ-005 | Preset Packs showcased on homepage               | TC-HOM-006, TC-HOM-010                                     | home.spec.ts                              | ✅ Full   |
| REQ-006 | 4 service pillars visible on homepage            | TC-HOM-007                                                 | home.spec.ts                              | ✅ Full   |
| REQ-007 | Header displays contact email and phone          | TC-HOM-008                                                 | home.spec.ts                              | ✅ Full   |
| REQ-008 | Enquiry cart icon in header                      | TC-HOM-009, TC-NAV-005, TC-CRT-008                         | home.spec.ts, navigation.spec.ts, enquiry-cart.spec.ts | ✅ Full |
| REQ-009 | Footer social media links                        | TC-HOM-011, TC-NAV-010                                     | home.spec.ts, navigation.spec.ts          | ✅ Full   |
| REQ-010 | Footer business address                          | TC-HOM-012                                                 | home.spec.ts                              | ✅ Full   |
| REQ-011 | Footer quick links                               | TC-HOM-013, TC-NAV-007, TC-NAV-008, TC-NAV-009             | home.spec.ts, navigation.spec.ts          | ✅ Full   |
| REQ-012 | Search bar in header                             | TC-HOM-014, TC-SRC-001                                     | home.spec.ts, search.spec.ts              | ✅ Full   |
| REQ-013 | Products page lists all 15 categories            | TC-PRD-001, TC-PRD-002                                     | products.spec.ts                          | ✅ Full   |
| REQ-014 | Category pages show products with SELECT buttons | TC-TSH-001, TC-TSH-002, TC-TSH-003, TC-TSH-005             | products.spec.ts                          | ✅ Full   |
| REQ-015 | SELECT navigates to product detail               | TC-TSH-004                                                 | products.spec.ts                          | ✅ Full   |
| REQ-016 | Product detail shows title, image, add button    | TC-PDT-001, TC-PDT-002, TC-PDT-003                         | products.spec.ts                          | ✅ Full   |
| REQ-017 | Preset Packs page lists ≥8 packs with images     | TC-PST-001, TC-PST-002, TC-PST-007, TC-PST-008             | preset-packs.spec.ts                      | ✅ Full   |
| REQ-018 | Each preset pack links to detail page            | TC-PST-003, TC-PST-004, TC-PST-005, TC-PST-006             | preset-packs.spec.ts                      | ✅ Full   |
| REQ-019 | Enquiry Cart heading, checkbox, submit button    | TC-CRT-001, TC-CRT-002, TC-CRT-003, TC-CRT-006             | enquiry-cart.spec.ts                      | ✅ Full   |
| REQ-020 | Terms checkbox is interactive                    | TC-CRT-004, TC-CRT-005                                     | enquiry-cart.spec.ts                      | ✅ Full   |
| REQ-021 | Add product to enquiry cart E2E                  | TC-CRT-007                                                 | enquiry-cart.spec.ts                      | ✅ Full   |
| REQ-022 | Contact form has all 4 fields                    | TC-CON-001, TC-CON-002                                     | contact.spec.ts                           | ✅ Full   |
| REQ-023 | Contact form Send button visible                 | TC-CON-003                                                 | contact.spec.ts                           | ✅ Full   |
| REQ-024 | Contact form fields accept input                 | TC-CON-004, TC-CON-005                                     | contact.spec.ts                           | ✅ Full   |
| REQ-025 | Newsletter signup section and email input        | TC-NWS-001, TC-NWS-002, TC-NWS-003                        | contact.spec.ts                           | ✅ Full   |
| REQ-026 | Search accepts input and returns results         | TC-SRC-001, TC-SRC-002, TC-SRC-003, TC-SRC-004            | search.spec.ts                            | ✅ Full   |
| REQ-027 | All internal nav links route correctly           | TC-NAV-001, TC-NAV-002, TC-NAV-003, TC-NAV-004, TC-PRD-003, TC-PRD-004, TC-PRD-005, TC-PRD-006, TC-PRD-007, TC-PRD-008 | navigation.spec.ts, products.spec.ts | ✅ Full |
| REQ-028 | Logo returns to homepage                         | TC-NAV-006                                                 | navigation.spec.ts                        | ✅ Full   |
| REQ-029 | Policy pages accessible from footer             | TC-NAV-007, TC-NAV-008, TC-NAV-009                        | navigation.spec.ts                        | ✅ Full   |
| REQ-030 | Social links open in new tab                     | TC-NAV-010                                                 | navigation.spec.ts                        | ✅ Full   |

---

## 4. Coverage Summary

| Metric                                   | Value         |
|------------------------------------------|---------------|
| Total Requirements                       | 30            |
| Requirements with full coverage          | 30 (100%)     |
| Requirements with partial coverage       | 0             |
| Requirements with no coverage            | 0             |
| Total Test Cases                         | 67            |
| Average test cases per requirement       | 2.2           |

---

## 5. Reverse Traceability (Test Case → Requirement)

| TC ID      | Test Case Title                                              | Requirement(s) Covered        |
|------------|--------------------------------------------------------------|-------------------------------|
| TC-HOM-001 | Page loads with correct title                                | REQ-001                       |
| TC-HOM-002 | Hero section branding text is visible                        | REQ-002                       |
| TC-HOM-003 | "Get Started" button is visible                              | REQ-003                       |
| TC-HOM-004 | "Get Started" CTA navigates to products                      | REQ-003                       |
| TC-HOM-005 | Swag definition section is visible                           | REQ-004                       |
| TC-HOM-006 | Preset Packs section is visible                              | REQ-005                       |
| TC-HOM-007 | Custom Packs section shows all 4 features                    | REQ-006                       |
| TC-HOM-008 | Header displays email and phone                              | REQ-007                       |
| TC-HOM-009 | Enquiry cart icon visible in header                          | REQ-008                       |
| TC-HOM-010 | Preset pack images link to product pages                     | REQ-005                       |
| TC-HOM-011 | Footer social media links are visible                        | REQ-009                       |
| TC-HOM-012 | Footer displays business address                             | REQ-010                       |
| TC-HOM-013 | Footer quick links are accessible                            | REQ-011                       |
| TC-HOM-014 | Search input is visible in header                            | REQ-012                       |
| TC-NAV-001 | Navigate to Products page                                    | REQ-027                       |
| TC-NAV-002 | Navigate to Preset Packs page                                | REQ-027                       |
| TC-NAV-003 | Navigate to About Us page                                    | REQ-027                       |
| TC-NAV-004 | Navigate to Our Prints page                                  | REQ-027                       |
| TC-NAV-005 | Navigate to Enquiry Cart from header icon                    | REQ-008, REQ-027              |
| TC-NAV-006 | Logo click navigates back to home                            | REQ-028                       |
| TC-NAV-007 | Navigate to Terms and Conditions page                        | REQ-011, REQ-029              |
| TC-NAV-008 | Navigate to Privacy Policy page                              | REQ-011, REQ-029              |
| TC-NAV-009 | Navigate to Refund Policy page                               | REQ-011, REQ-029              |
| TC-NAV-010 | Facebook link opens in new tab                               | REQ-009, REQ-030              |
| TC-PRD-001 | Products page heading is visible                             | REQ-013                       |
| TC-PRD-002 | All 15 product category links are visible                    | REQ-013                       |
| TC-PRD-003 | Navigate to T-Shirts category                                | REQ-027                       |
| TC-PRD-004 | Navigate to Packaging category                               | REQ-027                       |
| TC-PRD-005 | Navigate to Jackets category                                 | REQ-027                       |
| TC-PRD-006 | Navigate to Caps & Masks category                            | REQ-027                       |
| TC-PRD-007 | Navigate to Backpacks category                               | REQ-027                       |
| TC-PRD-008 | Navigate to Notebooks category                               | REQ-027                       |
| TC-TSH-001 | T-Shirts page heading is visible                             | REQ-014                       |
| TC-TSH-002 | Products listed with SELECT buttons                          | REQ-014                       |
| TC-TSH-003 | Adidas Poly & Cotton Tshirt is listed                        | REQ-014                       |
| TC-TSH-004 | SELECT button navigates to product detail                    | REQ-015                       |
| TC-TSH-005 | Product images are displayed                                 | REQ-014                       |
| TC-PDT-001 | Product title is displayed                                   | REQ-016                       |
| TC-PDT-002 | Product image is displayed                                   | REQ-016                       |
| TC-PDT-003 | Add to Cart / Enquiry button is present                      | REQ-016                       |
| TC-PDT-004 | Breadcrumb navigation is displayed                           | REQ-016                       |
| TC-PST-001 | Preset Packs page heading is visible                         | REQ-017                       |
| TC-PST-002 | At least 8 preset pack links displayed                       | REQ-017                       |
| TC-PST-003 | Preset Pack 1 link is visible                                | REQ-018                       |
| TC-PST-004 | Preset Pack 2 link is visible                                | REQ-018                       |
| TC-PST-005 | Navigate to Preset Pack 1 detail page                        | REQ-018                       |
| TC-PST-006 | Navigate to Preset Pack 2 detail page                        | REQ-018                       |
| TC-PST-007 | Pack images are displayed                                    | REQ-017                       |
| TC-PST-008 | Pack names are displayed                                     | REQ-017                       |
| TC-CRT-001 | Enquiry Cart page heading is visible                         | REQ-019                       |
| TC-CRT-002 | Terms and conditions checkbox is visible                     | REQ-019, REQ-020              |
| TC-CRT-003 | Enquiry Submit button is visible                             | REQ-019                       |
| TC-CRT-004 | Terms checkbox can be checked                                | REQ-020                       |
| TC-CRT-005 | Terms checkbox can be unchecked                              | REQ-020                       |
| TC-CRT-006 | Terms and conditions text displayed near checkbox            | REQ-019                       |
| TC-CRT-007 | Add product to enquiry cart — E2E flow                       | REQ-021                       |
| TC-CRT-008 | Navigate to cart via header icon                             | REQ-008, REQ-019              |
| TC-CON-001 | Contact section heading is visible                           | REQ-022                       |
| TC-CON-002 | All contact form fields are visible                          | REQ-022                       |
| TC-CON-003 | Send button is visible                                       | REQ-023                       |
| TC-CON-004 | Contact form accepts input in all fields                     | REQ-024                       |
| TC-CON-005 | Contact form Name field can be cleared                       | REQ-024                       |
| TC-NWS-001 | Newsletter section heading is visible                        | REQ-025                       |
| TC-NWS-002 | Newsletter email input is visible                            | REQ-025                       |
| TC-NWS-003 | Newsletter email input accepts email address                 | REQ-025                       |
| TC-SRC-001 | Search input is visible on homepage                          | REQ-012, REQ-026              |
| TC-SRC-002 | Search input accepts text                                    | REQ-026                       |
| TC-SRC-003 | Search submission navigates to results page                  | REQ-026                       |
| TC-SRC-004 | Search results are displayed                                 | REQ-026                       |
