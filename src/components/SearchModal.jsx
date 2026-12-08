import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { PRODUCTS, formatPrice } from '../data/products';
import { useStore } from '../context/StoreContext';
import './Overlays.css';

export default function SearchModal() {
  const { lang, t, isSearchOpen, setIsSearchOpen, currency } = useStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    if (isSearchOpen) {
      window.addEventListener('keydown', onKey);
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setIsSearchOpen]);

  const filtered = query.trim()
    ? PRODUCTS.filter((p) => {
        const q = query.toLowerCase();
        return (
          p.name[lang].toLowerCase().includes(q) ||
          p.name.en.toLowerCase().includes(q) ||
          p.name.sq.toLowerCase().includes(q) ||
          p.category[lang].toLowerCase().includes(q)
        );
      })
    : PRODUCTS.slice(0, 5);

  const handleSelect = (slug) => {
    setIsSearchOpen(false);
    setQuery('');
    navigate(`/shop/${slug}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          className="overlay-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsSearchOpen(false)}
        >
          <motion.div
            className="search-modal"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
          >
            <div className="search-modal__input-row">
              <Search size={18} />
              <input
                id="search-modal-input"
                name="search"
                type="text"
                className="search-modal__input"
                placeholder={t.overlays.searchPlaceholder}
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setIsSearchOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="search-modal__results">
              {filtered.length === 0 ? (
                <div className="search-modal__empty">
                  {t.overlays.noResults} &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((product) => (
                  <button
                    type="button"
                    key={product.id}
                    className="search-modal__item"
                    onClick={() => handleSelect(product.slug)}
                  >
                    <img
                      src={product.image}
                      alt={product.name[lang]}
                      className="search-modal__thumb"
                    />
                    <div
                      className="search-modal__meta"
                      style={{ textAlign: 'left' }}
                    >
                      <div className="search-modal__name">
                        {product.name[lang]}
                      </div>
                      <div className="search-modal__cat">
                        {product.category[lang]}
                      </div>
                    </div>
                    <div className="search-modal__price">
                      {formatPrice(product.priceEUR, currency)}
                    </div>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
