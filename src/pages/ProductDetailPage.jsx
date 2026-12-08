import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, formatPrice } from '../data/products';
import { useStore } from '../context/StoreContext';
import './Pages.css';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { lang, t, currency, addToCart } = useStore();
  const product = PRODUCTS.find((p) => p.slug === slug);

  const [activeImage, setActiveImage] = useState(0);
  const [showPersonalize, setShowPersonalize] = useState(false);
  const [note, setNote] = useState('');
  const [notifyContact, setNotifyContact] = useState('');
  const [notifySent, setNotifySent] = useState(false);

  useEffect(() => {
    setActiveImage(0);
    setShowPersonalize(false);
    setNote('');
    setNotifyContact('');
    setNotifySent(false);
    window.scrollTo(0, 0);
  }, [slug]);

  if (!product) {
    return (
      <main className="not-found">
        <h1>404</h1>
        <p>{t.pdp.notFoundTitle}</p>
        <Link to="/shop" className="btn-solid-black" style={{ maxWidth: 220 }}>
          {t.pdp.backToShop}
        </Link>
      </main>
    );
  }

  const gallery =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.image, product.hoverImage].filter(Boolean);

  return (
    <main className="pdp container-pad">
      <div className="pdp__split">
        <div className="pdp__gallery">
          <div className="pdp__main-media">
            <img src={gallery[activeImage]} alt={product.name[lang]} />
          </div>
          {gallery.length > 1 && (
            <div className="pdp__thumbs">
              {gallery.map((imgUrl, idx) => (
                <button
                  type="button"
                  key={idx}
                  className={`pdp__thumb ${
                    activeImage === idx ? 'pdp__thumb--active' : ''
                  }`}
                  onClick={() => setActiveImage(idx)}
                  aria-label={`View image ${idx + 1}`}
                >
                  <img src={imgUrl} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pdp__info">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="pdp__category">{product.category[lang]}</span>
            {product.inStock === false && (
              <span className="pdp__sold-out-pill">{t.soldOut}</span>
            )}
          </div>
          <h1 className="pdp__title">{product.name[lang]}</h1>
          <div className="pdp__price">
            {formatPrice(product.priceEUR, currency)}
          </div>
          <p className="pdp__tagline">{product.tagline[lang]}</p>

          {product.inStock === false ? (
            <form
              className="pdp__actions"
              onSubmit={(e) => {
                e.preventDefault();
                if (notifyContact.trim()) setNotifySent(true);
              }}
            >
              <input
                id="pdp-notify"
                name="notify"
                type="text"
                required
                placeholder={t.notifyPlaceholder}
                className="pdp__personalize-input"
                value={notifyContact}
                onChange={(e) => setNotifyContact(e.target.value)}
              />
              <button type="submit" className="btn-solid-black">
                {notifySent ? t.notifySent : t.notifyBtn}
              </button>
            </form>
          ) : (
            <div className="pdp__actions">
              <button
                type="button"
                className="btn-solid-black"
                onClick={() => addToCart(product, note.trim())}
              >
                {t.pdp.addToCart}
              </button>
              <button
                type="button"
                className="btn-outline-black"
                onClick={() => setShowPersonalize((v) => !v)}
              >
                {t.pdp.personalize}
              </button>

              {showPersonalize && (
                <input
                  id="pdp-note"
                  name="personalization"
                  type="text"
                  maxLength={40}
                  placeholder={t.pdp.notePlaceholder}
                  className="pdp__personalize-input"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              )}
            </div>
          )}

          <ul className="pdp__bullets">
            {product.details[lang].map((detail, idx) => (
              <li key={idx}>{detail}</li>
            ))}
          </ul>

          <p className="pdp__desc">{product.description[lang]}</p>

          <div className="pdp__guarantees">
            {t.pdp.guarantees.map((g, idx) => (
              <div className="pdp__guarantee" key={idx}>
                {g}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
