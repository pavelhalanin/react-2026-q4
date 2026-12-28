import { useMemo } from 'react';

import styles from '@/components/products/product-statistics/product-statistics.module.css';
import { useCart } from '@/store/slices/cart/hook';
import { calcCartCountItems } from '@/utils/cart/calc-cart-count-items';
import { calcCartSum } from '@/utils/cart/calc-cart-sum';

export const ProductStatistics = () => {
  const { cart } = useCart();
  const allItemCount = useMemo(() => calcCartCountItems(cart), [cart]);
  const sum = useMemo(() => calcCartSum(cart), [cart]);

  return (
    <div className={styles.wrapper}>
      <div>Count items: {allItemCount}</div>
      <div>Cost: ${Number(sum).toFixed(2)}</div>
    </div>
  );
};
