import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductCard from './ProductCard';
import './Sections.css';

export default function BestSellersSection() {
  const { t } = useStore();
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);

  return (
    <section id="bestseller" className="section-block container-pad">
      <div className="section-header">
        <div className="section-header__left">
          <h2 className="section-header__title">{t.sections.bestTitle}</h2>
          <span className="section-header__subtitle">{t.sections.bestSub}</span>
        </div>
        <Link to="/shop" className="section-header__link">
          {t.sections.seeAll} <ArrowRight size={14} />
        </Link>
      </div>

      <div className="product-grid-3">
        {bestSellers.map((product, idx) => (
          <ProductCard key={product.id} product={product} index={idx} />
        ))}
      </div>
    </section>
  );
}
