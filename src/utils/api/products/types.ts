export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface ProductWithCartInfo {
  product: Product;
  count: number;
}

export const FecthUrl = {
  products: 'https://fakestoreapi.com/products',
} as const;

export type FetchProductsResponse = Product[];
