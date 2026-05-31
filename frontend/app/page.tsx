'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ProductCard } from '@/components/ProductCard';
import { ProductsSkeleton } from '@/components/ProductsSkeleton';
import { EmptyState } from '@/components/EmptyState';
import { useProducts } from '@/hooks';

export default function Home(): React.ReactNode {
  const [searchQuery, setSearchQuery] = useState('');
  const { data: products, isLoading, isError, error } = useProducts();

  const displayedProducts = useMemo(() => {
    if (!products) return [];
    const normalizedQuery = searchQuery.trim().toLowerCase();
    if (!normalizedQuery) return products;

    return products.filter((product) =>
      product.name.toLowerCase().includes(normalizedQuery),
    );
  }, [products, searchQuery]);

  return (
    <div className="space-y-10 animate-fade-in">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 px-8 py-12 text-white shadow-xl shadow-brand-900/20">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-brand-400/20 blur-2xl" />

        <div className="relative max-w-2xl">
          <span className="badge bg-white/15 text-brand-100 ring-white/20">
            Entrega rápida · Checkout simples
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Encontre o que precisa em segundos
          </h1>
          <p className="mt-4 text-lg text-brand-100">
            Navegue pelo catálogo, adicione ao carrinho e finalize com rapidez
          </p>

          <div className="mt-8">
            <label htmlFor="search" className="sr-only">
              Buscar produtos
            </label>
            <div className="relative">
              <SearchIcon />
              <input
                id="search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Buscar por nome do produto..."
                className="input border-0 bg-white/95 py-4 pl-12 pr-4 text-slate-900 shadow-lg placeholder:text-slate-400 focus:bg-white focus:ring-white/50"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Destaques
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {isLoading
                ? 'Carregando catálogo...'
                : `${displayedProducts.length} de ${products?.length ?? 0} produtos`}
            </p>
          </div>
          <Link href="/products" className="btn btn-secondary shrink-0 self-start">
            Ver todos
          </Link>
        </div>

        {isError ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700"
          >
            <p className="font-semibold">Não foi possível carregar os produtos</p>
            <p className="mt-1 text-sm">{error?.message ?? 'Tente novamente em instantes.'}</p>
          </div>
        ) : isLoading ? (
          <ProductsSkeleton />
        ) : displayedProducts.length === 0 ? (
          <EmptyState
            title={searchQuery ? 'Nenhum resultado' : 'Catálogo vazio'}
            description={
              searchQuery
                ? `Não encontramos produtos para "${searchQuery}". Tente outro termo.`
                : 'Ainda não há produtos cadastrados. Volte em breve!'
            }
            action={
              searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="btn btn-primary"
                >
                  Limpar busca
                </button>
              ) : undefined
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function SearchIcon(): React.ReactNode {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
      aria-hidden
    >
      <circle cx="11" cy="11" r="8" />
      <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
    </svg>
  );
}
