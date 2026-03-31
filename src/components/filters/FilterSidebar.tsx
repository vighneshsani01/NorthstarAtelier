import { Check, SlidersHorizontal } from 'lucide-react';
import { SortOption } from '../../features/catalog/useCatalog';
import { formatCurrency } from '../../utils/currency';

interface FilterSidebarProps {
  categoryOptions: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedBrands: string[];
  brandOptions: string[];
  onBrandToggle: (brand: string) => void;
  priceBounds: {
    min: number;
    max: number;
  };
  priceRange: {
    min: number;
    max: number;
  };
  onPriceRangeChange: (value: { min: number; max: number }) => void;
  minRating: number;
  onMinRatingChange: (value: number) => void;
  sortOption: SortOption;
  onSortOptionChange: (value: SortOption) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
}

function FilterSidebar({
  categoryOptions,
  selectedCategory,
  onCategoryChange,
  selectedBrands,
  brandOptions,
  onBrandToggle,
  priceBounds,
  priceRange,
  onPriceRangeChange,
  minRating,
  onMinRatingChange,
  sortOption,
  onSortOptionChange,
  onClearFilters,
  hasActiveFilters
}: FilterSidebarProps): JSX.Element {
  function handleMinimumPrice(value: number): void {
    onPriceRangeChange({
      min: Math.min(value, priceRange.max - 10),
      max: priceRange.max
    });
  }

  function handleMaximumPrice(value: number): void {
    onPriceRangeChange({
      min: priceRange.min,
      max: Math.max(value, priceRange.min + 10)
    });
  }

  return (
    <aside className="glass-panel h-fit space-y-8 p-6 lg:sticky lg:top-28">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white">
            <SlidersHorizontal className="h-5 w-5" />
          </span>
          <div>
            <p className="eyebrow">Filters</p>
            <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">Refine the collection</h2>
          </div>
        </div>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={onClearFilters}
            className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 transition hover:text-accent dark:text-slate-400"
          >
            Reset
          </button>
        ) : null}
      </div>

      <div>
        <p className="text-sm font-semibold text-slate-900 dark:text-white">Category</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {categoryOptions.map((category) => {
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-accent text-white'
                    : 'border border-slate-300/80 bg-white/80 text-slate-700 hover:border-accent hover:text-accent dark:border-white/10 dark:bg-white/5 dark:text-slate-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Price range</p>
          <p className="text-sm text-slate-500 dark:text-slate-300">
            {formatCurrency(priceRange.min)} - {formatCurrency(priceRange.max)}
          </p>
        </div>
        <div className="mt-4 space-y-4">
          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            step="1"
            value={priceRange.min}
            onChange={(event) => handleMinimumPrice(Number(event.target.value))}
            aria-label="Set minimum product price"
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-accent dark:bg-white/10"
          />
          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            step="1"
            value={priceRange.max}
            onChange={(event) => handleMaximumPrice(Number(event.target.value))}
            aria-label="Set maximum product price"
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-accent dark:bg-white/10"
          />
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold text-slate-900 dark:text-white">Minimum rating</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {[0, 4, 4.5, 4.8].map((rating) => {
            const label = rating === 0 ? 'All' : `${rating}+`;
            const isActive = minRating === rating;

            return (
              <button
                key={rating}
                type="button"
                onClick={() => onMinRatingChange(rating)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                    : 'border border-slate-300/80 bg-white/80 text-slate-700 hover:border-accent hover:text-accent dark:border-white/10 dark:bg-white/5 dark:text-slate-200'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold text-slate-900 dark:text-white">Brands</p>
        <div className="mt-4 grid max-h-72 gap-3 overflow-auto pr-1">
          {brandOptions.map((brand) => {
            const isSelected = selectedBrands.includes(brand);

            return (
              <button
                key={brand}
                type="button"
                onClick={() => onBrandToggle(brand)}
                className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition ${
                  isSelected
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-slate-200/80 bg-white/70 text-slate-700 hover:border-accent/50 hover:text-accent dark:border-white/10 dark:bg-white/5 dark:text-slate-200'
                }`}
              >
                {brand}
                <span
                  className={`inline-flex h-5 w-5 items-center justify-center rounded-full ${
                    isSelected ? 'bg-accent text-white' : 'bg-slate-100 text-transparent dark:bg-white/10'
                  }`}
                >
                  <Check className="h-3 w-3" />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="sort-option" className="text-sm font-semibold text-slate-900 dark:text-white">
          Sort by
        </label>
        <select
          id="sort-option"
          value={sortOption}
          onChange={(event) => onSortOptionChange(event.target.value as SortOption)}
          className="mt-4 w-full rounded-2xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none focus:border-accent dark:border-white/10 dark:bg-white/5 dark:text-white"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="popularity">Most Popular</option>
        </select>
      </div>
    </aside>
  );
}

export default FilterSidebar;
