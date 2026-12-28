import { expect, type Page } from '@playwright/test';

import { Header } from './components/header.component';

export abstract class BasePage {
  readonly page: Page;
  readonly header: Header;

  protected abstract readonly route: string;

  abstract readonly urlPattern: RegExp;

  constructor(page: Page) {
    this.page = page;
    this.header = new Header(page);
  }

  async open(): Promise<void> {
    await this.page.goto(this.route);
  }

  async expectOpened(): Promise<void> {
    await expect(this.page).toHaveURL(this.urlPattern);
  }
}
