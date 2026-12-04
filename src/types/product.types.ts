export interface ProductListResponse {
  items: Product[];
  total: number;
  page: number;
  pageSize: number;
}

export interface Product {
  id: string;
  slug: string;
  brand: string;
  title: string;
  price: number;
  storeName: string;
  storeCount: number;
  image: string;
  inStock: boolean;
  isNew: boolean;
  category: string;
}
