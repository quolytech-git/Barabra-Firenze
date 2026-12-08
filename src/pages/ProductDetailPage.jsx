import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, formatPrice } from '../data/products';
import { useStore } from '../context/StoreContext';
import './Pages.css';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { currency, addToCart } = useStore();
  const product = PRODUCTS.find((p) => p.slug === slug);

  const [activeImage, setActiveImage] = useState(0);
  const [showPersonalize, setShowPersonalize] = useState(false);
  const [monogram, setMonogram] = useState('');

  useEffect(() => {
    setActiveImage(0);
    setShowPersonalize(false);
    setMonogram('');
    window.scrollTo(0, 0);
  }, [slug]);

  if (!product) {
    return (
      <main className="not-found">
        <h1>404</h1>
        <p>Piece not found.</p>
        <Link to="/shop" className="btn-solid-black" style={{ maxWidth: 220 }}>
          BACK TO SHOP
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
            <img src={gallery[activeImage]} alt={product.name} />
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
          <span className="pdp__category">{product.category}</span>
          <h1 className="pdp__title">{product.name}</h1>
          <div className="pdp__price">
            {formatPrice(product.priceUSD, currency)}
          </div>
          <p className="pdp__tagline">{product.tagline}</p>

          <div className="pdp__actions">
            <button
              type="button"
              className="btn-solid-black"
              onClick={() => addToCart(product, monogram.trim())}
            >
              ADD TO CART
            </button>
            <button
              type="button"
              className="btn-outline-black"
              onClick={() => setShowPersonalize((v) => !v)}
            >
              PERSONALIZE
            </button>

            {showPersonalize && (
              <input
                type="text"
                maxLength={4}
                placeholder="Enter up to 4 monogram initials (optional)"
                className="pdp__personalize-input"
                value={monogram}
                onChange={(e) => setMonogram(e.target.value.toUpperCase())}
              />
            )}
          </div>

          <ul className="pdp__bullets">
            {product.details.map((detail, idx) => (
              <li key={idx}>{detail}</li>
            ))}
          </ul>

          <p className="pdp__desc">{product.description}</p>

          <div className="pdp__guarantees">
            <div className="pdp__guarantee">HASSLE-FREE RETURNS</div>
            <div className="pdp__guarantee">GENUINE PRODUCT GUARANTEED</div>
            <div className="pdp__guarantee">FREE SHIPPING</div>
            <div className="pdp__guarantee">LOWEST PRICES GUARANTEED!</div>
          </div>
        </div>
      </div>
    </main>
  );
}
