export type ProductCategory =
  | 'Electronics'
  | 'Fashion Men'
  | 'Fashion Women'
  | 'Footwear'
  | 'Home & Kitchen'
  | 'Beauty'
  | 'Sports'
  | 'Books';

export interface Product {
  id: number;
  slug: string;
  title: string;
  description: string;
  price: number;
  discount: number;
  rating: number;
  stock: number;
  category: ProductCategory;
  brand: string;
  images: string[];
  popularity: number;
  reviewCount: number;
  highlights: string[];
  isFeatured: boolean;
  badge: string;
}

export interface CollectionCard {
  title: ProductCategory;
  description: string;
  image: string;
  spotlight: string;
}

export interface CartItemType {
  id: number;
  title: string;
  image: string;
  price: number;
  quantity: number;
  category: ProductCategory;
  brand: string;
  discount: number;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  headline: string;
  comment: string;
}
