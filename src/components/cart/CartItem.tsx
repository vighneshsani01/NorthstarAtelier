import { memo } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItemType } from '../../types';
import { formatCurrency } from '../../utils/currency';
import { getOriginalPrice } from '../../utils/product';
import LazyImage from '../ui/LazyImage';

interface CartItemProps {
  item: CartItemType;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

function CartItem({ item, onIncrease, onDecrease, onRemove }: CartItemProps): JSX.Element {
  const safeBrand = item.brand || 'Northstar';
  const safeDiscount = item.discount ?? 0;

  return (
    <article className="glass-panel flex flex-col gap-5 p-4 sm:flex-row sm:items-center">
      <LazyImage
        src={item.image}
        alt={item.title}
        className="h-32 w-full rounded-[24px] sm:w-36"
        imageClassName="h-full w-full rounded-[24px] object-cover"
      />
      <div className="flex-1">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
              {item.category} / {safeBrand}
            </p>
            <h3 className="mt-2 font-display text-2xl text-slate-900 dark:text-white">{item.title}</h3>
            <div className="mt-2 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <span>{formatCurrency(item.price)} each</span>
              <span className="text-slate-400 line-through">
                {formatCurrency(getOriginalPrice(item.price, safeDiscount))}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onRemove}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300/80 text-slate-500 transition hover:border-rose-400 hover:text-rose-500 dark:border-white/10 dark:text-slate-300"
            aria-label={`Remove ${item.title} from cart`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/80 p-1 dark:border-white/10 dark:bg-white/5">
            <button
              type="button"
              onClick={onDecrease}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/10"
              aria-label={`Decrease quantity of ${item.title}`}
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-10 text-center text-sm font-semibold text-slate-900 dark:text-white">{item.quantity}</span>
            <button
              type="button"
              onClick={onIncrease}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/10"
              aria-label={`Increase quantity of ${item.title}`}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <p className="text-xl font-semibold text-slate-900 dark:text-white">
            {formatCurrency(item.price * item.quantity)}
          </p>
        </div>
      </div>
    </article>
  );
}

export default memo(CartItem);
