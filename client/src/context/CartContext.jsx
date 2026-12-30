import { useCallback, useMemo, useState } from 'react';
import CartContext from './cartContextState';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'));
  const persist = useCallback((next) => {
    setItems(next);
    localStorage.setItem('cart', JSON.stringify(next));
  }, []);
  const addItem = useCallback((product, quantity = 1, size = 'M', color = 'Classic') => {
    const existing = items.find((item) => item._id === product._id && item.size === size);
    const next = existing
      ? items.map((item) => item._id === product._id && item.size === size ? { ...item, quantity: item.quantity + quantity } : item)
      : [...items, { ...product, quantity, size, color }];
    persist(next);
  }, [items, persist]);
  const removeItem = useCallback((id, size) => persist(items.filter((item) => !(item._id === id && item.size === size))), [items, persist]);
  const updateQuantity = useCallback((id, size, quantity) => persist(items.map((item) =>
    item._id === id && item.size === size ? { ...item, quantity: Math.max(1, quantity) } : item)), [items, persist]);
  const clearCart = useCallback(() => persist([]), [persist]);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value = useMemo(() => ({ items, count, subtotal, addItem, removeItem, updateQuantity, clearCart }), [items, count, subtotal, addItem, removeItem, updateQuantity, clearCart]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}