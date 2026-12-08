import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useScroll, useMotionValueEvent } from 'framer-motion';
import { PRODUCTS } from '../data/products';
import { MEDIA } from '../data/content';
import { useStore } from '../context/StoreContext';
import ProductCard from './ProductCard';
import './Sections.css';
import './NewArrivalsSection.css';

export default function NewArrivalsSection() {
  const { t } = useStore();
  const sectionRef = useRef(null);
  const [activeLook, setActiveLook] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setActiveLook(latest > 0.45 ? 1 : 0);
  });

  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival);

  return (
    <section
      id="newarrivals"
      ref={sectionRef}
      className="section-block container-pad"
    >
      <div className="section-header">
        <div className="section-header__left">
          <h2 className="section-header__title">{t.sections.newTitle}</h2>
          <span className="section-header__subtitle">{t.sections.newSub}</span>
        </div>
        <Link to="/shop" className="section-header__link">
          {t.sections.seeAll} <ArrowRight size={14} />
        </Link>
      </div>

      <div className="new-arrivals__split">
        <div className="new-arrivals__sticky">
          <img
            src={MEDIA.stickyLook1}
            alt="Barbara Firenze Tirana lookbook 1"
            className="new-arrivals__editorial-img"
            style={{ opacity: activeLook === 0 ? 1 : 0 }}
          />
          <img
            src={MEDIA.stickyLook2}
            alt="Barbara Firenze Tirana lookbook 2"
            className="new-arrivals__editorial-img"
            style={{ opacity: activeLook === 1 ? 1 : 0 }}
          />
        </div>

        <div className="new-arrivals__grid">
          {newArrivals.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
