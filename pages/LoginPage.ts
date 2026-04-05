// pages/LoginPage.ts
import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  // ── Locators ────────────────────────────────────────────────────────────────
  private get usernameInput() { return this.page.getByPlaceholder('Username'); }
  private get passwordInput() { return this.page.getByPlaceholder('Password'); }
  private get loginButton()   { return this.page.getByRole('button', { name: 'Login' }); }

  // ── Actions ──────────────────────────────────────────────────────────────────
  async goto(): Promise<void> {
    await this.page.goto('/web/index.php/auth/login',{ timeout: 30000 });
  }

  async enterUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  // ── Assertions ────────────────────────────────────────────────────────────────
  async verifyDashboardVisible(): Promise<void> {
    await expect(
      this.page.getByRole('heading', { name: 'Dashboard' })
    ).toBeVisible({ timeout: 20_000 });
  }

  async verifyDashboardHeaderText(): Promise<void> {
    await expect(
      this.page.locator('.oxd-topbar-header-breadcrumb h6')
    ).toContainText('Dashboard');
  }

  async verifyErrorMessage(message: string): Promise<void> {
    await expect(
      this.page.locator('.oxd-alert-content-text')
    ).toContainText(message, { timeout: 10_000 });
  }
}
