import styles from '@/components/products/product-element/product-rating/product-rating.module.css';
import { StarSvg } from '@/icons/star-svg';

interface ProductRatingProps {
  rating: number;
}

export const ProductRating = (props: ProductRatingProps) => {
  return (
    <div className={styles.wrapper}>
      <StarSvg />
      {Number(props.rating).toFixed(2)}
    </div>
  );
};
