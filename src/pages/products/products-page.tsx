import { useEffect } from 'react';

import { Products } from '@/components/products/products';
import { useProductsActions } from '@/store/slices/products/hook';

export const ProductsPage = () => {
  const { fetchProducts } = useProductsActions();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return <Products />;
};
