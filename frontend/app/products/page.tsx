'use client';

import { ProductCard } from '@/components/ProductCard';
import { ProductsSkeleton } from '@/components/ProductsSkeleton';
import { EmptyState } from '@/components/EmptyState';
import { useProducts } from '@/hooks';

export default function ProductsPage(): React.ReactNode {
  const { data: products, isLoading, isError, error } = useProducts();

  return (
    <div className="space-y-8 animate-fade-in">
      <header>
        <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
          Todos os produtos
        </h1>
        <p className="mt-2 max-w-xl text-slate-600">
          Explore o catálogo completo. Clique em adicionar e acompanhe tudo no carrinho ao lado.
        </p>
      </header>

      {isError ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700"
        >
          <p className="font-semibold">Erro ao carregar produtos</p>
          <p className="mt-1 text-sm">{error?.message ?? 'Verifique se a API está online.'}</p>
        </div>
      ) : isLoading ? (
        <ProductsSkeleton />
      ) : !products || products.length === 0 ? (
        <EmptyState
          title="Nenhum produto disponível"
          description="O catálogo está vazio no momento. Cadastre produtos pela API ou volte mais tarde."
        />
      ) : (
        <>
          <p className="text-sm font-medium text-slate-500">
            {products.length} produto{products.length !== 1 ? 's' : ''} encontrado
            {products.length !== 1 ? 's' : ''}
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
