// pages/PersonalDetailsPage.ts
import { Page, expect } from '@playwright/test';

export class PersonalDetailsPage {
  constructor(private readonly page: Page) {}

  // ── Private helper: OrangeHRM custom Vue dropdowns ───────────────────────────
  private async selectDropdown(labelText: string, optionText: string): Promise<void> {
    const wrapper = this.page
      .locator('.oxd-input-group')
      .filter({ hasText: labelText })
      .locator('.oxd-select-wrapper');

    await wrapper.click();

    await this.page
      .locator('.oxd-select-dropdown')
      .locator('.oxd-select-option', { hasText: optionText })
      .click();
  }

  // ── Actions ──────────────────────────────────────────────────────────────────
  async selectGender(gender: string): Promise<void> {
    await this.selectDropdown('Gender', gender);
  }

  async selectMaritalStatus(status: string): Promise<void> {
    await this.selectDropdown('Marital Status', status);
  }

  async clickSave(): Promise<void> {
    // Personal Details save is the 2nd Save button on the page
    await this.page.getByRole('button', { name: 'Save' }).nth(1).click();
  }

  // ── Assertions ────────────────────────────────────────────────────────────────
  async verifySuccessMessage(message: string): Promise<void> {
    await expect(
      this.page.locator('.oxd-toast--success')
    ).toContainText(message, { timeout: 10_000 });
  }
}
