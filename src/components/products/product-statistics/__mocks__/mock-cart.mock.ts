import { useCart } from '@/store/slices/cart/hook';
import type { Cart } from '@/store/slices/cart/types';

const mockedUseCart = vi.mocked(useCart);

export const mockCart = (cart: Cart[]) => {
  mockedUseCart.mockReturnValue({ cart } as ReturnType<typeof useCart>);
};
