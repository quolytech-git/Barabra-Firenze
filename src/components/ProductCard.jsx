import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { formatPrice } from '../data/products';
import { useStore } from '../context/StoreContext';
import './ProductCard.css';

export default function ProductCard({ product, index = 0 }) {
  const { lang, t, currency } = useStore();
  const isOutOfStock = product.inStock === false;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        to={`/shop/${product.slug}`}
        className={`product-card ${isOutOfStock ? 'product-card--sold-out' : ''}`}
        data-cursor="view"
      >
        {isOutOfStock && (
          <span className="product-card__badge">{t.soldOut}</span>
        )}
        <div className="product-card__media">
          <img
            src={product.image}
            alt={product.name[lang]}
            loading="lazy"
            className="product-card__img product-card__img--primary"
          />
          <img
            src={product.hoverImage || product.image}
            alt={`${product.name[lang]} alternate view`}
            loading="lazy"
            className="product-card__img product-card__img--hover"
          />
        </div>

        <div className="product-card__meta">
          <div>
            <div className="product-card__category">
              {product.category[lang]}
            </div>
            <div className="product-card__name">{product.name[lang]}</div>
          </div>
          <div className="product-card__price">
            {formatPrice(product.priceEUR, currency)}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
