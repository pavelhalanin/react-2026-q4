import { describe, expect, it } from 'vitest';

import { mockProductState } from '@/store/slices/products/__mocks__/mock-product-state.mock';
import { mockProduct } from '@/store/slices/products/__mocks__/mock-product.mock';
import { productsActionsSelector, prouctsAllSelectors } from '@/store/slices/products/selectors';

describe('products selectors', () => {
  it('prouctsAllSelectors returns products fields', () => {
    const state = mockProductState({ isLoading: true, error: 'err', data: [mockProduct(1)] });
    expect(prouctsAllSelectors(state)).toEqual({
      isLoading: true,
      error: 'err',
      data: [mockProduct(1)],
    });
  });

  it('productsActionsSelector returns actions object', () => {
    const state = mockProductState();
    expect(productsActionsSelector(state)).toBe(state.productsActions);
  });
});
