// pages/AddEmployeePage.ts
import { Page, expect } from '@playwright/test';

export class AddEmployeePage {
  constructor(private readonly page: Page) {}

  // ── Locators ────────────────────────────────────────────────────────────────
  private get pimMenuLink()       { return this.page.getByRole('link', { name: 'PIM' }); }
  private get addButton()         { return this.page.getByRole('button', { name: ' Add' }); }
  private get firstNameInput()    { return this.page.locator('input[name="firstName"]'); }
  private get lastNameInput()     { return this.page.locator('input[name="lastName"]'); }
  private get saveButton()        { return this.page.getByRole('button', { name: 'Save' }).first(); }

  // ── Actions ──────────────────────────────────────────────────────────────────
  async openPIM(): Promise<void> {
    await this.pimMenuLink.click();
  }

  async clickAddEmployee(): Promise<void> {
    await this.addButton.click();
  }

  async enterFirstName(firstName: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
  }

  async enterLastName(lastName: string): Promise<void> {
    await this.lastNameInput.fill(lastName);
  }

  async clickSave(): Promise<void> {
    await this.saveButton.click();
  }

  // ── Assertions ────────────────────────────────────────────────────────────────
  async verifyPersonalDetailsVisible(): Promise<void> {
    await expect(
      this.page.getByRole('heading', { name: 'Personal Details' })
    ).toBeVisible({ timeout: 20_000 });
  }
}
