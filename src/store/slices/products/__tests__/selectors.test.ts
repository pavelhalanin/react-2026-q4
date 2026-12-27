import { describe, expect, it } from 'vitest';
import { productsActionsSelector, prouctsAllSelectors } from '@/store/slices/products/selectors';
import { makeProductState } from '@/store/slices/products/__mocks__/makeProductState.mock';
import { mockProduct } from '@/store/slices/products/__mocks__/mockProduct.mock';

describe('products selectors', () => {
  it('prouctsAllSelectors returns products fields', () => {
    const state = makeProductState({ isLoading: true, error: 'err', data: [mockProduct(1)] });
    expect(prouctsAllSelectors(state)).toEqual({
      isLoading: true,
      error: 'err',
      data: [mockProduct(1)],
    });
  });

  it('productsActionsSelector returns actions object', () => {
    const state = makeProductState();
    expect(productsActionsSelector(state)).toBe(state.productsActions);
  });
});
