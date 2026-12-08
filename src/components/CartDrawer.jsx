import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { formatPrice } from '../data/products';
import { useStore } from '../context/StoreContext';
import './Overlays.css';

export default function CartDrawer() {
  const {
    lang,
    t,
    cart,
    cartSubtotalEUR,
    currency,
    isCartOpen,
    setIsCartOpen,
    updateQty,
    removeFromCart,
  } = useStore();
  const [checkedOut, setCheckedOut] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    if (isCartOpen) {
      window.addEventListener('keydown', onKey);
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [isCartOpen, setIsCartOpen]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          className="cart-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartOpen(false)}
        >
          <motion.aside
            className="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{
              type: 'tween',
              duration: 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Shopping cart"
          >
            <div className="cart-drawer__header">
              <span className="cart-drawer__title">{t.overlays.yourCart}</span>
              <button
                type="button"
                aria-label="Close cart"
                onClick={() => setIsCartOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="cart-drawer__empty">
                <p>{t.overlays.emptyCart}</p>
                <button
                  type="button"
                  className="btn-solid-black"
                  style={{ maxWidth: 220 }}
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/shop');
                  }}
                >
                  {t.overlays.shopCollection}
                </button>
              </div>
            ) : (
              <>
                <div className="cart-drawer__body">
                  {cart.map((item, idx) => (
                    <div
                      className="cart-drawer__item"
                      key={`${item.product.id}-${item.personalization}`}
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name[lang]}
                        className="cart-drawer__img"
                      />
                      <div className="cart-drawer__info">
                        <div className="cart-drawer__top">
                          <div>
                            <div className="cart-drawer__name">
                              {item.product.name[lang]}
                            </div>
                            {item.personalization && (
                              <div className="cart-drawer__pers">
                                {t.overlays.notePrefix}: {item.personalization}
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${item.product.name[lang]}`}
                            onClick={() => removeFromCart(idx)}
                          >
                            <X size={15} />
                          </button>
                        </div>

                        <div className="cart-drawer__bottom">
                          <div className="cart-drawer__qty">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => updateQty(idx, -1)}
                            >
                              −
                            </button>
                            <span>{item.qty}</span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => updateQty(idx, 1)}
                            >
                              +
                            </button>
                          </div>
                          <span style={{ fontSize: 13, fontWeight: 500 }}>
                            {formatPrice(
                              item.product.priceEUR * item.qty,
                              currency
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-drawer__footer">
                  <div className="cart-drawer__subtotal">
                    <span>{t.overlays.subtotal}</span>
                    <span>{formatPrice(cartSubtotalEUR, currency)}</span>
                  </div>
                  <button
                    type="button"
                    className="btn-solid-black"
                    onClick={() => setCheckedOut(true)}
                  >
                    {checkedOut ? t.overlays.orderSent : t.overlays.checkout}
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
