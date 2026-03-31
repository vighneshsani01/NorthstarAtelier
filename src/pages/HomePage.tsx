import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Sparkles, Stars, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CategoryCard from '../components/home/CategoryCard';
import HeroBanner from '../components/home/HeroBanner';
import ProductCard from '../components/product/ProductCard';
import ProductCardSkeleton from '../components/product/ProductCardSkeleton';
import QuickViewModal from '../components/product/QuickViewModal';
import PageTransition from '../components/ui/PageTransition';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { categories, featuredProducts, spotlightBrands, trendingProducts } from '../data/products';
import { Product } from '../types';

function HomePage(): JSX.Element {
  const [isLoading, setIsLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 700);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <PageTransition className="space-y-16">
      <HeroBanner />

      <section className="content-shell">
        <div className="glass-panel grid gap-5 px-6 py-6 md:grid-cols-3">
          {[
            {
              icon: Truck,
              title: 'White-glove delivery feel',
              description: 'Fast, insured shipping on every order with thoughtful packaging.'
            },
            {
              icon: ShieldCheck,
              title: 'Flexible returns',
              description: 'Smooth returns and exchanges so customers can shop with confidence.'
            },
            {
              icon: Sparkles,
              title: 'Curated seasonal edits',
              description: 'Fresh storefront drops, premium merchandising, and polished brand storytelling.'
            }
          ].map((item) => (
            <Reveal key={item.title}>
              <div className="rounded-[24px] border border-white/60 bg-white/60 p-5 dark:border-white/10 dark:bg-white/5">
              <item.icon className="h-6 w-6 text-accent" />
              <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="content-shell space-y-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Featured"
            title="Best-loved picks from the current edit"
            description="Each product card is designed for quick scanning, strong imagery, and premium motion that feels polished without being noisy."
          />
          <Link to="/products" className="button-secondary self-start">
            View All Products
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {isLoading
            ? Array.from({ length: 8 }).map((_, index) => <ProductCardSkeleton key={index} />)
            : featuredProducts.slice(0, 8).map((product, index) => (
                <Reveal key={product.id} delay={index * 0.04}>
                  <ProductCard product={product} onQuickView={setQuickViewProduct} />
                </Reveal>
              ))}
        </div>
      </section>

      <section className="content-shell space-y-8">
        <SectionHeading
          eyebrow="Categories"
          title="Browse by department, not just by grid"
          description="The storefront now spans eight scalable departments, with each category card acting like an editorial entry point into a larger product story."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <CategoryCard {...category} />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="content-shell">
        <div className="glass-panel grid gap-8 overflow-hidden px-6 py-8 sm:px-8 lg:grid-cols-[1.1fr,0.9fr]">
          <div>
            <p className="eyebrow">Brand Note</p>
            <h2 className="mt-4 max-w-xl font-display text-4xl font-semibold text-slate-900 dark:text-white">
              Designed to feel like a premium Shopify flagship, with the flexibility of reusable React architecture.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-600 dark:text-slate-300">
              This upgrade keeps the starter app intact in spirit but expands it into a broader catalog system with richer product data, scalable filters, quick views, wishlist flows, and stronger maintainability.
            </p>
          </div>
          <div className="rounded-[28px] bg-slate-900 p-6 text-white dark:bg-white dark:text-ink">
            <p className="eyebrow !text-white/60 dark:!text-slate-500">Ready for scale</p>
            <ul className="mt-5 space-y-4 text-sm leading-7">
              <li>Built with routing, reusable components, and local cart persistence.</li>
              <li>Easy to connect to Node.js, Firebase, Stripe, or headless CMS workflows.</li>
              <li>Responsive patterns tuned for mobile storefront browsing and conversion paths.</li>
            </ul>
            <Link to="/checkout" className="button-primary mt-8">
              Explore Checkout Flow
            </Link>
          </div>
        </div>
      </section>

      <section className="content-shell space-y-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Trending Now"
            title="Popular across the new expanded catalog"
            description="This layer highlights the products with the strongest popularity scores, giving the homepage a more realistic merchandising rhythm."
          />
          <div className="flex flex-wrap gap-2">
            {spotlightBrands.slice(0, 8).map((brand) => (
              <span
                key={brand}
                className="rounded-full border border-white/50 bg-white/70 px-4 py-2 text-xs uppercase tracking-[0.22em] text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => <ProductCardSkeleton key={`trending-${index}`} />)
            : trendingProducts.slice(0, 4).map((product, index) => (
                <Reveal key={product.id} delay={index * 0.05}>
                  <ProductCard product={product} onQuickView={setQuickViewProduct} />
                </Reveal>
              ))}
        </div>
      </section>

      <section className="content-shell">
        <div className="glass-panel grid gap-6 overflow-hidden px-6 py-8 sm:px-8 lg:grid-cols-[1.1fr,0.9fr]">
          <div>
            <p className="eyebrow">Collection Signals</p>
            <h2 className="mt-4 font-display text-4xl text-slate-900 dark:text-white">
              Stronger product signals make the UI feel more like a real brand team is behind it.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-600 dark:text-slate-300">
              Ratings, discounts, review counts, brand identity, stock, and popularity are now all first-class data points, which makes cards, filters, and detail pages feel meaningfully richer.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { value: '320', label: 'products ready to browse' },
              { value: '8', label: 'departments fully merchandised' },
              { value: '18+', label: 'spotlight brands on homepage' },
              { value: '1', label: 'shared design system driving the experience' }
            ].map((item) => (
              <div key={item.label} className="rounded-[24px] border border-white/60 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5">
                <Stars className="h-5 w-5 text-accent" />
                <p className="mt-4 font-display text-3xl text-slate-900 dark:text-white">{item.value}</p>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </PageTransition>
  );
}

export default HomePage;
