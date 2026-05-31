'use client';

import { CartItem as CartItemType } from '@/types';
import formatters from '@/utils/format';
import { useCart } from '@/context/useCartContext';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps): React.ReactNode {
  const { updateQuantity, removeItem } = useCart();

  const subtotal = item.price * item.quantity;

  return (
    <div className="flex gap-3 py-4">
      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-100">
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-300">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden>
              <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h4 className="truncate text-sm font-semibold text-slate-900">{item.name}</h4>
        <p className="text-xs text-slate-500">{formatters.currency(item.price)} / un.</p>

        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
            <button
              type="button"
              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
              disabled={item.quantity <= 1}
              aria-label={`Diminuir quantidade de ${item.name}`}
              className="flex h-8 w-8 items-center justify-center text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
            >
              −
            </button>
            <span className="min-w-[2rem] text-center text-sm font-medium tabular-nums">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
              aria-label={`Aumentar quantidade de ${item.name}`}
              className="flex h-8 w-8 items-center justify-center text-slate-600 transition hover:bg-slate-50"
            >
              +
            </button>
          </div>

          <p className="text-sm font-bold text-brand-700">{formatters.currency(subtotal)}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => removeItem(item.productId)}
        aria-label={`Remover ${item.name}`}
        className="shrink-0 self-start rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
          <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.493.153l.5 7.5a.75.75 0 001.493-.153l-.5-7.5zm4.34 0a.75.75 0 00-1.493.152l.5 7.5a.75.75 0 001.493-.153l-.5-7.5z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  );
}
