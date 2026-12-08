import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductCard from './ProductCard';
import './Sections.css';

export default function SaleSection() {
  const { t } = useStore();
  const saleProducts = PRODUCTS.filter((p) => p.onSale);

  return (
    <section id="sale" className="section-block container-pad">
      <div className="section-header">
        <div className="section-header__left">
          <h2 className="section-header__title">{t.sections.saleTitle}</h2>
          <span className="section-header__subtitle">{t.sections.saleSub}</span>
        </div>
        <Link to="/shop" className="section-header__link">
          {t.sections.saleLink} <ArrowRight size={14} />
        </Link>
      </div>

      <div className="product-grid-3">
        {saleProducts.map((product, idx) => (
          <ProductCard key={product.id} product={product} index={idx} />
        ))}
      </div>
    </section>
  );
}
