# OrangeHRM – Playwright + Cucumber BDD Automation

> **Stack**: Playwright · Cucumber (BDD) · TypeScript · Page Object Model · Data-Driven (Scenario Outline)

---

## Project Structure

```
orangehrm-playwright/
│
├── features/                         ← Gherkin feature files
│   ├── login.feature                 ← Login scenarios
│   └── createEmployee.feature        ← Create Employee (data-driven)
│
├── step-definitions/                 ← Step implementations
│   ├── loginSteps.ts
│   └── createEmployeeSteps.ts
│
├── pages/                            ← Page Object Model classes
│   ├── LoginPage.ts
│   ├── AddEmployeePage.ts
│   └── PersonalDetailsPage.ts
│
├── hooks/
│   ├── world.ts                      ← Custom World (shared browser/page/POMs)
│   └── hooks.ts                      ← Before/After (launch browser, screenshot on fail)
│
├── utils/
│   ├── env.ts                        ← Base URL, credentials
│   └── generateReport.js             ← HTML report generator
│
├── cucumber.js                       ← Cucumber runner config
├── tsconfig.json
└── package.json
```

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browser binaries
npx playwright install chromium

# 3. Run all tests
npm test

# 4. Run by tag
npx cucumber-js --tags "@smoke"
npx cucumber-js --tags "@data-driven"
npx cucumber-js --tags "@login"
npx cucumber-js --tags "@regression"

# 5. Generate HTML report (after tests)
npm run report
```

---

## How BDD + Data-Driven Works

### Feature File (Gherkin)
```gherkin
Scenario Outline: Create multiple employees
  Given the user navigates to the PIM module
  When the user clicks the Add Employee button
  And the user enters first name "<firstName>" and last name "<lastName>"
  ...

  Examples:
    | firstName | lastName | gender | maritalStatus |
    | Virat     | Kohli    | Male   | Married       |
    | Shubhman  | Gill     | Male   | Single        |
    | Smruti    | Mandhana | Female | Single        |
```

Each row in `Examples:` = **one separate test execution** — this is Cucumber's built-in data-driven mechanism.

### Step Definitions connect Gherkin → Code
```ts
When('the user enters first name {string} and last name {string}',
  async function (this: CustomWorld, firstName: string, lastName: string) {
    await this.addEmployeePage.enterFirstName(firstName);
    await this.addEmployeePage.enterLastName(lastName);
  }
);
```

### Page Objects handle all locators
```ts
// pages/AddEmployeePage.ts
async enterFirstName(firstName: string): Promise<void> {
  await this.page.locator('input[name="firstName"]').fill(firstName);
}
```

---

## Tags Reference

| Tag | What runs |
|-----|-----------|
| `@smoke` | Quick sanity tests |
| `@regression` | Full regression suite |
| `@data-driven` | Scenario Outline tests only |
| `@login` | Login feature only |
| `@pim` | PIM / employee tests only |
| `@negative` | Negative/invalid input tests |

---

## Key BDD Concepts

| Concept | File |
|---------|------|
| **Feature** | `features/*.feature` — written in plain English (Gherkin) |
| **Scenario Outline** | Data-driven: one run per `Examples` row |
| **Background** | Runs before every scenario in a feature (like `beforeEach`) |
| **Custom World** | `hooks/world.ts` — shares `page`, `browser`, POMs across steps |
| **Hooks** | `hooks/hooks.ts` — `Before` launches browser, `After` closes it + screenshots |
| **Tags** | `@tagName` — selectively run subsets of tests |
