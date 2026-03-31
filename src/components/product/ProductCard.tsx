import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Search, ShoppingBag, Star } from 'lucide-react';
import { memo, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { Product } from '../../types';
import { formatCurrency } from '../../utils/currency';
import { getOriginalPrice } from '../../utils/product';
import LazyImage from '../ui/LazyImage';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

function ProductCard({ product, onQuickView }: ProductCardProps): JSX.Element {
  const { addToCart, getItemQuantity } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    if (!isAdded) {
      return undefined;
    }

    const timer = window.setTimeout(() => setIsAdded(false), 1200);
    return () => window.clearTimeout(timer);
  }, [isAdded]);

  function handleAddToCart(): void {
    addToCart(product);
    setIsAdded(true);
  }

  const itemQuantity = getItemQuantity(product.id);

  return (
    <motion.article whileHover={{ y: -8 }} className="group glass-panel overflow-hidden p-3">
      <div className="relative overflow-hidden rounded-[30px]">
        <Link to={`/products/${product.id}`} className="block">
          <LazyImage
            src={product.images[0]}
            alt={product.title}
            className="h-72"
            imageClassName="h-full w-full rounded-[28px] object-cover transition duration-700 group-hover:scale-[1.05]"
          />
        </Link>
        <div className="absolute left-4 top-4 rounded-full bg-white/[0.88] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-700 shadow-soft dark:bg-slate-950/[0.85] dark:text-slate-100">
          {product.badge}
        </div>
        <button
          type="button"
          className={`absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.88] text-slate-700 shadow-soft transition hover:text-rose-500 dark:bg-slate-950/[0.85] dark:text-slate-100 ${
            isWishlisted(product.id) ? 'text-rose-500' : ''
          }`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={`Save ${product.title} to wishlist`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted(product.id) ? 'fill-current' : ''}`} />
        </button>

        <div className="absolute inset-x-4 bottom-4 opacity-100 transition duration-300 md:opacity-0 md:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onQuickView?.(product)}
            className="inline-flex w-full items-center justify-center rounded-full border border-white/50 bg-white/[0.85] px-4 py-3 text-sm font-semibold text-slate-900 shadow-soft backdrop-blur transition hover:bg-white dark:border-white/10 dark:bg-slate-950/[0.85] dark:text-white dark:hover:bg-slate-950"
          >
            <Search className="mr-2 h-4 w-4" />
            Quick view
          </button>
        </div>
      </div>

      <div className="px-2 pb-2 pt-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{product.category}</p>
            <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">{product.brand}</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-100">
            <Star className="h-3.5 w-3.5 fill-current text-amber-400" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link to={`/products/${product.id}`} className="mt-3 block font-display text-2xl text-slate-900 dark:text-white">
          {product.title}
        </Link>

        <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{product.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {product.highlights.slice(0, 2).map((highlight) => (
            <span
              key={highlight}
              className="rounded-full border border-white/50 bg-white/70 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
            >
              {highlight}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-xl font-semibold text-slate-900 dark:text-white">{formatCurrency(product.price)}</p>
            <div className="flex items-center gap-2">
              <p className="text-sm text-slate-400 line-through">
                {formatCurrency(getOriginalPrice(product.price, product.discount))}
              </p>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-300">
                {product.discount}% off
              </p>
            </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={handleAddToCart}
            className="button-primary relative min-w-[128px]"
          >
            <ShoppingBag className="mr-2 h-4 w-4" />
            {isAdded ? 'Added' : itemQuantity ? `In bag (${itemQuantity})` : 'Add'}
            <AnimatePresence>
              {isAdded ? (
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="absolute -top-10 right-0 rounded-full bg-slate-950 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white dark:bg-white dark:text-slate-950"
                >
                  Added
                </motion.span>
              ) : null}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

export default memo(ProductCard);
