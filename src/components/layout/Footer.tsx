import { Instagram, Mail, MapPin, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer(): JSX.Element {
  return (
    <footer className="content-shell pb-10">
      <div className="glass-panel overflow-hidden px-6 py-8 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr,1fr,1fr]">
          <div>
            <p className="eyebrow">Northstar Atelier</p>
            <h3 className="mt-4 max-w-sm font-display text-3xl font-semibold text-slate-900 dark:text-white">
              Crafted commerce with gallery-level calm and product-level clarity.
            </h3>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-600 dark:text-slate-300">
              Northstar Studio is designed like a premium brand flagship: warm surfaces, precise spacing, and a shopping flow that feels fast and deliberate.
            </p>
            <div className="mt-6 flex max-w-md overflow-hidden rounded-full border border-white/60 bg-white/80 shadow-soft dark:border-white/10 dark:bg-white/5">
              <input
                type="email"
                aria-label="Email address"
                placeholder="Join the private mailing list"
                className="w-full bg-transparent px-5 py-3 text-sm text-slate-900 placeholder:text-slate-400 dark:text-white"
              />
              <button type="button" className="button-primary m-1">
                Subscribe
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Explore</p>
            <Link to="/" className="block text-sm text-slate-600 transition hover:text-accent dark:text-slate-300">
              Home
            </Link>
            <Link
              to="/products"
              className="block text-sm text-slate-600 transition hover:text-accent dark:text-slate-300"
            >
              Collection
            </Link>
            <Link to="/cart" className="block text-sm text-slate-600 transition hover:text-accent dark:text-slate-300">
              Cart
            </Link>
            <Link
              to="/checkout"
              className="block text-sm text-slate-600 transition hover:text-accent dark:text-slate-300"
            >
              Checkout
            </Link>
            <Link
              to="/wishlist"
              className="block text-sm text-slate-600 transition hover:text-accent dark:text-slate-300"
            >
              Wishlist
            </Link>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Contact</p>
            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
              <Mail className="h-4 w-4 text-accent" />
              hello@northstaratelier.com
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
              <MapPin className="h-4 w-4 text-accent" />
              New York, London, Remote
            </div>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="text-slate-500 transition hover:text-accent"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-slate-500 transition hover:text-accent"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200/80 pt-6 text-xs uppercase tracking-[0.24em] text-slate-500 dark:border-white/10 dark:text-slate-400">
          (c) 2026 Northstar Atelier. Designed for a premium storefront experience.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
