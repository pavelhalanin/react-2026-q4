import { useCartActions } from '@/store/slices/cart/hook';
import type { ProductWithCartInfo } from '@/utils/api/products/types';
import styles from '@/components/products/product-element/product-counter/product-counter.module.css';

interface ProductCounterProps {
  data: ProductWithCartInfo;
}

export const ProductCounter = (props: ProductCounterProps) => {
  const { minusCount, plusCount, removeItem } = useCartActions();
  const product = props.data.product;
  const count = props.data.count;

  if (count === 0) {
    return (
      <div className={styles.wrapper_big_button}>
        <button className="btn btn-sm btn-success" onClick={() => plusCount(product)}>
          Add
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className={styles.wrapper_big_button}>
        <button className="btn btn-sm btn-danger" onClick={() => removeItem(product.id)}>
          Remove
        </button>
      </div>
      <div className={styles.wrapper}>
        <button onClick={() => minusCount(product)}>-</button>
        <span>{count}</span>
        <button onClick={() => plusCount(product)}>+</button>
      </div>
    </div>
  );
};
