import { expect, test } from './context';
import { FIRST_TITLE, SECOND_TITLE, THIRD_TITLE } from './mocks/products';

test.describe('mini shop', () => {
  test.beforeEach(async ({ productsPage }) => {
    await productsPage.open();
    await productsPage.expectOpened();
    await productsPage.expectProductsLoaded(FIRST_TITLE, SECOND_TITLE, THIRD_TITLE);
    await productsPage.expectStatistics(0, '0.00');
  });

  test('adds a product to the cart', async ({ productsPage }) => {
    await productsPage.addButton(FIRST_TITLE).click();

    await productsPage.expectQuantity(FIRST_TITLE, 1);
    await expect(productsPage.removeButton(FIRST_TITLE)).toBeVisible();
    await expect(productsPage.addButton(FIRST_TITLE)).toBeHidden();
    await productsPage.expectStatistics(1, '10.99');
  });

  test('adds several different products to the cart', async ({ productsPage }) => {
    await productsPage.addButton(FIRST_TITLE).click();
    await productsPage.addButton(SECOND_TITLE).click();
    await productsPage.addButton(THIRD_TITLE).click();

    await productsPage.expectQuantity(FIRST_TITLE, 1);
    await productsPage.expectQuantity(SECOND_TITLE, 1);
    await productsPage.expectQuantity(THIRD_TITLE, 1);
    await productsPage.expectStatistics(3, '41.49');
  });

  test('changes the quantity of a cart item with +/- buttons', async ({ productsPage }) => {
    await productsPage.addButton(FIRST_TITLE).click();

    await productsPage.plusButton(FIRST_TITLE).click();
    await productsPage.plusButton(FIRST_TITLE).click();
    await productsPage.expectQuantity(FIRST_TITLE, 3);
    await productsPage.expectStatistics(3, '32.97');

    await productsPage.minusButton(FIRST_TITLE).click();
    await productsPage.expectQuantity(FIRST_TITLE, 2);
    await productsPage.expectStatistics(2, '21.98');
  });

  test('keeps the cart content when navigating between pages', async ({
    productsPage,
    aboutPage,
    cartPage,
  }) => {
    await productsPage.addButton(FIRST_TITLE).click();
    await productsPage.plusButton(FIRST_TITLE).click();
    await productsPage.expectQuantity(FIRST_TITLE, 2);

    await productsPage.header.navLink('About').click();
    await aboutPage.expectOpened();
    await aboutPage.expectLoaded();

    await aboutPage.header.navLink('Cart').click();
    await cartPage.expectOpened();
    await cartPage.expectLoaded();

    await cartPage.header.navLink('Products').click();
    await productsPage.expectOpened();
    await productsPage.expectProductsLoaded(FIRST_TITLE, SECOND_TITLE, THIRD_TITLE);
    await productsPage.expectQuantity(FIRST_TITLE, 2);
    await expect(productsPage.removeButton(FIRST_TITLE)).toBeVisible();
    await productsPage.expectStatistics(2, '21.98');
  });

  test('removes a product from the cart', async ({ productsPage }) => {
    await productsPage.addButton(FIRST_TITLE).click();
    await productsPage.plusButton(FIRST_TITLE).click();

    await productsPage.removeButton(FIRST_TITLE).click();

    await expect(productsPage.addButton(FIRST_TITLE)).toBeVisible();
    await expect(productsPage.quantity(FIRST_TITLE)).toBeHidden();
    await productsPage.expectStatistics(0, '0.00');
  });

  test('shows an empty cart table', async ({ productsPage, cartPage }) => {
    await productsPage.header.navLink('Cart').click();
    await cartPage.expectOpened();
    await cartPage.expectLoaded();
    await cartPage.expectItemCount(0);
  });

  test('lists items added on the products page', async ({ productsPage, cartPage }) => {
    await productsPage.addButton(FIRST_TITLE).click();
    await productsPage.plusButton(FIRST_TITLE).click();

    await productsPage.header.navLink('Cart').click();
    await cartPage.expectOpened();
    await cartPage.expectItem(FIRST_TITLE, 2, '21.98');
  });

  test('changes quantity from the cart page and syncs back to products', async ({
    productsPage,
    cartPage,
  }) => {
    await productsPage.addButton(FIRST_TITLE).click();

    await productsPage.header.navLink('Cart').click();
    await cartPage.expectOpened();

    await cartPage.plusButton(FIRST_TITLE).click();
    await cartPage.expectItem(FIRST_TITLE, 2, '21.98');

    await cartPage.header.navLink('Products').click();
    await productsPage.expectOpened();
    await productsPage.expectQuantity(FIRST_TITLE, 2);
  });

  test('removes an item from the cart page', async ({ productsPage, cartPage }) => {
    await productsPage.addButton(FIRST_TITLE).click();
    await productsPage.plusButton(FIRST_TITLE).click();

    await productsPage.header.navLink('Cart').click();
    await cartPage.expectOpened();

    await cartPage.removeButton(FIRST_TITLE).click();
    await cartPage.expectItemCount(0);

    await cartPage.header.navLink('Products').click();
    await productsPage.expectOpened();
    await expect(productsPage.addButton(FIRST_TITLE)).toBeVisible();
    await productsPage.expectStatistics(0, '0.00');
  });

  test('switches between light and dark themes', async ({ productsPage }) => {
    await productsPage.header.expectTheme('light');

    await productsPage.header.setTheme('dark');
    await productsPage.header.expectTheme('dark');
    expect(await productsPage.header.currentTheme()).toBe('dark');

    await productsPage.open();
    await productsPage.expectOpened();
    await productsPage.header.expectTheme('dark');

    await productsPage.header.setTheme('light');
    await productsPage.header.expectTheme('light');
    expect(await productsPage.header.currentTheme()).toBe('light');
  });
});
