import { useShallow } from 'zustand/shallow';
import { useCartStore } from '@/store/slices/cart/use-cart-store';
import { cartActionsSelector, cartSelector } from '@/store/slices/cart/selectors';
import type { CartSlice } from '@/store/slices/cart/types';

export const useCart = (): {
  cart: CartSlice['cart'];
} => useCartStore(useShallow(cartSelector));

export const useCartActions = (): CartSlice['cartActions'] => useCartStore(cartActionsSelector);
