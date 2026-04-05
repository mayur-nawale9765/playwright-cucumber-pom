// step-definitions/createEmployeeSteps.ts
// ─────────────────────────────────────────────────────────────────────────────
// Step definitions for features/createEmployee.feature
// ─────────────────────────────────────────────────────────────────────────────
import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld }       from '../hooks/world';

// ── Given ─────────────────────────────────────────────────────────────────────

Given('the user navigates to the PIM module', async function (this: CustomWorld) {
  await this.addEmployeePage.openPIM();
});

// ── When ──────────────────────────────────────────────────────────────────────

When('the user clicks the Add Employee button', async function (this: CustomWorld) {
  await this.addEmployeePage.clickAddEmployee();
});

When(
  'the user enters first name {string} and last name {string}',
  async function (this: CustomWorld, firstName: string, lastName: string) {
    await this.addEmployeePage.enterFirstName(firstName);
    await this.addEmployeePage.enterLastName(lastName);
  }
);

When('the user clicks the Save button', async function (this: CustomWorld) {
  await this.addEmployeePage.clickSave();
});

When(
  'the user selects gender {string}',
  async function (this: CustomWorld, gender: string) {
    await this.personalDetailsPage.selectGender(gender);
  }
);

When(
  'the user selects marital status {string}',
  async function (this: CustomWorld, status: string) {
    await this.personalDetailsPage.selectMaritalStatus(status);
  }
);

When('the user saves the Personal Details', async function (this: CustomWorld) {
  await this.personalDetailsPage.clickSave();
});

// ── Then ──────────────────────────────────────────────────────────────────────

Then('the Personal Details page should be displayed', async function (this: CustomWorld) {
  await this.addEmployeePage.verifyPersonalDetailsVisible();
});

Then(
  'a success message {string} should be displayed',
  async function (this: CustomWorld, message: string) {
    await this.personalDetailsPage.verifySuccessMessage(message);
  }
);
