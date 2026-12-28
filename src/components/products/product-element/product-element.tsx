import { ProductCounter } from '@/components/products/product-element/product-counter/product-counter';
import styles from '@/components/products/product-element/product-element.module.css';
import { ProductPrice } from '@/components/products/product-element/product-price/product-price';
import { ProductRating } from '@/components/products/product-element/product-rating/product-rating';
import type { ProductWithCartInfo } from '@/utils/api/products/types';

interface ProductElementProps {
  data: ProductWithCartInfo;
}

export const ProductElement = (props: ProductElementProps) => {
  const product = props.data.product;

  return (
    <div className={styles.card} data-testid="product-card">
      <div className={styles.image_block}>
        <img src={product.image} alt="" />
      </div>
      <div className={styles.content}>
        <ProductCounter data={props.data} />
        <div className={styles.rating_and_const_block}>
          <ProductRating rating={product.rating.rate} />
          <ProductPrice cost={product.price} />
        </div>
        <div>{product.title}</div>
      </div>
    </div>
  );
};
