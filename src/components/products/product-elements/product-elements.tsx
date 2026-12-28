import { ProductElement } from '@/components/products/product-element/product-element';
import styles from '@/components/products/product-elements/product-elements.module.css';
import { useCartStore } from '@/store/slices/cart/use-cart-store';
import { useProductsAll } from '@/store/slices/products/hook';
import { getProductsWithCartInfo } from '@/utils/api/products/get-products-with-cart-info';

export const ProductElements = () => {
  const { data } = useProductsAll();
  const { cart } = useCartStore();

  const productsWithCardInfo = getProductsWithCartInfo(data, cart);

  return (
    <div className={styles.cards}>
      {productsWithCardInfo.map((e) => {
        return <ProductElement key={e.product.id} data={e} />;
      })}
    </div>
  );
};
