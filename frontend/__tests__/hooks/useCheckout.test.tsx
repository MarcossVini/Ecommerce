import { renderHook, act, waitFor } from '@testing-library/react';
import { useCheckout } from '@/hooks/useCheckout';
import { ordersApi } from '@/lib/api-client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

jest.mock('@/lib/api-client');
const mockedOrdersApi = ordersApi as jest.Mocked<typeof ordersApi>;

describe('useCheckout', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize with idle state', () => {
    const queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
      },
    });

    const wrapper = ({ children }: any) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    const { result } = renderHook(() => useCheckout(), { wrapper });

    expect(result.current.isPending).toBe(false);
  });

  it('should call checkout API on mutation', async () => {
    const mockOrder = {
      id: 'order-1',
      customerEmail: 'test@example.com',
      totalAmount: 199.98,
      status: 'pending' as const,
      createdAt: '2024-01-01',
    };

    mockedOrdersApi.checkout.mockResolvedValue(mockOrder);

    const queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
      },
    });

    const wrapper = ({ children }: any) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    const { result } = renderHook(() => useCheckout(), { wrapper });

    const checkoutPayload = {
      customerEmail: 'test@example.com',
      items: [
        {
          productId: '1',
          quantity: 2,
          unitPrice: 99.99,
        },
      ],
    };

    await act(async () => {
      result.current.mutate(checkoutPayload);
    });

    await waitFor(() => {
      expect(mockedOrdersApi.checkout).toHaveBeenCalled();
      const call = mockedOrdersApi.checkout.mock.calls[0][0];
      expect(call.customerEmail).toBe(checkoutPayload.customerEmail);
      expect(call.items).toEqual(checkoutPayload.items);
    });
  });

  it('should call onSuccess callback when checkout succeeds', async () => {
    const mockOrder = {
      id: 'order-1',
      customerEmail: 'test@example.com',
      totalAmount: 199.98,
      status: 'pending' as const,
      createdAt: '2024-01-01',
    };

    mockedOrdersApi.checkout.mockResolvedValue(mockOrder);

    const onSuccess = jest.fn();
    const queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
      },
    });

    const wrapper = ({ children }: any) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    const { result } = renderHook(() => useCheckout({ onSuccess }), { wrapper });

    const checkoutPayload = {
      customerEmail: 'test@example.com',
      items: [
        {
          productId: '1',
          quantity: 2,
          unitPrice: 99.99,
        },
      ],
    };

    await act(async () => {
      result.current.mutate(checkoutPayload);
    });

    await waitFor(() => {
      expect(onSuccess).toHaveBeenCalled();
      const successCall = onSuccess.mock.calls[0][0];
      expect(successCall.id).toBe(mockOrder.id);
      expect(successCall.customerEmail).toBe(mockOrder.customerEmail);
    });
  });

  it('should call onError callback when checkout fails', async () => {
    const error = new Error('Checkout failed');
    mockedOrdersApi.checkout.mockRejectedValue(error);

    const onError = jest.fn();
    const queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
      },
    });

    const wrapper = ({ children }: any) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    const { result } = renderHook(() => useCheckout({ onError }), { wrapper });

    const checkoutPayload = {
      customerEmail: 'test@example.com',
      items: [
        {
          productId: '1',
          quantity: 2,
          unitPrice: 99.99,
        },
      ],
    };

    await act(async () => {
      result.current.mutate(checkoutPayload);
    });

    await waitFor(() => {
      expect(onError).toHaveBeenCalled();
    });
  });

  it('should handle multiple items in checkout', async () => {
    const mockOrder = {
      id: 'order-1',
      customerEmail: 'test@example.com',
      totalAmount: 499.95,
      status: 'pending' as const,
      createdAt: '2024-01-01',
    };

    mockedOrdersApi.checkout.mockResolvedValue(mockOrder);

    const queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
      },
    });

    const wrapper = ({ children }: any) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    const { result } = renderHook(() => useCheckout(), { wrapper });

    const checkoutPayload = {
      customerEmail: 'test@example.com',
      items: [
        {
          productId: 'prod-1',
          quantity: 3,
          unitPrice: 99.99,
        },
        {
          productId: 'prod-2',
          quantity: 2,
          unitPrice: 99.98,
        },
      ],
    };

    await act(async () => {
      result.current.mutate(checkoutPayload);
    });

    await waitFor(() => {
      expect(mockedOrdersApi.checkout).toHaveBeenCalledWith(
        expect.objectContaining(checkoutPayload)
      );
    });
  });
});
