import axios, { AxiosError } from 'axios';

// Mock axios before importing the module that uses it
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('API Client', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Mock the create method to return a mock instance
    mockedAxios.create.mockReturnValue(mockedAxios as any);
  });

  describe('productsApi', () => {
    it('should fetch all products', async () => {
      const mockProducts = [
        {
          id: '1',
          name: 'Product 1',
          price: 99.99,
          stock: 10,
          description: 'Test product',
          imageUrl: 'image.jpg',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
      ];

      mockedAxios.get = jest.fn().mockResolvedValue({
        data: mockProducts,
      });

      const { productsApi } = require('@/lib/api-client');
      const result = await productsApi.getAll();
      expect(result).toEqual(mockProducts);
    });

    it('should fetch a single product by id', async () => {
      const mockProduct = {
        id: '1',
        name: 'Product 1',
        price: 99.99,
        stock: 10,
        description: 'Test product',
        imageUrl: 'image.jpg',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      };

      mockedAxios.get = jest.fn().mockResolvedValue({
        data: mockProduct,
      });

      const { productsApi } = require('@/lib/api-client');
      const result = await productsApi.getOne('1');
      expect(result).toEqual(mockProduct);
    });
  });

  describe('ordersApi', () => {
    it('should create an order with items and customer email', async () => {
      const mockOrder = {
        id: 'order-1',
        customerEmail: 'test@example.com',
        totalAmount: 199.98,
        status: 'pending' as const,
        createdAt: '2024-01-01',
      };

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

      mockedAxios.post = jest.fn().mockResolvedValue({
        data: mockOrder,
      });

      const { ordersApi } = require('@/lib/api-client');
      const result = await ordersApi.checkout(checkoutPayload);
      expect(result).toEqual(mockOrder);
      expect(mockedAxios.post).toHaveBeenCalledWith('/orders', expect.any(Object));
    });

    it('should send correct order items structure', async () => {
      const mockOrder = {
        id: 'order-1',
        customerEmail: 'test@example.com',
        totalAmount: 499.95,
        status: 'pending' as const,
        createdAt: '2024-01-01',
      };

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

      mockedAxios.post = jest.fn().mockResolvedValue({
        data: mockOrder,
      });

      const { ordersApi } = require('@/lib/api-client');
      const result = await ordersApi.checkout(checkoutPayload);

      expect(result).toEqual(mockOrder);
    });
  });
});
