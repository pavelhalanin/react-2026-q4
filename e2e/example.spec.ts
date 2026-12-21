import { test, expect } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.
test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('link', { name: 'Characters' })).toBeVisible();
});

type Character = {
  id: string;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: { name: string; dimension: string | null };
  location: { name: string };
  image: string;
};

const SYNTHETIC_CHARACTERS: Character[] = Array.from({ length: 4 }, (_, i) => {
  const n = i + 1;
  return {
    id: String(n),
    name: `Character${n}`,
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: n % 2 === 0 ? 'Male' : 'Female',
    origin: {
      name: `Origin ${n}`,
      dimension: n % 2 === 0 ? null : `Dimension ${n}`,
    },
    location: { name: `Location ${n}` },
    image: `https://example.test/avatar/${n}.jpeg`,
  };
});

const makeCharactersResponse = (page: number, search: string) => {
  const pages = 3;
  const normalizedSearch = search.trim().toLowerCase();

  let results: Character[] = [];
  if (normalizedSearch) {
    results = SYNTHETIC_CHARACTERS.filter((c) => c.name.toLowerCase().includes(normalizedSearch));
  } else if (page === 2) {
    results = SYNTHETIC_CHARACTERS.slice(2, 4);
  } else {
    results = SYNTHETIC_CHARACTERS.slice(0, 2);
  }

  return {
    data: {
      characters: {
        info: {
          count: results.length,
          pages,
          next: page < pages ? page + 1 : null,
          prev: page > 1 ? page - 1 : null,
        },
        results,
      },
    },
  };
};

const makeCharacterResponse = (id: number) => {
  const base = SYNTHETIC_CHARACTERS.find((c) => c.id === String(id)) ?? SYNTHETIC_CHARACTERS[0];
  return {
    data: {
      character: {
        id: String(id),
        name: base.name,
        status: base.status,
        species: base.species,
        type: base.type,
        gender: base.gender,
        origin: { id: '1' },
        location: {
          id: '3',
          name: base.location.name,
          type: 'Synthetic location',
          dimension: 'unknown',
        },
        image: base.image,
        episode: [
          {
            id: '1',
            name: 'Synthetic Episode',
            episode: 'S01E01',
          },
        ],
      },
    },
  };
};

test.beforeEach(async ({ page }) => {
  await page.route('https://rickandmortyapi.graphcdn.app/', async (route) => {
    const body = route.request().postDataJSON() as { query?: string };
    const query = body.query ?? '';

    const characterMatch = query.match(/character\(id:\s*(\d+)\)/u);
    if (characterMatch) {
      const id = Number(characterMatch[1]);
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(makeCharacterResponse(id)),
      });
      return;
    }

    const pageMatch = query.match(/characters\(page:\s*(\d+)/u);
    if (pageMatch) {
      const requestedPage = Number(pageMatch[1]);
      const searchMatch = query.match(/filter:\s*\{name:\s*"((?:\\"|[^"])*)"\}/u);
      const search = (searchMatch?.[1] ?? '').replaceAll(`\\"`, '"');

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(makeCharactersResponse(requestedPage, search)),
      });
      return;
    }

    await route.fulfill({
      status: 400,
      contentType: 'application/json',
      body: JSON.stringify({ errors: [{ message: 'Unhandled GraphQL operation in e2e mock' }] }),
    });
  });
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

    await searchInput.fill('Character2');
    await page.getByRole('button', { name: 'Search' }).click();

    await expect(page).toHaveURL(/search=Character2/u);
    await expect(page.getByText(/Current page: 1 of \d+/u)).toBeVisible();
    await expect(page.getByRole('link', { name: /Character2/iu }).first()).toBeVisible();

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
