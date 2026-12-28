import { useShallow } from 'zustand/shallow';

import { cartActionsSelector, cartSelector } from '@/store/slices/cart/selectors';
import type { CartSlice } from '@/store/slices/cart/types';
import { useCartStore } from '@/store/slices/cart/use-cart-store';

export const useCart = (): {
  cart: CartSlice['cart'];
} => useCartStore(useShallow(cartSelector));

export const useCartActions = (): CartSlice['cartActions'] => useCartStore(cartActionsSelector);
