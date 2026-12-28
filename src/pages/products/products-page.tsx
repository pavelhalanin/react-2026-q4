import { Products } from '@/components/products/products';
import { useProductsActions } from '@/store/slices/products/hook';
import { useEffect } from 'react';

export const ProductsPage = () => {
  const { fetchProducts } = useProductsActions();

  useEffect(() => {
    fetchProducts();
  }, []);

  return <Products />;
};
