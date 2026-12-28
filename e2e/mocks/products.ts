import type { Page } from '@playwright/test';

import { FecthUrl, type Product } from '../../src/utils/api/products/types';

export const FIRST_TITLE = 'test-title';
export const SECOND_TITLE = 'test-title-2';
export const THIRD_TITLE = 'test-title-3';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    title: FIRST_TITLE,
    price: 10.99,
    description: 'test-description',
    category: 'test-category',
    image: '',
    rating: { rate: 4.5, count: 120 },
  },
  {
    id: 2,
    title: SECOND_TITLE,
    price: 25.5,
    description: 'test-description',
    category: 'test-category',
    image: '',
    rating: { rate: 3.9, count: 45 },
  },
  {
    id: 3,
    title: THIRD_TITLE,
    price: 5,
    description: 'test-description',
    category: 'test-category',
    image: '',
    rating: { rate: 2.1, count: 7 },
  },
];

export const mockProductsApi = async (page: Page): Promise<void> => {
  await page.route(FecthUrl.products, (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(MOCK_PRODUCTS),
    }),
  );
};
