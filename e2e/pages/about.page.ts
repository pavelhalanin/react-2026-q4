import { expect } from '@playwright/test';

import { BasePage } from './base.page';

export class AboutPage extends BasePage {
  protected readonly route = '#/about';
  readonly urlPattern = /#\/about$/u;

  async expectLoaded(): Promise<void> {
    await expect(this.page.getByText('About page', { exact: true })).toBeVisible();
  }
}
