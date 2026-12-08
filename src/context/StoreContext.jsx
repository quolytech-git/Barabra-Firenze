import { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { CURRENCIES } from '../data/products';
import { TRANSLATIONS } from '../data/translations';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [lang, setLang] = useState('en'); // 'en' | 'sq'
  const [currency, setCurrency] = useState(CURRENCIES[0]); // ALL L default
  const [cart, setCart] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [cursorVariant, setCursorVariant] = useState('default'); // 'default' | 'view' | 'read'

  const t = useMemo(() => TRANSLATIONS[lang] || TRANSLATIONS.en, [lang]);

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

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const cartSubtotalEUR = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + item.product.priceEUR * item.qty,
        0
      ),
    [cart]
  );

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t,
      currency,
      setCurrency,
      cart,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      lastOrder,
      setLastOrder,
      cartCount,
      cartSubtotalEUR,
      isCartOpen,
      setIsCartOpen,
      isSearchOpen,
      setIsSearchOpen,
      cursorVariant,
      setCursorVariant,
    }),
    [
      lang,
      t,
      currency,
      cart,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      lastOrder,
      setLastOrder,
      cartCount,
      cartSubtotalEUR,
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
