import { ArrowRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import CartItem from '../components/cart/CartItem';
import PageTransition from '../components/ui/PageTransition';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/currency';

function CartPage(): JSX.Element {
  const { cartItems, clearCart, removeFromCart, subtotal, updateQuantity } = useCart();
  const shipping = cartItems.length ? 18 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <PageTransition className="content-shell">
      <div className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
        <section className="space-y-5">
          <div className="glass-panel px-6 py-8">
            <p className="eyebrow">Cart</p>
            <h1 className="mt-4 font-display text-4xl text-slate-900 dark:text-white">Your selections, styled for checkout.</h1>
            <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-600 dark:text-slate-300">
              Update quantities, remove items, and move directly into the streamlined checkout UI.
            </p>
          </div>

          {cartItems.length ? (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
                  onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
                  onRemove={() => removeFromCart(item.id)}
                />
              ))}
              <button type="button" onClick={clearCart} className="button-secondary">
                Clear cart
              </button>
            </div>
          ) : (
            <div className="glass-panel px-6 py-14 text-center">
              <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent text-white">
                <ShoppingBag className="h-7 w-7" />
              </span>
              <h2 className="mt-5 font-display text-3xl text-slate-900 dark:text-white">Your cart is empty</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                Explore the collection and add a few pieces to see the cart interactions in motion.
              </p>
              <Link to="/products" className="button-primary mt-6">
                Browse products
              </Link>
            </div>
          )}
        </section>

        <aside className="glass-panel h-fit p-6 sm:p-8">
          <p className="eyebrow">Order Summary</p>
          <h2 className="mt-4 font-display text-3xl text-slate-900 dark:text-white">Checkout preview</h2>
          <div className="mt-8 space-y-4 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Shipping</span>
              <span>{formatCurrency(shipping)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Estimated tax</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            <div className="border-t border-slate-200/80 pt-4 text-base font-semibold text-slate-900 dark:border-white/10 dark:text-white">
              <div className="flex items-center justify-between">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
          </div>

          <Link to="/checkout" className="button-primary mt-8 w-full">
            Continue to checkout
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
          <Link to="/products" className="button-secondary mt-4 w-full">
            Continue shopping
          </Link>
        </aside>
      </div>
    </PageTransition>
  );
}

export default CartPage;
