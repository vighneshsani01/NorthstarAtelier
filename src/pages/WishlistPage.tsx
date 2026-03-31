import { useState } from 'react';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import QuickViewModal from '../components/product/QuickViewModal';
import PageTransition from '../components/ui/PageTransition';
import { useWishlist } from '../context/WishlistContext';
import { products } from '../data/products';
import { Product } from '../types';

function WishlistPage(): JSX.Element {
  const { wishlistIds, clearWishlist } = useWishlist();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const wishlistProducts = products.filter((product) => wishlistIds.includes(product.id));

  return (
    <PageTransition className="content-shell space-y-8">
      <section className="glass-panel px-6 py-8 sm:px-8">
        <p className="eyebrow">Wishlist</p>
        <h1 className="mt-4 font-display text-4xl text-slate-900 dark:text-white">Save the pieces worth coming back for.</h1>
        <p className="mt-4 max-w-3xl text-sm leading-8 text-slate-600 dark:text-slate-300">
          Your wishlist is persistent, easy to scan, and directly connected to quick view and add-to-cart flows.
        </p>
      </section>

      {wishlistProducts.length ? (
        <>
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {wishlistProducts.length} saved {wishlistProducts.length === 1 ? 'product' : 'products'}
            </p>
            <button type="button" onClick={clearWishlist} className="button-secondary">
              Clear wishlist
            </button>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {wishlistProducts.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </>
      ) : (
        <div className="glass-panel px-6 py-14 text-center">
          <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-rose-500 text-white">
            <Heart className="h-7 w-7" />
          </span>
          <h2 className="mt-5 font-display text-3xl text-slate-900 dark:text-white">Your wishlist is empty</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
            Save standout products from the catalog so you can compare and revisit them later.
          </p>
          <Link to="/products" className="button-primary mt-6">
            Browse products
          </Link>
        </div>
      )}

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </PageTransition>
  );
}

export default WishlistPage;
