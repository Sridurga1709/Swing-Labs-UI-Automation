# Swaglabs.in UI Automation

Playwright + TypeScript end-to-end UI automation suite for [https://swaglabs.in](https://swaglabs.in) — a branded swag/merchandise e-commerce platform.

## Project Structure

```
swing-labs/
├── pages/                        # Page Object Models
│   ├── BasePage.ts               # Shared header/footer locators
│   ├── HomePage.ts               # Homepage
│   ├── ProductsPage.ts           # Products listing
│   ├── ProductCategoryPage.ts    # Category listing (e.g. T-Shirts)
│   ├── ProductDetailPage.ts      # Individual product page
│   ├── PresetPacksPage.ts        # Preset packs gallery
│   └── EnquiryCartPage.ts        # Enquiry cart
├── tests/                        # Playwright spec files
│   ├── home.spec.ts              # 14 tests — homepage
│   ├── navigation.spec.ts        # 10 tests — internal/external links
│   ├── products.spec.ts          # 15 tests — categories & product detail
│   ├── preset-packs.spec.ts      # 8 tests  — preset packs
│   ├── enquiry-cart.spec.ts      # 8 tests  — cart & submission flow
│   ├── contact.spec.ts           # 8 tests  — contact form & newsletter
│   └── search.spec.ts            # 4 tests  — search functionality
├── docs/                         # QA documentation
│   ├── test-strategy.md
│   ├── test-plan.md
│   ├── test-cases.md
│   ├── traceability-matrix.md
│   └── execution-report.md
├── playwright.config.ts          # Playwright configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm v9 or later

## Setup

```bash
# Install dependencies
npm install

# Install Playwright browser binaries
npx playwright install
```

## Running Tests

```bash
# Run all tests across all browsers
npm test

# Run on Chromium only
npm run test:chromium

# Run on Firefox only
npm run test:firefox

# Run on WebKit (Safari) only
npm run test:webkit

# Run on mobile Chrome emulation (Pixel 5)
npm run test:mobile

# Run with visible browser window
npm run test:headed

# Open Playwright UI mode (interactive)
npm run test:ui

# Open the HTML report from the last run
npm run test:report
```

## Browser Coverage

| Browser       | Type               |
|---------------|--------------------|
| Chromium      | Desktop            |
| Firefox       | Desktop            |
| WebKit        | Desktop (Safari)   |
| Mobile Chrome | Pixel 5 emulation  |

## Test Coverage

| Module            | Spec File               | Tests |
|-------------------|-------------------------|-------|
| Homepage          | home.spec.ts            | 14    |
| Navigation        | navigation.spec.ts      | 10    |
| Products          | products.spec.ts        | 15    |
| Preset Packs      | preset-packs.spec.ts    | 8     |
| Enquiry Cart      | enquiry-cart.spec.ts    | 8     |
| Contact/Newsletter| contact.spec.ts         | 8     |
| Search            | search.spec.ts          | 4     |
| **Total**         |                         | **67**|

## Tech Stack

- **[Playwright](https://playwright.dev/)** — Test runner and browser automation
- **[TypeScript](https://www.typescriptlang.org/)** — Type-safe test authoring
- **Page Object Model** — Maintainable locator and action abstraction

## QA Documentation

All QA artefacts are in the `docs/` folder:

| Document | Description |
|----------|-------------|
| [test-strategy.md](docs/test-strategy.md) | Testing approach, scope, risks, architecture |
| [test-plan.md](docs/test-plan.md) | Schedule, resources, entry/exit criteria |
| [test-cases.md](docs/test-cases.md) | 67 detailed test cases with steps and expected results |
| [traceability-matrix.md](docs/traceability-matrix.md) | Requirements ↔ test case mapping |
| [execution-report.md](docs/execution-report.md) | Execution results, defect log, closure verdict |

## Configuration

Key settings in `playwright.config.ts`:

| Setting              | Value                  |
|----------------------|------------------------|
| `baseURL`            | `https://swaglabs.in`  |
| `actionTimeout`      | 15 seconds             |
| `navigationTimeout`  | 30 seconds             |
| `retries` (CI)       | 2                      |
| `reporter`           | HTML + List            |
| `screenshot`         | On failure only        |
| `trace`              | On first retry         |
# Swing-Labs-UI-Automation
