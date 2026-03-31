import { CollectionCard, Product } from '../types';
import { catalogSeeds } from './catalogSeed';

const discountBands = [8, 10, 12, 15, 18, 20, 22];
const badges = ['Best Seller', 'New Arrival', 'Editors Pick', 'Limited Stock', 'Top Rated'];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function rotateImages(images: string[], startIndex: number): string[] {
  return [0, 1, 2].map((offset) => images[(startIndex + offset) % images.length]);
}

let nextProductId = 1;

export const products: Product[] = catalogSeeds.flatMap((seed, categoryIndex) =>
  seed.products.flatMap((productSeed, productIndex) =>
    seed.brands.map((brand, brandIndex) => {
      const seededIndex = categoryIndex * 100 + productIndex * 10 + brandIndex;
      const priceVariance = ((seededIndex * 13) % 52) - 6;
      const price = Math.max(18, Math.round(productSeed.basePrice + priceVariance));
      const discount = discountBands[(brandIndex + productIndex + categoryIndex) % discountBands.length];
      const rating = Number(
        (
          4.1 +
          (((brandIndex * 7 + productIndex * 3 + categoryIndex * 5) % 9) * 0.1)
        ).toFixed(1)
      );
      const stock = 6 + ((brandIndex * 11 + productIndex * 9 + categoryIndex * 7) % 58);
      const popularity = 72 + ((brandIndex * 9 + productIndex * 11 + categoryIndex * 13) % 27);
      const reviewCount = 46 + ((brandIndex * 41 + productIndex * 37 + categoryIndex * 31) % 640);
      const title = seed.category === 'Books' ? productSeed.name : `${brand} ${productSeed.name}`;

      return {
        id: nextProductId++,
        slug: slugify(`${title}-${seed.category}`),
        title,
        description: productSeed.description.replace('{brand}', brand),
        price,
        discount,
        rating,
        stock,
        category: seed.category,
        brand,
        images: rotateImages(seed.gallery, brandIndex + productIndex),
        popularity,
        reviewCount,
        highlights: productSeed.highlights,
        isFeatured: brandIndex < 2 && productIndex < 2,
        badge: badges[(seededIndex + brandIndex) % badges.length]
      };
    })
  )
);

export const categories: CollectionCard[] = catalogSeeds.map((seed) => ({
  title: seed.category,
  description: seed.description,
  image: seed.image,
  spotlight: seed.spotlight
}));

export const featuredProducts = products.filter((product) => product.isFeatured).slice(0, 12);
export const trendingProducts = [...products]
  .sort((productA, productB) => productB.popularity - productA.popularity)
  .slice(0, 12);
export const spotlightBrands = [...new Set(products.map((product) => product.brand))].slice(0, 18);
