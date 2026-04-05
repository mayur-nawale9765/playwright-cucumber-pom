// hooks/hooks.ts
// ─────────────────────────────────────────────────────────────────────────────
// Cucumber Before / After hooks
// Before  → launch browser, create page, instantiate all Page Objects
// After   → take screenshot on failure, close browser



// ─────────────────────────────────────────────────────────────────────────────
import { Before, After, Status } from '@cucumber/cucumber';
import { chromium }              from 'playwright';
import { CustomWorld }           from './world';
import { LoginPage }             from '../pages/LoginPage';
import { AddEmployeePage }       from '../pages/AddEmployeePage';
import { PersonalDetailsPage }   from '../pages/PersonalDetailsPage';

Before({ timeout: 30 * 1000 },async function (this: CustomWorld) {
  // Launch browser (set headless: false to watch tests run)
  this.browser = await chromium.launch({ headless: true });

  this.context = await this.browser.newContext({
    baseURL: process.env.BASE_URL ?? 'https://opensource-demo.orangehrmlive.com',
    viewport: { width: 1280, height: 720 },
  });

  this.page = await this.context.newPage();

  // Wire up Page Objects
  this.loginPage           = new LoginPage(this.page);
  this.addEmployeePage     = new AddEmployeePage(this.page);
  this.personalDetailsPage = new PersonalDetailsPage(this.page);
});

After({ timeout: 15 * 1000 },async function (this: CustomWorld, scenario) {
  // Capture screenshot on failure and attach to Cucumber report
  if (scenario.result?.status === Status.FAILED) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    await this.attach(screenshot, 'image/png');
  }

  await this.browser.close();
});
