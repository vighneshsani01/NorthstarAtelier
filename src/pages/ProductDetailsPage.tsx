import { motion } from 'framer-motion';
import { Check, Heart, ShieldCheck, ShoppingBag, Star, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import QuickViewModal from '../components/product/QuickViewModal';
import LazyImage from '../components/ui/LazyImage';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import PageTransition from '../components/ui/PageTransition';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { products } from '../data/products';
import { Product } from '../types';
import { formatCurrency } from '../utils/currency';
import { getReviewLabel } from '../utils/ratings';
import { buildProductReviews, getOriginalPrice, getSavingsAmount, getStockLabel } from '../utils/product';

function ProductDetailsPage(): JSX.Element {
  const { productId } = useParams();
  const { addToCart, getItemQuantity } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const product = products.find((item) => item.id === Number(productId));

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 600);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [productId]);

  if (!product) {
    return (
      <PageTransition className="content-shell">
        <div className="glass-panel px-6 py-14 text-center">
          <h1 className="font-display text-4xl text-slate-900 dark:text-white">Product not found</h1>
          <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
            The product you requested is no longer in this collection.
          </p>
          <Link to="/products" className="button-primary mt-6">
            Return to shop
          </Link>
        </div>
      </PageTransition>
    );
  }

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  const reviews = buildProductReviews(product);

  return (
    <PageTransition className="content-shell space-y-10">
      <div className="grid gap-6 lg:grid-cols-[1.08fr,0.92fr]">
        <section className="space-y-4">
          {isLoading ? (
            <LoadingSkeleton className="h-[520px] w-full rounded-[36px]" />
          ) : (
            <motion.div
              key={product.images[activeImageIndex]}
              initial={{ opacity: 0.3, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel h-[520px] w-full rounded-[36px] p-3"
            >
              <LazyImage
                src={product.images[activeImageIndex]}
                alt={product.title}
                priority
                className="h-full rounded-[32px]"
                imageClassName="h-full w-full rounded-[32px] object-cover"
              />
            </motion.div>
          )}

          <div className="grid grid-cols-3 gap-4">
            {product.images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImageIndex(index)}
                className={`glass-panel overflow-hidden p-2 transition ${
                  activeImageIndex === index ? 'ring-2 ring-accent' : ''
                }`}
                aria-label={`View image ${index + 1} of ${product.title}`}
              >
                <LazyImage
                  src={image}
                  alt=""
                  className="h-28 rounded-[22px]"
                  imageClassName="h-full w-full rounded-[22px] object-cover"
                />
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="glass-panel p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-white">
                {product.badge}
              </span>
              <span className="rounded-full bg-sand/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-slate-700 dark:bg-white/10 dark:text-slate-100">
                {product.category}
              </span>
              <span className="rounded-full border border-white/60 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-100">
                {product.brand}
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-semibold text-slate-900 dark:text-white">{product.title}</h1>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-100">
                <Star className="h-4 w-4 fill-current text-accent" />
                {product.rating.toFixed(1)} - {getReviewLabel(product.rating)}
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">{product.reviewCount} verified reviews</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{getStockLabel(product.stock)}</p>
            </div>

            <div className="mt-6 flex items-end gap-4">
              <p className="text-3xl font-semibold text-slate-900 dark:text-white">{formatCurrency(product.price)}</p>
              <p className="pb-1 text-lg text-slate-400 line-through">
                {formatCurrency(getOriginalPrice(product.price, product.discount))}
              </p>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                Save {formatCurrency(getSavingsAmount(product.price, product.discount))}
              </span>
            </div>

            <p className="mt-6 text-sm leading-8 text-slate-600 dark:text-slate-300">{product.description}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {product.highlights.map((feature) => (
                <div
                  key={feature}
                  className="rounded-[22px] border border-slate-200/80 bg-white/60 px-4 py-3 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
                >
                  <Check className="mr-2 inline-block h-4 w-4 text-accent" />
                  {feature}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="button" onClick={() => addToCart(product)} className="button-primary">
                <ShoppingBag className="mr-2 h-4 w-4" />
                {getItemQuantity(product.id) ? `In cart (${getItemQuantity(product.id)})` : 'Add to cart'}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`button-secondary ${
                  isWishlisted(product.id) ? '!border-rose-300 !text-rose-500 dark:!border-rose-400/30 dark:!text-rose-300' : ''
                }`}
              >
                <Heart className={`mr-2 h-4 w-4 ${isWishlisted(product.id) ? 'fill-current' : ''}`} />
                Wishlist
              </button>
              <Link to="/checkout" className="button-secondary">
                Buy now
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] bg-slate-900 px-5 py-4 text-white dark:bg-white dark:text-ink">
                <Truck className="h-5 w-5 text-accent" />
                <p className="mt-3 text-sm font-semibold">Ships in 24 hours</p>
                <p className="mt-1 text-sm text-white/70 dark:text-slate-600">Premium packaging and tracked delivery on all orders.</p>
              </div>
              <div className="rounded-[24px] border border-slate-200/80 bg-white/70 px-5 py-4 dark:border-white/10 dark:bg-white/5">
                <ShieldCheck className="h-5 w-5 text-accent" />
                <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">Secure checkout</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">30-day returns and checkout-ready backend integration path.</p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 sm:p-8">
            <h2 className="font-display text-3xl text-slate-900 dark:text-white">Customer reviews</h2>
            <div className="mt-6 space-y-5">
              {reviews.map((review) => (
                <article key={review.id} className="rounded-[24px] border border-slate-200/80 bg-white/60 p-5 dark:border-white/10 dark:bg-white/5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{review.author}</p>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{review.headline}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm text-slate-600 dark:text-slate-300">
                      <Star className="h-4 w-4 fill-current text-accent" />
                      {review.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{review.comment}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Related Picks</p>
            <h2 className="mt-3 font-display text-3xl text-slate-900 dark:text-white">More from {product.category}</h2>
          </div>
          <Link to={`/products?category=${encodeURIComponent(product.category)}`} className="button-secondary">
            Explore category
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {relatedProducts.map((relatedProduct) => (
            <ProductCard key={relatedProduct.id} product={relatedProduct} onQuickView={setQuickViewProduct} />
          ))}
        </div>
      </section>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </PageTransition>
  );
}

export default ProductDetailsPage;
