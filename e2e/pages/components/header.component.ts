import { expect, type Locator, type Page } from '@playwright/test';

import type { Theme } from '../../../src/context/theme/types';

export class Header {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  navLink(title: string): Locator {
    return this.page.getByRole('link', { name: title, exact: true });
  }

  themeButton(theme: Theme): Locator {
    const name = theme === 'light' ? 'Light' : 'Dark';
    return this.page.getByRole('button', { name, exact: true });
  }

  async setTheme(theme: Theme): Promise<void> {
    await this.themeButton(theme).click();
  }

  currentTheme(): Promise<string | null> {
    return this.page.locator('body').evaluate((el) => el.dataset.theme ?? null);
  }

  async expectTheme(theme: Theme): Promise<void> {
    const inactive: Theme = theme === 'light' ? 'dark' : 'light';
    await expect(this.page.locator('body')).toHaveAttribute('data-theme', theme);
    await expect(this.themeButton(theme)).toBeDisabled();
    await expect(this.themeButton(inactive)).toBeEnabled();
  }
}
