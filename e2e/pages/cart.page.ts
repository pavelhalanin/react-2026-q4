import { expect, type Locator } from '@playwright/test';

import { BasePage } from './base.page';

export class CartPage extends BasePage {
  protected readonly route = '#/cart';
  readonly urlPattern = /#\/cart$/u;

  table(): Locator {
    return this.page.getByRole('table');
  }

  itemRows(): Locator {
    return this.table().locator('tbody tr');
  }

  itemRow(title: string): Locator {
    return this.itemRows().filter({ hasText: title });
  }

  countCell(title: string): Locator {
    return this.itemRow(title).locator('td').nth(4);
  }

  sumCell(title: string): Locator {
    return this.itemRow(title).locator('td').nth(6);
  }

  plusButton(title: string): Locator {
    return this.itemRow(title).getByRole('button', { name: '+', exact: true });
  }

  minusButton(title: string): Locator {
    return this.itemRow(title).getByRole('button', { name: '-', exact: true });
  }

  removeButton(title: string): Locator {
    return this.itemRow(title).getByRole('button', { name: 'Remove', exact: true });
  }

  async expectLoaded(): Promise<void> {
    await expect(this.table()).toBeVisible();
  }

  async expectItemCount(count: number): Promise<void> {
    await expect(this.itemRows()).toHaveCount(count);
  }

  async expectItem(title: string, count: number, sum: string): Promise<void> {
    await expect(this.itemRow(title)).toBeVisible();
    await expect(this.countCell(title)).toHaveText(String(count));
    await expect(this.sumCell(title)).toHaveText(sum);
  }
}
