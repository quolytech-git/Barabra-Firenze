import { useState, useMemo } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import ActionRowsSection from '../components/ActionRowsSection';
import './Pages.css';

const CATEGORIES = ['All', 'Handbag', 'Shoulder Bag', 'Crossbody', 'On Sale'];
const SORT_OPTIONS = [
  'Relevance',
  'A-Z',
  'Z-A',
  'Price (lowest first)',
  'Price (highest first)',
  'Newest',
  'Best Selling',
];

export default function ShopPage() {
  const [showFilters, setShowFilters] = useState(false);
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Relevance');

  const items = useMemo(() => {
    let list = [...PRODUCTS];
    if (category === 'On Sale') {
      list = list.filter((p) => p.onSale);
    } else if (category !== 'All') {
      list = list.filter((p) => p.category === category);
    }

    switch (sortBy) {
      case 'A-Z':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'Z-A':
        list.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'Price (lowest first)':
        list.sort((a, b) => a.priceUSD - b.priceUSD);
        break;
      case 'Price (highest first)':
        list.sort((a, b) => b.priceUSD - a.priceUSD);
        break;
      case 'Best Selling':
        list.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
        break;
      case 'Newest':
        list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
        break;
      default:
        break;
    }
    return list;
  }, [category, sortBy]);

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
            FILTER
          </button>

          <select
            aria-label="Sort products"
            className="shop-toolbar__sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                Sort by: {opt}
              </option>
            ))}
          </select>
        </div>

        {showFilters && (
          <div className="shop-toolbar__filters">
            {CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat}
                className={`shop-chip ${
                  category === cat ? 'shop-chip--active' : ''
                }`}
                onClick={() => setCategory(cat)}
              >
                {cat}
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
