import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, Sparkles, UserRound, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import ThemeToggle from '../ui/ThemeToggle';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/products' },
  { label: 'Wishlist', href: '/wishlist' },
  { label: 'Cart', href: '/cart' },
  { label: 'Checkout', href: '/checkout' }
];

function Navbar(): JSX.Element {
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  function closeMenu(): void {
    setIsMenuOpen(false);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6 lg:px-8">
      <div className="content-shell px-0">
        <nav className="glass-panel flex items-center justify-between px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-3" onClick={closeMenu}>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 text-sm font-bold text-white shadow-soft dark:bg-white dark:text-slate-950">
              NS
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.36em] text-slate-500 dark:text-slate-400">
                Northstar
              </p>
              <p className="font-display text-lg text-slate-900 dark:text-white">Studio</p>
            </div>
          </Link>

          <div className="hidden items-center gap-3 rounded-full border border-white/50 bg-white/[0.75] px-3 py-2 shadow-soft lg:flex dark:border-white/10 dark:bg-white/5">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                      : 'text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              to="/products"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/[0.82] text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-950 hover:text-slate-950 dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
              aria-label="Browse products"
            >
              <Search className="h-5 w-5" />
            </Link>
            <ThemeToggle />
            <Link
              to="/wishlist"
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/[0.82] text-slate-700 transition hover:-translate-y-0.5 hover:text-rose-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />
              <motion.span
                key={wishlistCount}
                initial={{ scale: 0.7, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-bold text-white"
              >
                {wishlistCount}
              </motion.span>
            </Link>
            <Link
              to={location.pathname === '/login' ? '/signup' : '/login'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/[0.82] text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-950 hover:text-slate-950 dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
              aria-label="Account"
            >
              <UserRound className="h-5 w-5" />
            </Link>
            <Link
              to="/cart"
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 text-white shadow-glow transition hover:-translate-y-0.5 dark:bg-accent"
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              <motion.span
                key={itemCount}
                initial={{ scale: 0.7, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-white dark:bg-white dark:text-slate-950"
              >
                {itemCount}
              </motion.span>
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/[0.82] text-slate-700 transition hover:border-slate-950 hover:text-slate-950 lg:hidden dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
            onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            className="content-shell mt-3 lg:hidden"
          >
            <div className="glass-panel space-y-5 px-4 py-5">
              <div className="flex items-center gap-3 rounded-3xl bg-gradient-to-r from-slate-950 to-accent px-4 py-4 text-white dark:from-white dark:to-slate-200 dark:text-slate-950">
                <Sparkles className="h-5 w-5" />
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-white/70 dark:text-slate-500">Collection</p>
                  <p className="text-sm font-semibold">300+ curated products across 8 departments</p>
                </div>
              </div>
              {navLinks.map((link) => (
                <NavLink
                  key={link.href}
                  to={link.href}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block text-sm font-semibold ${
                      isActive ? 'text-accent' : 'text-slate-700 dark:text-slate-200'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="flex items-center gap-3">
                <ThemeToggle />
                <Link to="/login" onClick={closeMenu} className="button-secondary flex-1">
                  Login
                </Link>
                <Link to="/wishlist" onClick={closeMenu} className="button-secondary flex-1">
                  Wishlist ({wishlistCount})
                </Link>
              </div>
              <div className="flex items-center gap-3">
                <Link to="/products" onClick={closeMenu} className="button-secondary flex-1">
                  Browse
                </Link>
                <Link to="/cart" onClick={closeMenu} className="button-primary flex-1">
                  Cart ({itemCount})
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
