import { DangerAlert } from '@/components/alert/danger-alert/danger-alert';
import { InfoAlert } from '@/components/alert/info-alert/info-alert';
import { ProductElements } from '@/components/products/product-elements/product-elements';
import { useProductsAll } from '@/store/slices/products/hook';

export const Products = () => {
  const { data, error, isLoading } = useProductsAll();

  if (error) {
    return <DangerAlert>{error}</DangerAlert>;
  }

  if (isLoading) {
    return <InfoAlert>Loading</InfoAlert>;
  }

  if (data.length === 0) {
    return <InfoAlert>Epmty products array</InfoAlert>;
  }

  return <ProductElements />;
};
