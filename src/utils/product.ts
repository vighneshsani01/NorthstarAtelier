import { Product, ProductReview } from '../types';

export function getOriginalPrice(price: number, discount: number): number {
  return Math.round(price / (1 - discount / 100));
}

export function getSavingsAmount(price: number, discount: number): number {
  return getOriginalPrice(price, discount) - price;
}

export function buildProductReviews(product: Product): ProductReview[] {
  const reviewTitles = [
    'Exactly what I hoped for',
    'Design and quality both feel premium',
    'A standout buy in this category'
  ];

  return reviewTitles.map((headline, index) => ({
    id: `${product.id}-${index + 1}`,
    author: ['Maya T.', 'Jordan K.', 'Ariel S.'][index],
    rating: Number(Math.max(4.2, product.rating - index * 0.1).toFixed(1)),
    headline,
    comment: `${product.brand} delivered on quality here. The ${product.title.toLowerCase()} feels thoughtfully made, and it has become part of my regular routine fast.`
  }));
}

export function getStockLabel(stock: number): string {
  if (stock <= 8) return 'Low stock';
  if (stock <= 20) return 'Selling steadily';
  return 'Ready to ship';
}
