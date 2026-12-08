import { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { CURRENCIES } from '../data/products';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [currency, setCurrency] = useState(CURRENCIES[0]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [cursorVariant, setCursorVariant] = useState('default'); // 'default' | 'view' | 'read'

  const addToCart = useCallback((product, personalization = '') => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.personalization === personalization
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          qty: updated[existingIndex].qty + 1,
        };
        return updated;
      }
      return [...prev, { product, qty: 1, personalization }];
    });
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const updateQty = useCallback((index, delta) => {
    setCart((prev) =>
      prev
        .map((item, i) =>
          i === index ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const cartSubtotalUSD = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + item.product.priceUSD * item.qty,
        0
      ),
    [cart]
  );

  const value = useMemo(
    () => ({
      currency,
      setCurrency,
      cart,
      addToCart,
      removeFromCart,
      updateQty,
      cartCount,
      cartSubtotalUSD,
      isCartOpen,
      setIsCartOpen,
      isSearchOpen,
      setIsSearchOpen,
      cursorVariant,
      setCursorVariant,
    }),
    [
      currency,
      cart,
      addToCart,
      removeFromCart,
      updateQty,
      cartCount,
      cartSubtotalUSD,
      isCartOpen,
      isSearchOpen,
      cursorVariant,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
