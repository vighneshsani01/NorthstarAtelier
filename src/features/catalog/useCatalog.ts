import { useEffect, useMemo, useState } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import { Product } from '../../types';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'popularity';

interface UseCatalogOptions {
  products: Product[];
  initialCategory?: string;
  pageSize?: number;
}

interface PriceRange {
  min: number;
  max: number;
}

export function useCatalog({
  products,
  initialCategory = 'All',
  pageSize = 12
}: UseCatalogOptions) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [currentPage, setCurrentPage] = useState(1);

  const priceBounds = useMemo<PriceRange>(() => {
    const prices = products.map((product) => product.price);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices)
    };
  }, [products]);

  const [priceRange, setPriceRange] = useState<PriceRange>(priceBounds);

  const debouncedSearch = useDebounce(searchQuery, 320);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setPriceRange(priceBounds);
  }, [priceBounds]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, minRating, priceRange, selectedBrands, selectedCategory, sortOption]);

  const categoryOptions = useMemo(
    () => ['All', ...new Set(products.map((product) => product.category))],
    [products]
  );

  const brandOptions = useMemo(() => {
    const categoryProducts =
      selectedCategory === 'All'
        ? products
        : products.filter((product) => product.category === selectedCategory);

    return [...new Set(categoryProducts.map((product) => product.brand))];
  }, [products, selectedCategory]);

  useEffect(() => {
    setSelectedBrands((currentBrands) =>
      currentBrands.filter((brand) => brandOptions.includes(brand))
    );
  }, [brandOptions]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => selectedCategory === 'All' || product.category === selectedCategory)
      .filter((product) => product.price >= priceRange.min && product.price <= priceRange.max)
      .filter((product) => product.rating >= minRating)
      .filter((product) => selectedBrands.length === 0 || selectedBrands.includes(product.brand))
      .filter((product) => {
        const query = debouncedSearch.trim().toLowerCase();

        if (!query) {
          return true;
        }

        return (
          product.title.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.brand.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query)
        );
      })
      .sort((productA, productB) => {
        if (sortOption === 'price-asc') return productA.price - productB.price;
        if (sortOption === 'price-desc') return productB.price - productA.price;
        if (sortOption === 'rating') return productB.rating - productA.rating;
        if (sortOption === 'popularity') return productB.popularity - productA.popularity;
        return Number(productB.isFeatured) - Number(productA.isFeatured) || productB.popularity - productA.popularity;
      });
  }, [debouncedSearch, minRating, priceRange, products, selectedBrands, selectedCategory, sortOption]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredProducts.slice(startIndex, startIndex + pageSize);
  }, [currentPage, filteredProducts, pageSize]);

  function toggleBrand(brand: string): void {
    setSelectedBrands((currentBrands) =>
      currentBrands.includes(brand)
        ? currentBrands.filter((currentBrand) => currentBrand !== brand)
        : [...currentBrands, brand]
    );
  }

  function clearAllFilters(): void {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedBrands([]);
    setMinRating(0);
    setSortOption('featured');
    setPriceRange(priceBounds);
    setCurrentPage(1);
  }

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedBrands.length > 0 ||
    minRating > 0 ||
    priceRange.min !== priceBounds.min ||
    priceRange.max !== priceBounds.max ||
    searchQuery.trim().length > 0 ||
    sortOption !== 'featured';

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedBrands,
    toggleBrand,
    minRating,
    setMinRating,
    sortOption,
    setSortOption,
    priceRange,
    setPriceRange,
    priceBounds,
    currentPage,
    setCurrentPage,
    totalPages,
    totalResults: filteredProducts.length,
    filteredProducts,
    paginatedProducts,
    categoryOptions,
    brandOptions,
    clearAllFilters,
    hasActiveFilters
  };
}
