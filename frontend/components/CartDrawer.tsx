'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/useCartContext';
import formatters from '@/utils/format';
import { CartItem } from './CartItem';
import { CheckoutModal } from './CheckoutModal';

export function CartDrawer(): React.ReactNode {
  const { cart } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  const drawerContent = (
    <>
      <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-brand-950 to-brand-800 px-5 py-4 text-white">
        <div>
          <h2 className="font-display text-lg font-bold">Seu carrinho</h2>
          <p className="text-sm text-brand-200">
            {itemCount === 0
              ? 'Nenhum item ainda'
              : `${itemCount} ${itemCount === 1 ? 'item' : 'itens'}`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsMobileOpen(false)}
          className="rounded-lg p-2 text-brand-200 hover:bg-white/10 lg:hidden"
          aria-label="Fechar carrinho"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2">
        {cart.items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-500">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
            </div>
            <p className="font-medium text-slate-700">Carrinho vazio</p>
            <p className="mt-1 text-sm text-slate-500">
              Explore os produtos e adicione o que gostar.
            </p>
            <Link
              href="/"
              onClick={() => setIsMobileOpen(false)}
              className="btn btn-primary mt-5"
            >
              Ver produtos
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {cart.items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>

      {cart.items.length > 0 && (
        <div className="border-t border-slate-100 bg-slate-50/80 p-4 backdrop-blur-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Subtotal</span>
            <span className="font-display text-2xl font-bold text-brand-700">
              {formatters.currency(cart.total)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsCheckoutOpen(true)}
            className="btn btn-primary w-full"
            aria-label="Finalizar compra"
          >
            Finalizar compra
          </button>
        </div>
      )}
    </>
  );

  return (
    <>
      {/* Desktop: sidebar fixa */}
      <aside className="fixed right-0 top-0 z-30 hidden h-screen w-[22rem] flex-col border-l border-slate-200 bg-white shadow-drawer lg:flex">
        {drawerContent}
      </aside>

      {/* Mobile: barra inferior + painel */}
      {itemCount > 0 && !isMobileOpen && (
        <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 p-4 shadow-drawer backdrop-blur-md lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileOpen(true)}
            className="flex w-full items-center justify-between gap-4 rounded-xl bg-brand-600 px-5 py-3.5 text-white shadow-lg shadow-brand-600/25"
          >
            <span className="flex items-center gap-2 text-sm font-semibold">
              <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white/20 px-1.5 text-xs">
                {itemCount}
              </span>
              Ver carrinho
            </span>
            <span className="font-display text-lg font-bold">
              {formatters.currency(cart.total)}
            </span>
          </button>
        </div>
      )}

      {isMobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
            onClick={() => setIsMobileOpen(false)}
            aria-hidden
          />
          <aside className="fixed inset-x-0 bottom-0 top-16 z-50 flex max-h-[85vh] flex-col rounded-t-3xl bg-white shadow-2xl animate-slide-up lg:hidden">
            {drawerContent}
          </aside>
        </>
      )}

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        total={cart.total}
        items={cart.items}
      />
    </>
  );
}
