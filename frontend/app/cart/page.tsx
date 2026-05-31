'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/context/useCartContext';
import formatters from '@/utils/format';
import { CartItem } from '@/components/CartItem';
import { CheckoutModal } from '@/components/CheckoutModal';
import { EmptyState } from '@/components/EmptyState';

export default function CartPage(): React.ReactNode {
  const { cart } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="mx-auto max-w-2xl space-y-8 animate-fade-in lg:max-w-none">
      <header>
        <h1 className="font-display text-3xl font-bold text-slate-900">Seu carrinho</h1>
        <p className="mt-2 text-slate-600">
          {itemCount === 0
            ? 'Você ainda não adicionou nenhum item.'
            : `${itemCount} ${itemCount === 1 ? 'item' : 'itens'} no carrinho`}
        </p>
      </header>

      {cart.items.length === 0 ? (
        <EmptyState
          title="Carrinho vazio"
          description="Que tal explorar nossos produtos? Em telas grandes, o carrinho também fica fixo à direita."
          action={
            <Link href="/" className="btn btn-primary">
              Ir para a loja
            </Link>
          }
        />
      ) : (
        <div className="card space-y-0 !p-0 overflow-hidden">
          <div className="divide-y divide-slate-100 px-5">
            {cart.items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="border-t border-slate-100 bg-slate-50 p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-medium text-slate-600">Total</span>
              <span className="font-display text-2xl font-bold text-brand-700">
                {formatters.currency(cart.total)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsCheckoutOpen(true)}
              className="btn btn-primary w-full"
            >
              Finalizar compra
            </button>
          </div>
        </div>
      )}

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        total={cart.total}
        items={cart.items}
      />
    </div>
  );
}
