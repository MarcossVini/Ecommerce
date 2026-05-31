'use client';

import { useState } from 'react';
import { Product, CartItem } from '@/types';
import formatters from '@/utils/format';
import { useCart } from '@/context/useCartContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps): React.ReactNode {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = (): void => {
const cartItem: CartItem = {
  id: `${product.id}-${Date.now()}`,
  productId: product.id,
  name: product.name,
  price: Number(product.price), // ← adicione Number()
  quantity: 1,
  imageUrl: product.imageUrl,
};
    addItem(cartItem);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const isOutOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover">
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-slate-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-10 w-10"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
              />
            </svg>
            <span className="text-xs font-medium">Sem imagem</span>
          </div>
        )}

        <div className="absolute left-3 top-3">
          {isOutOfStock ? (
            <span className="badge bg-slate-900/80 text-white">Esgotado</span>
          ) : lowStock ? (
            <span className="badge badge-warning">Últimas unidades</span>
          ) : (
            <span className="badge badge-success">Em estoque</span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-1 font-display text-lg font-bold text-slate-900">
          {product.name}
        </h3>

        {product.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
            {formatters.truncate(product.description, 100)}
          </p>
        )}

        <div className="mt-4 flex items-end justify-between gap-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Preço
            </p>
            <p className="font-display text-2xl font-bold text-brand-700">
              {formatters.currency(product.price)}
            </p>
          </div>
          {!isOutOfStock && product.stock <= 10 && (
            <p className="text-right text-xs text-slate-500">
              {product.stock} un.
            </p>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          disabled={isOutOfStock || justAdded}
          aria-label={`Adicionar ${product.name} ao carrinho`}
          className={`mt-5 w-full btn ${
            isOutOfStock
              ? 'cursor-not-allowed bg-slate-100 text-slate-400'
              : justAdded
                ? 'bg-emerald-600 text-white'
                : 'btn-primary'
          }`}
        >
          {isOutOfStock ? (
            'Indisponível'
          ) : justAdded ? (
            <>
              <CheckIcon />
              Adicionado!
            </>
          ) : (
            <>
              <CartPlusIcon />
              Adicionar ao carrinho
            </>
          )}
        </button>
      </div>
    </article>
  );
}

function CheckIcon(): React.ReactNode {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
    </svg>
  );
}

function CartPlusIcon(): React.ReactNode {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden>
      <path d="M1 1.75A.75.75 0 011.75 1h1.628a1.75 1.75 0 011.734 1.51L5.18 3a65.25 65.25 0 0113.36 1.412.75.75 0 01.58.87 48.64 48.64 0 01-8.65 4.03.75.75 0 01-.84-.55l-.78-3.05a.75.75 0 00-.73-.57H5.5v1.5h7.38a.75.75 0 010 1.5H4.75A.75.75 0 014 6.25v-4.5z" />
      <path d="M6.25 17a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0zM15.25 17a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0z" />
    </svg>
  );
}
