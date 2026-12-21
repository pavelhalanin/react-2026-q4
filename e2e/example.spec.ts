import { test, expect } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.
test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('link', { name: 'Characters' })).toBeVisible();
});

test.describe('Pagination', () => {
  test('paginates the character list', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByText(/Current page: 1 of \d+/u)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Prev' })).toBeDisabled();

    await page.getByRole('button', { name: 'Next' }).click();

    await expect(page).toHaveURL(/#\/characters\/2/u);
    await expect(page.getByText(/Current page: 2 of \d+/u)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Prev' })).toBeEnabled();

    await page.getByRole('link', { name: '1', exact: true }).click();

    await expect(page).toHaveURL(/#\/characters\/1(\?|$)/u);
    await expect(page.getByText(/Current page: 1 of \d+/u)).toBeVisible();
  });
});

test.describe('Character details', () => {
  test('opens and closes a character details view', async ({ page }) => {
    await page.goto('/#/characters/1');

    await expect(page.getByText(/Current page: 1 of \d+/u)).toBeVisible();

    const firstCard = page.locator('a[href*="/characters/1/"]').first();
    await expect(firstCard).toBeVisible();
    await firstCard.click();

    await expect(page).toHaveURL(/#\/characters\/1\/\d+/u);
    const closeButton = page.getByRole('button', { name: 'x', exact: true });
    await expect(closeButton).toBeVisible();
    await expect(page.getByRole('row', { name: /Name/iu })).toBeVisible();
    await expect(page.getByRole('row', { name: /Status/iu })).toBeVisible();

    await closeButton.click();

    await expect(page).toHaveURL(/#\/characters\/1(\?search=)?$/u);
    await expect(closeButton).not.toBeVisible();
  });
});

test.describe('Search', () => {
  test('searches characters and shows empty result for unknown query', async ({ page }) => {
    await page.goto('/#/characters/1');

    const searchInput = page.locator('input[name="search"]');
    await expect(searchInput).toBeVisible();

    await searchInput.fill('Rick');
    await page.getByRole('button', { name: 'Search' }).click();

    await expect(page).toHaveURL(/search=Rick/u);
    await expect(page.getByText(/Current page: 1 of \d+/u)).toBeVisible();
    await expect(page.getByRole('link', { name: /Rick/iu }).first()).toBeVisible();

    await searchInput.fill('no-such-character');
    await page.getByRole('button', { name: 'Search' }).click();

    await expect(page).toHaveURL(/search=no-such-character/u);
    await expect(page.getByText('Nothing found for the entered query')).toBeVisible();
  });
});

test.describe('404 page', () => {
  test('shows 404 page for unknown routes', async ({ page }) => {
    await page.goto('/#/some-unknown-route');

    await expect(page.getByText('Error 404 page')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Something went wrong...' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Go to the character page' })).toBeVisible();

    await page.getByRole('link', { name: 'Go to the character page' }).click();
    await expect(page).toHaveURL(/#\/characters\/1/u);
  });
});
