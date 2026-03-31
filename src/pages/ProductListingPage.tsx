import { AnimatePresence, motion } from 'framer-motion';
import { Filter, LayoutGrid, SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FilterSidebar from '../components/filters/FilterSidebar';
import ProductCard from '../components/product/ProductCard';
import ProductCardSkeleton from '../components/product/ProductCardSkeleton';
import QuickViewModal from '../components/product/QuickViewModal';
import SearchBar from '../components/product/SearchBar';
import Pagination from '../components/ui/Pagination';
import PageTransition from '../components/ui/PageTransition';
import { products } from '../data/products';
import { useCatalog } from '../features/catalog/useCatalog';
import { Product } from '../types';

function ProductListingPage(): JSX.Element {
  const [searchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const categoryFromQuery = searchParams.get('category') ?? 'All';

  const {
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
    totalResults,
    paginatedProducts,
    categoryOptions,
    brandOptions,
    clearAllFilters,
    hasActiveFilters
  } = useCatalog({
    products,
    initialCategory: categoryFromQuery
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <PageTransition className="content-shell space-y-8">
      <section className="glass-panel overflow-hidden px-6 py-8 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow">Collection</p>
            <h1 className="mt-4 font-display text-4xl font-semibold text-slate-900 dark:text-white md:text-5xl">
              Shop a premium catalog with deep filters, cleaner search, and scalable browsing controls.
            </h1>
            <p className="mt-4 text-sm leading-8 text-slate-600 dark:text-slate-300">
              Search is debounced, filters are richer, and the grid is paginated so the expanded 300+ product catalog stays fast and easy to explore.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-sand/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-700 dark:bg-white/10 dark:text-slate-100">
              <LayoutGrid className="h-4 w-4 text-accent" />
              {totalResults} results
            </div>
            <button type="button" className="button-secondary lg:hidden" onClick={() => setShowFilters(true)}>
              <Filter className="mr-2 h-4 w-4" />
              Filters
            </button>
          </div>
        </div>

        <div className="mt-8">
          <SearchBar searchTerm={searchQuery} onSearchChange={setSearchQuery} />
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[300px,1fr]">
        <div className="hidden lg:block">
          <FilterSidebar
            categoryOptions={categoryOptions}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedBrands={selectedBrands}
            brandOptions={brandOptions}
            onBrandToggle={toggleBrand}
            priceBounds={priceBounds}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            minRating={minRating}
            onMinRatingChange={setMinRating}
            sortOption={sortOption}
            onSortOptionChange={setSortOption}
            onClearFilters={clearAllFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </div>

        <section className="space-y-6">
          <div className="glass-panel flex flex-wrap items-center justify-between gap-4 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-white">
                <SlidersHorizontal className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {selectedCategory === 'All' ? 'All categories' : selectedCategory}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Page {currentPage} of {totalPages} / sorted by {sortOption.replace('-', ' ')}
                </p>
              </div>
            </div>
            {hasActiveFilters ? (
              <button type="button" onClick={clearAllFilters} className="button-secondary">
                Clear active filters
              </button>
            ) : null}
          </div>

          {isLoading ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
            </div>
          ) : totalResults ? (
            <>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
                ))}
              </div>
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
            </>
          ) : (
            <div className="glass-panel px-6 py-12 text-center">
              <h2 className="font-display text-3xl text-slate-900 dark:text-white">No products matched that combination.</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                Try clearing the search or widening the price ceiling to surface more of the catalog.
              </p>
            </div>
          )}
        </section>
      </div>

      <AnimatePresence>
        {showFilters ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex bg-slate-950/40 p-4 lg:hidden"
            onClick={() => setShowFilters(false)}
          >
            <motion.div
              initial={{ x: -30 }}
              animate={{ x: 0 }}
              exit={{ x: -30 }}
              className="w-full max-w-sm"
              onClick={(event) => event.stopPropagation()}
            >
              <FilterSidebar
                categoryOptions={categoryOptions}
                selectedCategory={selectedCategory}
                onCategoryChange={(category) => {
                  setSelectedCategory(category);
                }}
                selectedBrands={selectedBrands}
                brandOptions={brandOptions}
                onBrandToggle={toggleBrand}
                priceBounds={priceBounds}
                priceRange={priceRange}
                onPriceRangeChange={setPriceRange}
                minRating={minRating}
                onMinRatingChange={setMinRating}
                sortOption={sortOption}
                onSortOptionChange={setSortOption}
                onClearFilters={clearAllFilters}
                hasActiveFilters={hasActiveFilters}
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </PageTransition>
  );
}

export default ProductListingPage;
