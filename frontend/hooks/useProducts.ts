'use client';

import { useQuery } from '@tanstack/react-query';
import { productsApi } from '@/lib/api-client';
import { Product } from '@/types';

export function useProducts() {
  return useQuery<Product[], Error>({
    queryKey: ['products'],
    queryFn: productsApi.getAll,
    staleTime: 1000 * 60 * 5, // 5 minutos
    gcTime: 1000 * 60 * 10, // 10 minutos
  });
}

export function useProduct(id: string) {
  return useQuery<Product, Error>({
    queryKey: ['products', id],
    queryFn: () => productsApi.getOne(id),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });
}
