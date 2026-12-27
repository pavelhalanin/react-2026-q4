import { test, expect } from '@playwright/test';

test('app loads and redirects to products page', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveURL(/#\/products$/u);
});
