import { apiFetch } from '@/utils/api/api-fetch';
import { FecthUrl, type FetchProductsResponse } from '@/utils/api/products/types';

export const fetchProducts = () => {
  return apiFetch<FetchProductsResponse>(FecthUrl['products']);
};
