import { useState, useMemo } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import {
  PRODUCTS,
  CATEGORY_KEYS,
  CATEGORY_LABELS,
} from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import ActionRowsSection from '../components/ActionRowsSection';
import './Pages.css';

export default function ShopPage() {
  const { lang, t } = useStore();
  const [showFilters, setShowFilters] = useState(false);
  const [categoryKey, setCategoryKey] = useState('all');
  const [sortBy, setSortBy] = useState('relevance');

  const items = useMemo(() => {
    let list = [...PRODUCTS];
    if (categoryKey === 'sale') {
      list = list.filter((p) => p.onSale);
    } else if (categoryKey !== 'all') {
      list = list.filter((p) => p.categoryKey === categoryKey);
    }

    switch (sortBy) {
      case 'az':
        list.sort((a, b) => a.name[lang].localeCompare(b.name[lang]));
        break;
      case 'za':
        list.sort((a, b) => b.name[lang].localeCompare(a.name[lang]));
        break;
      case 'lowHigh':
        list.sort((a, b) => a.priceEUR - b.priceEUR);
        break;
      case 'highLow':
        list.sort((a, b) => b.priceEUR - a.priceEUR);
        break;
      case 'best':
        list.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
        break;
      case 'newest':
        list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
        break;
      default:
        break;
    }
    return list;
  }, [categoryKey, sortBy, lang]);

  return (
    <main className="shop-page">
      <div className="container-pad">
        <div className="shop-toolbar">
          <button
            type="button"
            className={`shop-toolbar__filter-btn ${
              showFilters ? 'shop-toolbar__filter-btn--active' : ''
            }`}
            onClick={() => setShowFilters((s) => !s)}
          >
            <SlidersHorizontal size={14} />
            {t.shop.filter}
          </button>

          <select
            id="shop-sort"
            name="sort"
            aria-label="Sort products"
            className="shop-toolbar__sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            {Object.entries(t.shop.sortOptions).map(([key, label]) => (
              <option key={key} value={key}>
                {t.shop.sortPrefix}: {label}
              </option>
            ))}
          </select>
        </div>

        {showFilters && (
          <div className="shop-toolbar__filters">
            {CATEGORY_KEYS.map((key) => (
              <button
                type="button"
                key={key}
                className={`shop-chip ${
                  categoryKey === key ? 'shop-chip--active' : ''
                }`}
                onClick={() => setCategoryKey(key)}
              >
                {CATEGORY_LABELS[lang][key]}
              </button>
            ))}
          </div>
        )}

        <div className="product-grid-3">
          {items.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </div>

      <ActionRowsSection />
    </main>
  );
}
