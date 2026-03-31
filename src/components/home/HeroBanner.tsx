import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Star, Stars } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categories, featuredProducts, products, spotlightBrands } from '../../data/products';
import { formatCurrency } from '../../utils/currency';
import LazyImage from '../ui/LazyImage';

function HeroBanner(): JSX.Element {
  const heroProduct = featuredProducts[0];

  return (
    <section className="content-shell">
      <div className="grid gap-6 lg:grid-cols-[1.3fr,0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-panel relative overflow-hidden bg-hero-grid px-6 py-8 sm:px-10 sm:py-12"
        >
          <div className="hero-orb left-10 top-12 h-40 w-40 bg-accent/20" />
          <div className="hero-orb bottom-8 right-8 h-44 w-44 bg-champagne/50" />
          <div className="absolute right-6 top-6 rounded-full border border-white/60 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            Premium Spring 2026
          </div>

          <div className="relative z-10 max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              <Sparkles className="h-4 w-4 text-accent" />
              Apple-clean UI, Shopify-ready merchandising
            </div>
            <h1 className="text-balance font-display text-5xl font-semibold leading-[0.95] text-slate-900 dark:text-white sm:text-6xl lg:text-7xl">
              A luxury-grade storefront for modern, category-rich commerce.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
              Explore 300+ products across electronics, fashion, footwear, beauty, sports, books, and home through a polished shopping experience built to feel portfolio-ready and production-minded.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/products" className="button-primary">
                Shop Collection
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link to="/signup" className="button-secondary">
                Create Account
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { label: 'Curated products', value: `${products.length}+` },
              { label: 'Departments', value: `${categories.length}` },
              { label: 'Top brands', value: `${spotlightBrands.length}+` }
            ].map((item) => (
              <div key={item.label} className="rounded-[24px] border border-white/60 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
                <p className="text-2xl font-semibold text-slate-900 dark:text-white">{item.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.26em] text-slate-500 dark:text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1"
        >
          <div className="glass-panel overflow-hidden p-5">
            <LazyImage
              src={heroProduct.images[0]}
              alt={heroProduct.title}
              priority
              className="h-72 rounded-[24px]"
              imageClassName="h-full w-full rounded-[24px] object-cover"
            />
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">{heroProduct.brand}</p>
                <h3 className="mt-2 font-display text-2xl text-slate-900 dark:text-white">{heroProduct.title}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  {formatCurrency(heroProduct.price)} / save {heroProduct.discount}%
                </p>
              </div>
              <Stars className="h-6 w-6 text-accent" />
            </div>
          </div>
          <div className="glass-panel flex flex-col justify-between gap-6 bg-slate-900 px-6 py-6 text-white dark:bg-white dark:text-slate-950">
            <div>
              <p className="eyebrow !text-white/60 dark:!text-slate-500">Brand Index</p>
              <h3 className="mt-3 font-display text-3xl">New arrivals, private drops, and quick access to the most wished pieces.</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {spotlightBrands.slice(0, 6).map((brand) => (
                <span
                  key={brand}
                  className="inline-flex items-center rounded-full bg-white/10 px-3 py-2 text-xs uppercase tracking-[0.22em] text-white dark:bg-slate-100 dark:text-slate-700"
                >
                  <Star className="mr-2 h-3.5 w-3.5 text-accent" />
                  {brand}
                </span>
              ))}
            </div>
            <Link to="/wishlist" className="button-primary w-full sm:w-auto">
              Build Your Wishlist
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroBanner;
