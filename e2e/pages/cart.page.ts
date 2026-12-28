import { expect } from '@playwright/test';

import { BasePage } from './base.page';

export class CartPage extends BasePage {
  protected readonly route = '#/cart';
  readonly urlPattern = /#\/cart$/u;

  async expectLoaded(): Promise<void> {
    await expect(this.page.getByText('cart page', { exact: true })).toBeVisible();
  }
}
