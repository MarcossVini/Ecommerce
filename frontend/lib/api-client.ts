import axios, { AxiosError } from 'axios';
import { Product, Order, CheckoutPayload } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (process.env.NODE_ENV === 'development') {
      console.error('API Error:', error.response?.status, error.message);
      console.error('API Response body:', JSON.stringify(error.response?.data));
    }
    return Promise.reject(error);
  }
);

export const productsApi = {
  getAll: async (): Promise<Product[]> => {
    const response = await apiClient.get<Product[]>('/products');
    return response.data.map((p) => ({ ...p, price: Number(p.price) }));
  },
  getOne: async (id: string): Promise<Product> => {
    const response = await apiClient.get<Product>(`/products/${id}`);
    return response.data;
  },
};

export const ordersApi = {
  checkout: async (payload: CheckoutPayload): Promise<Order> => {
    const response = await apiClient.post<Order>('/checkout', {
      customerEmail: payload.customerEmail,
      orderItems: payload.items.map((item) => ({
        ...item,
        unitPrice: Number(item.unitPrice),
      })),
    });
    return response.data;
  },
};

export default apiClient;
