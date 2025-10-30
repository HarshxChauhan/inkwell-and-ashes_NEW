
export enum ProductCategory {
  Journals = 'Journals',
  Pens = 'Pens',
  Ink = 'Ink',
  Accessories = 'Accessories',
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: ProductCategory;
  description: string;
  specs: string[];
  imageUrl: string;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
