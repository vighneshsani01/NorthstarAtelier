import { CreditCard, LockKeyhole, MapPinned, ReceiptText } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/currency';

function CheckoutPage(): JSX.Element {
  const { cartItems, subtotal } = useCart();
  const shipping = cartItems.length ? 18 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <PageTransition className="content-shell">
      <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
        <section className="space-y-6">
          <div className="glass-panel px-6 py-8 sm:px-8">
            <p className="eyebrow">Checkout</p>
            <h1 className="mt-4 font-display text-4xl text-slate-900 dark:text-white">An elegant, conversion-ready checkout flow.</h1>
            <p className="mt-4 text-sm leading-8 text-slate-600 dark:text-slate-300">
              This is a UI-only checkout template with sections ready for payment APIs, address validation, and order submission.
            </p>
          </div>

          <div className="glass-panel space-y-8 p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-3">
                <MapPinned className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Shipping details</h2>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {['First name', 'Last name', 'Email address', 'Phone number', 'Address', 'Apartment'].map((field) => (
                  <input
                    key={field}
                    type="text"
                    aria-label={field}
                    placeholder={field}
                    className="rounded-2xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none focus:border-accent dark:border-white/10 dark:bg-white/5 dark:text-white"
                  />
                ))}
                <input
                  type="text"
                  aria-label="City"
                  placeholder="City"
                  className="rounded-2xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none focus:border-accent dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
                <input
                  type="text"
                  aria-label="Postal code"
                  placeholder="Postal code"
                  className="rounded-2xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none focus:border-accent dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <CreditCard className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Payment method</h2>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <input
                  type="text"
                  aria-label="Cardholder name"
                  placeholder="Cardholder name"
                  className="rounded-2xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none focus:border-accent dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
                <input
                  type="text"
                  aria-label="Card number"
                  placeholder="Card number"
                  className="rounded-2xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none focus:border-accent dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
                <input
                  type="text"
                  aria-label="Card expiration date"
                  placeholder="MM / YY"
                  className="rounded-2xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none focus:border-accent dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
                <input
                  type="text"
                  aria-label="Card security code"
                  placeholder="CVV"
                  className="rounded-2xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 outline-none focus:border-accent dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </div>
            </div>

            <button type="button" className="button-primary w-full">
              <LockKeyhole className="mr-2 h-4 w-4" />
              Place order
            </button>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="glass-panel p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <ReceiptText className="h-5 w-5 text-accent" />
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Order summary</h2>
            </div>
            <div className="mt-6 space-y-4">
              {cartItems.length ? (
                cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 rounded-[24px] border border-slate-200/80 bg-white/60 p-3 dark:border-white/10 dark:bg-white/5">
                    <img src={item.image} alt={item.title} className="h-20 w-20 rounded-[20px] object-cover" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</p>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Qty {item.quantity}</p>
                    </div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                  </div>
                ))
              ) : (
                <div className="rounded-[24px] border border-dashed border-slate-300/80 px-5 py-6 text-sm text-slate-600 dark:border-white/10 dark:text-slate-300">
                  Your cart is empty. Add products first to see a populated checkout summary.
                </div>
              )}
            </div>
            <div className="mt-6 space-y-3 border-t border-slate-200/80 pt-6 text-sm text-slate-600 dark:border-white/10 dark:text-slate-300">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span>{formatCurrency(shipping)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Tax</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className="flex items-center justify-between pt-2 text-base font-semibold text-slate-900 dark:text-white">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-[30px] bg-slate-900 p-6 text-white dark:bg-white dark:text-ink">
            <p className="eyebrow !text-white/60 dark:!text-slate-500">Integration ideas</p>
            <ul className="mt-4 space-y-3 text-sm leading-7">
              <li>Stripe Elements or Checkout Session for secure payment capture.</li>
              <li>Firebase Auth or custom JWT auth for returning customer accounts.</li>
              <li>Node.js order API for inventory, coupons, email, and fulfillment hooks.</li>
            </ul>
          </div>
        </aside>
      </div>
    </PageTransition>
  );
}

export default CheckoutPage;
