import { renderHook, act } from '@testing-library/react';
import { CartProvider, CartContext } from '@/context/CartContext';
import { useCart } from '@/context/useCartContext';
import { ReactNode } from 'react';

const wrapper = ({ children }: { children: ReactNode }) => (
  <CartProvider>{children}</CartProvider>
);

describe('CartContext', () => {
  describe('addItem', () => {
    it('should add a new item to the cart', () => {
      const { result } = renderHook(() => useCart(), { wrapper });

      const newItem = {
        id: 'item-1',
        productId: 'prod-1',
        name: 'Test Product',
        price: 99.99,
        quantity: 1,
      };

      act(() => {
        result.current.addItem(newItem);
      });

      expect(result.current.cart.items).toHaveLength(1);
      expect(result.current.cart.items[0]).toEqual(newItem);
    });

    it('should increment quantity if item already exists', () => {
      const { result } = renderHook(() => useCart(), { wrapper });

      const item1 = {
        id: 'item-1',
        productId: 'prod-1',
        name: 'Test Product',
        price: 99.99,
        quantity: 1,
      };

      const item2 = {
        id: 'item-2',
        productId: 'prod-1',
        name: 'Test Product',
        price: 99.99,
        quantity: 2,
      };

      act(() => {
        result.current.addItem(item1);
      });

      act(() => {
        result.current.addItem(item2);
      });

      expect(result.current.cart.items).toHaveLength(1);
      expect(result.current.cart.items[0].quantity).toBe(3);
    });

    it('should calculate total amount correctly after adding items', () => {
      const { result } = renderHook(() => useCart(), { wrapper });

      act(() => {
        result.current.addItem({
          id: 'item-1',
          productId: 'prod-1',
          name: 'Product 1',
          price: 50,
          quantity: 1,
        });
      });

      act(() => {
        result.current.addItem({
          id: 'item-2',
          productId: 'prod-2',
          name: 'Product 2',
          price: 75,
          quantity: 1,
        });
      });

      expect(result.current.cart.total).toBe(125);
    });
  });

  describe('updateQuantity', () => {
    it('should update item quantity', () => {
      const { result } = renderHook(() => useCart(), { wrapper });

      act(() => {
        result.current.addItem({
          id: 'item-1',
          productId: 'prod-1',
          name: 'Test Product',
          price: 99.99,
          quantity: 1,
        });
      });

      act(() => {
        result.current.updateQuantity('prod-1', 5);
      });

      expect(result.current.cart.items[0].quantity).toBe(5);
    });

    it('should remove item if quantity is set to 0 or less', () => {
      const { result } = renderHook(() => useCart(), { wrapper });

      act(() => {
        result.current.addItem({
          id: 'item-1',
          productId: 'prod-1',
          name: 'Test Product',
          price: 99.99,
          quantity: 1,
        });
      });

      act(() => {
        result.current.updateQuantity('prod-1', 0);
      });

      expect(result.current.cart.items).toHaveLength(0);
      expect(result.current.cart.total).toBe(0);
    });

    it('should update total after quantity change', () => {
      const { result } = renderHook(() => useCart(), { wrapper });

      act(() => {
        result.current.addItem({
          id: 'item-1',
          productId: 'prod-1',
          name: 'Test Product',
          price: 100,
          quantity: 1,
        });
      });

      expect(result.current.cart.total).toBe(100);

      act(() => {
        result.current.updateQuantity('prod-1', 3);
      });

      expect(result.current.cart.total).toBe(300);
    });
  });

  describe('removeItem', () => {
    it('should remove item from cart', () => {
      const { result } = renderHook(() => useCart(), { wrapper });

      act(() => {
        result.current.addItem({
          id: 'item-1',
          productId: 'prod-1',
          name: 'Test Product',
          price: 99.99,
          quantity: 1,
        });
      });

      act(() => {
        result.current.removeItem('prod-1');
      });

      expect(result.current.cart.items).toHaveLength(0);
    });

    it('should update total after removing item', () => {
      const { result } = renderHook(() => useCart(), { wrapper });

      act(() => {
        result.current.addItem({
          id: 'item-1',
          productId: 'prod-1',
          name: 'Product 1',
          price: 50,
          quantity: 1,
        });
      });

      act(() => {
        result.current.addItem({
          id: 'item-2',
          productId: 'prod-2',
          name: 'Product 2',
          price: 75,
          quantity: 1,
        });
      });

      expect(result.current.cart.total).toBe(125);

      act(() => {
        result.current.removeItem('prod-1');
      });

      expect(result.current.cart.items).toHaveLength(1);
      expect(result.current.cart.total).toBe(75);
    });
  });

  describe('clearCart', () => {
    it('should clear all items from cart', () => {
      const { result } = renderHook(() => useCart(), { wrapper });

      act(() => {
        result.current.addItem({
          id: 'item-1',
          productId: 'prod-1',
          name: 'Product 1',
          price: 50,
          quantity: 1,
        });
      });

      act(() => {
        result.current.addItem({
          id: 'item-2',
          productId: 'prod-2',
          name: 'Product 2',
          price: 75,
          quantity: 1,
        });
      });

      expect(result.current.cart.items).toHaveLength(2);
      expect(result.current.cart.total).toBe(125);

      act(() => {
        result.current.clearCart();
      });

      expect(result.current.cart.items).toHaveLength(0);
      expect(result.current.cart.total).toBe(0);
    });
  });

  describe('cart total calculation', () => {
    it('should calculate correct total for multiple items', () => {
      const { result } = renderHook(() => useCart(), { wrapper });

      act(() => {
        result.current.addItem({
          id: 'item-1',
          productId: 'prod-1',
          name: 'Product 1',
          price: 29.99,
          quantity: 2,
        });
      });

      act(() => {
        result.current.addItem({
          id: 'item-2',
          productId: 'prod-2',
          name: 'Product 2',
          price: 49.99,
          quantity: 1,
        });
      });

      const expectedTotal = 29.99 * 2 + 49.99 * 1;
      expect(result.current.cart.total).toBeCloseTo(expectedTotal, 2);
    });
  });
});
