'use client';

import { useMutation } from '@tanstack/react-query';
import { ordersApi } from '@/lib/api-client';
import { CheckoutPayload, Order } from '@/types';

interface UseCheckoutOptions {
  onSuccess?: (data: Order) => void;
  onError?: (error: Error) => void;
}

export function useCheckout(options?: UseCheckoutOptions) {
  return useMutation<Order, Error, CheckoutPayload>({
    mutationFn: ordersApi.checkout,
    onSuccess: options?.onSuccess,
    onError: options?.onError,
  });
}
