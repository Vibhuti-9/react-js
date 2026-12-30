import { useCallback, useMemo, useState } from 'react';
import WishlistContext from './wishlistContextState';

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('wishlist') || '[]'));
  const persist = useCallback((next) => {
    setItems(next);
    localStorage.setItem('wishlist', JSON.stringify(next));
  }, []);
  const toggle = useCallback((product) => {
    const exists = items.some((item) => item._id === product._id);
    persist(exists ? items.filter((item) => item._id !== product._id) : [...items, product]);
  }, [items, persist]);
  const isWishlisted = useCallback((id) => items.some((item) => item._id === id), [items]);
  const value = useMemo(() => ({ items, toggle, isWishlisted }), [items, toggle, isWishlisted]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}