import { test as base } from '@playwright/test';

import { mockProductsApi } from './mocks/products';
import { AboutPage } from './pages/about.page';
import { CartPage } from './pages/cart.page';
import { ProductsPage } from './pages/products.page';

export interface Pages {
  productsPage: ProductsPage;
  aboutPage: AboutPage;
  cartPage: CartPage;
}

export const test = base.extend<Pages>({
  productsPage: async ({ page }, attach) => {
    await mockProductsApi(page);
    await attach(new ProductsPage(page));
  },
  aboutPage: async ({ page }, attach) => {
    await mockProductsApi(page);
    await attach(new AboutPage(page));
  },
  cartPage: async ({ page }, attach) => {
    await mockProductsApi(page);
    await attach(new CartPage(page));
  },
});

export { expect } from '@playwright/test';
