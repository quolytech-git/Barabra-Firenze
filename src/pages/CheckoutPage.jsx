import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { formatPrice } from '../data/products';
import { useStore } from '../context/StoreContext';
import './Pages.css';

const CITIES = [
  'Tiranë',
  'Durrës',
  'Vlorë',
  'Shkodër',
  'Elbasan',
  'Korçë',
  'Fier',
  'Berat',
  'Other / Tjetër',
];

export default function CheckoutPage() {
  const {
    lang,
    t,
    cart,
    cartSubtotalEUR,
    currency,
    clearCart,
    setLastOrder,
  } = useStore();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(CITIES[0]);
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash'); // 'cash' | 'bank'

  if (cart.length === 0) {
    return (
      <main className="not-found">
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
          {t.checkout.title}
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>{t.checkout.empty}</p>
        <Link to="/shop" className="btn-solid-black" style={{ maxWidth: 240 }}>
          {t.checkout.backToShop}
        </Link>
      </main>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const orderRef = `BF-${Math.floor(1000 + Math.random() * 9000)}`;
    setLastOrder({
      orderRef,
      name,
      phone,
      city,
      address,
      note,
      paymentMethod,
      totalFormatted: formatPrice(cartSubtotalEUR, currency),
      itemCount: cart.reduce((sum, i) => sum + i.qty, 0),
    });
    clearCart();
    navigate('/order-confirmed');
  };

  return (
    <main className="checkout-page container-pad">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="checkout-header">
          <h1 className="pdp__title">{t.checkout.title}</h1>
          <span className="checkout-badge">{t.checkout.stepBadge}</span>
        </div>

        <form className="checkout-grid" onSubmit={handleSubmit}>
          <div className="checkout-form-col">
            <h2 className="checkout-subheading">
              {t.checkout.shippingHeading}
            </h2>

            <div className="contact-field">
              <label htmlFor="chk-name">{t.checkout.nameLabel}</label>
              <input
                id="chk-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Arta Krasniqi"
              />
            </div>

            <div className="checkout-row-2">
              <div className="contact-field">
                <label htmlFor="chk-phone">{t.checkout.phoneLabel}</label>
                <input
                  id="chk-phone"
                  name="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+355 67 ..."
                />
              </div>

              <div className="contact-field">
                <label htmlFor="chk-city">{t.checkout.cityLabel}</label>
                <select
                  id="chk-city"
                  name="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="chk-address">{t.checkout.addressLabel}</label>
              <input
                id="chk-address"
                name="address"
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Rruga Hoxha Tahsim..."
              />
            </div>

            <div className="contact-field">
              <label htmlFor="chk-note">{t.checkout.noteLabel}</label>
              <input
                id="chk-note"
                name="note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Size M / call before delivery"
              />
            </div>

            <h2 className="checkout-subheading" style={{ marginTop: 12 }}>
              {t.checkout.paymentHeading}
            </h2>

            <div className="checkout-payments">
              <button
                type="button"
                className={`checkout-pay-card ${
                  paymentMethod === 'cash' ? 'checkout-pay-card--active' : ''
                }`}
                onClick={() => setPaymentMethod('cash')}
              >
                <div className="checkout-pay-card__title">
                  {t.checkout.cashTitle}
                </div>
                <div className="checkout-pay-card__desc">
                  {t.checkout.cashDesc}
                </div>
              </button>

              <button
                type="button"
                className={`checkout-pay-card ${
                  paymentMethod === 'bank' ? 'checkout-pay-card--active' : ''
                }`}
                onClick={() => setPaymentMethod('bank')}
              >
                <div className="checkout-pay-card__title">
                  {t.checkout.bankTitle}
                </div>
                <div className="checkout-pay-card__desc">
                  {t.checkout.bankDesc}
                </div>
              </button>
            </div>
          </div>

          <aside className="checkout-summary">
            <h2 className="checkout-subheading">
              {t.checkout.summaryHeading}
            </h2>

            <div className="checkout-summary__items">
              {cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.personalization}`}
                  className="checkout-summary__item"
                >
                  <img src={item.product.image} alt={item.product.name[lang]} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>
                      {item.product.name[lang]} × {item.qty}
                    </div>
                    {item.personalization && (
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                        {item.personalization}
                      </div>
                    )}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>
                    {formatPrice(item.product.priceEUR * item.qty, currency)}
                  </div>
                </div>
              ))}
            </div>

            <div className="checkout-summary__totals">
              <div className="checkout-summary__line">
                <span>{t.checkout.deliveryFee}</span>
                <span>{t.checkout.deliveryVal}</span>
              </div>
              <div className="checkout-summary__line checkout-summary__line--total">
                <span>{t.checkout.total}</span>
                <span>{formatPrice(cartSubtotalEUR, currency)}</span>
              </div>
            </div>

            <button type="submit" className="btn-solid-black">
              {t.checkout.confirmBtn}
            </button>
          </aside>
        </form>
      </motion.div>
    </main>
  );
}
