import { createContext, ReactNode, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { CartItemType, Product } from '../types';

interface CartContextValue {
  cartItems: CartItemType[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getItemQuantity: (productId: number) => number;
  itemCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = 'northstar-cart';

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps): JSX.Element {
  const [cartItems, setCartItems] = useLocalStorage<CartItemType[]>(STORAGE_KEY, []);

  function addToCart(product: Product): void {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [
        ...currentItems,
        {
          id: product.id,
          title: product.title,
          image: product.images[0],
          price: product.price,
          quantity: 1,
          category: product.category,
          brand: product.brand,
          discount: product.discount
        }
      ];
    });
  }

  function removeFromCart(productId: number): void {
    setCartItems((currentItems) => currentItems.filter((item) => item.id !== productId));
  }

  function updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((currentItems) =>
      currentItems.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  }

  function clearCart(): void {
    setCartItems([]);
  }

  function getItemQuantity(productId: number): number {
    return cartItems.find((item) => item.id === productId)?.quantity ?? 0;
  }

  const itemCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems]
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getItemQuantity,
        itemCount,
        subtotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }

  return context;
}
