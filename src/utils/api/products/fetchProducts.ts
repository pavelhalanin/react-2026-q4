import { apiFetch } from '../apiFetch';
import { FecthUrl, type FetchProductsResponse } from './types';

export const fetchProducts = () => {
  return apiFetch<FetchProductsResponse>(FecthUrl['products']);
};
