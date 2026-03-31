import { createContext, ReactNode, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface WishlistContextValue {
  wishlistIds: number[];
  toggleWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
  clearWishlist: () => void;
  wishlistCount: number;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(undefined);

const STORAGE_KEY = 'northstar-wishlist';

interface WishlistProviderProps {
  children: ReactNode;
}

export function WishlistProvider({ children }: WishlistProviderProps): JSX.Element {
  const [wishlistIds, setWishlistIds] = useLocalStorage<number[]>(STORAGE_KEY, []);

  function toggleWishlist(productId: number): void {
    setWishlistIds((currentIds) =>
      currentIds.includes(productId)
        ? currentIds.filter((id) => id !== productId)
        : [...currentIds, productId]
    );
  }

  function isWishlisted(productId: number): boolean {
    return wishlistIds.includes(productId);
  }

  function clearWishlist(): void {
    setWishlistIds([]);
  }

  const wishlistCount = useMemo(() => wishlistIds.length, [wishlistIds]);

  return (
    <WishlistContext.Provider
      value={{ wishlistIds, toggleWishlist, isWishlisted, clearWishlist, wishlistCount }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist(): WishlistContextValue {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }

  return context;
}
