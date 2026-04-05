// step-definitions/loginSteps.ts
// ─────────────────────────────────────────────────────────────────────────────
// Step definitions for features/login.feature
// ─────────────────────────────────────────────────────────────────────────────
import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld }       from '../hooks/world';

// ── Given ─────────────────────────────────────────────────────────────────────

Given('the user is on the OrangeHRM login page',{ timeout: 60 * 1000 }, async function (this: CustomWorld) {
  await this.loginPage.goto();
});

// ── When ──────────────────────────────────────────────────────────────────────

When('the user enters username {string} and password {string}',
  async function (this: CustomWorld, username: string, password: string) {
    await this.loginPage.enterUsername(username);
    await this.loginPage.enterPassword(password);
  }
);

When('the user clicks the Login button', async function (this: CustomWorld) {
  await this.loginPage.clickLogin();
});

// ── Then ──────────────────────────────────────────────────────────────────────

Then('the Dashboard page should be displayed', async function (this: CustomWorld) {
  await this.loginPage.verifyDashboardVisible();
});

Then(
  'the header should contain text {string}',
  async function (this: CustomWorld, text: string) {
    await this.loginPage.verifyDashboardHeaderText();
  }
);

Then(
  'an error message {string} should be displayed',
  async function (this: CustomWorld, message: string) {
    await this.loginPage.verifyErrorMessage(message);
  }
);
