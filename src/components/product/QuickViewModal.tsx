import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, X } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { Product } from '../../types';
import { formatCurrency } from '../../utils/currency';
import { getOriginalPrice } from '../../utils/product';
import LazyImage from '../ui/LazyImage';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

function QuickViewModal({ product, onClose }: QuickViewModalProps): JSX.Element {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  useEffect(() => {
    if (!product) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleEscape(event: KeyboardEvent): void {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [onClose, product]);

  return (
    <AnimatePresence>
      {product ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/[0.55] p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.24 }}
            className="glass-panel grid max-h-[90vh] w-full max-w-4xl overflow-hidden lg:grid-cols-[1fr,0.95fr]"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view of ${product.title}`}
          >
            <div className="relative min-h-[320px]">
              <LazyImage
                src={product.images[0]}
                alt={product.title}
                priority
                className="h-full"
                imageClassName="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.85] text-slate-700 shadow-soft transition hover:text-accent dark:bg-slate-950/80 dark:text-white"
                aria-label="Close quick view"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-600 dark:bg-white/10 dark:text-slate-200">
                  {product.category}
                </span>
                <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white dark:bg-white dark:text-slate-950">
                  {product.brand}
                </span>
              </div>

              <div>
                <h2 className="font-display text-4xl text-slate-950 dark:text-white">{product.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{product.description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-100">
                  <Star className="h-4 w-4 fill-current text-amber-400" />
                  {product.rating.toFixed(1)} / 5
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400">{product.reviewCount} reviews</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{product.stock} units available</p>
              </div>

              <div className="flex items-end gap-4">
                <p className="text-3xl font-semibold text-slate-950 dark:text-white">{formatCurrency(product.price)}</p>
                <p className="text-sm text-slate-400 line-through">
                  {formatCurrency(getOriginalPrice(product.price, product.discount))}
                </p>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                  Save {product.discount}%
                </span>
              </div>

              <div className="grid gap-3">
                {product.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="rounded-3xl border border-white/60 bg-white/70 px-4 py-3 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                  >
                    {highlight}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => addToCart(product)}
                  className="button-primary flex-1"
                >
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  Add to cart
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className={`button-secondary ${
                    isWishlisted(product.id) ? '!border-rose-300 !text-rose-500 dark:!border-rose-400/30 dark:!text-rose-300' : ''
                  }`}
                >
                  <Heart className={`mr-2 h-4 w-4 ${isWishlisted(product.id) ? 'fill-current' : ''}`} />
                  Wishlist
                </motion.button>
                <Link to={`/products/${product.id}`} onClick={onClose} className="button-secondary">
                  View details
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default QuickViewModal;
