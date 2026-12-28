import { expect, type Locator } from '@playwright/test';

import { BasePage } from './base.page';

export class ProductsPage extends BasePage {
  protected readonly route = '';
  readonly urlPattern = /#\/products$/u;

  card(title: string): Locator {
    return this.page
      .getByTestId('product-card')
      .filter({ has: this.page.getByText(title, { exact: true }) });
  }

  async expectProductsLoaded(...titles: string[]): Promise<void> {
    for (const title of titles) {
      await expect(this.card(title)).toBeVisible();
    }
  }

  addButton(title: string): Locator {
    return this.card(title).getByRole('button', { name: 'Add', exact: true });
  }

  removeButton(title: string): Locator {
    return this.card(title).getByRole('button', { name: 'Remove', exact: true });
  }

  plusButton(title: string): Locator {
    return this.card(title).getByRole('button', { name: '+', exact: true });
  }

  minusButton(title: string): Locator {
    return this.card(title).getByRole('button', { name: '-', exact: true });
  }

  quantity(title: string): Locator {
    return this.card(title).locator('span');
  }

  async expectQuantity(title: string, count: number): Promise<void> {
    await expect(this.quantity(title)).toHaveText(String(count));
  }

  statistics(): Locator {
    return this.page.locator('footer');
  }

  async expectStatistics(itemCount: number, cost: string): Promise<void> {
    const statistics = this.statistics();
    await expect(statistics).toContainText(new RegExp(`Count items: ${itemCount}(?!\\d)`, 'u'));
    await expect(statistics).toContainText(`Cost: $${cost}`);
  }
}
