import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CURRENCIES } from '../data/products';
import { useStore } from '../context/StoreContext';
import './Navbar.css';

export default function Navbar() {
  const {
    lang,
    setLang,
    t,
    currency,
    setCurrency,
    cartCount,
    setIsCartOpen,
    setIsSearchOpen,
  } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleHashLink = (e, hashId) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const marqueeItems = [
    ...t.announcements,
    ...t.announcements,
    ...t.announcements,
  ];

  return (
    <>
      <div className="announcement-bar" role="region" aria-label="Announcements">
        <div className="marquee-track">
          {marqueeItems.map((text, idx) => (
            <span className="announcement-bar__item" key={idx}>
              <span>{text}</span>
              <span className="announcement-bar__star" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      <header className="navbar">
        <div className="navbar__inner container-pad">
          <nav className="navbar__links" aria-label="Main navigation">
            <Link to="/shop" className="navbar__link">
              {t.nav.shop}
            </Link>
            <a
              href="/#sale"
              className="navbar__link"
              onClick={(e) => handleHashLink(e, 'sale')}
            >
              {t.nav.sale}
            </a>
            <Link to="/ourstory" className="navbar__link">
              {t.nav.ourStory}
            </Link>
            <Link to="/contact" className="navbar__link">
              {t.nav.contact}
            </Link>
          </nav>

          <button
            type="button"
            className="navbar__mobile-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <Link
            to="/"
            className="navbar__logo"
            onClick={() => setMobileOpen(false)}
          >
            {t.brandName}
          </Link>

          <div className="navbar__controls">
            <div
              className="navbar__lang-toggle navbar__lang-toggle--desktop"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                className={`navbar__lang-btn ${
                  lang === 'sq' ? 'navbar__lang-btn--active' : ''
                }`}
                onClick={() => setLang('sq')}
              >
                SQ
              </button>
              <button
                type="button"
                className={`navbar__lang-btn ${
                  lang === 'en' ? 'navbar__lang-btn--active' : ''
                }`}
                onClick={() => setLang('en')}
              >
                EN
              </button>
            </div>

            <div className="navbar__currency-wrap">
              <select
                id="desktop-currency"
                name="currency"
                aria-label="Currency selector"
                className="navbar__currency"
                value={currency.code}
                onChange={(e) => {
                  const found = CURRENCIES.find(
                    (c) => c.code === e.target.value
                  );
                  if (found) setCurrency(found);
                }}
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} {c.symbol}
                  </option>
                ))}
              </select>
              <ChevronDown size={13} className="navbar__currency-chevron" />
            </div>

            <button
              type="button"
              className="navbar__icon-btn"
              aria-label="Search products"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search size={18} strokeWidth={1.6} />
            </button>

            <button
              type="button"
              className="navbar__icon-btn"
              aria-label="Open shopping cart"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag size={18} strokeWidth={1.6} />
              <span className="navbar__cart-count">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar__mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            <div className="navbar__mobile-links">
              <Link
                to="/shop"
                className="navbar__mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                {t.nav.shop}
              </Link>
              <a
                href="/#sale"
                className="navbar__mobile-link"
                onClick={(e) => handleHashLink(e, 'sale')}
              >
                {t.nav.sale}
              </a>
              <Link
                to="/ourstory"
                className="navbar__mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                {t.nav.ourStory}
              </Link>
              <Link
                to="/contact"
                className="navbar__mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                {t.nav.contact}
              </Link>
            </div>

            <div className="navbar__mobile-footer">
              <div className="navbar__mobile-row">
                <span>Language / Gjuha</span>
                <div className="navbar__lang-toggle">
                  <button
                    type="button"
                    className={`navbar__lang-btn ${
                      lang === 'sq' ? 'navbar__lang-btn--active' : ''
                    }`}
                    onClick={() => setLang('sq')}
                  >
                    SQ
                  </button>
                  <button
                    type="button"
                    className={`navbar__lang-btn ${
                      lang === 'en' ? 'navbar__lang-btn--active' : ''
                    }`}
                    onClick={() => setLang('en')}
                  >
                    EN
                  </button>
                </div>
              </div>

              <div className="navbar__mobile-row">
                <label htmlFor="mobile-currency">Currency / Monedha</label>
                <select
                  id="mobile-currency"
                  name="mobile-currency"
                  className="navbar__currency"
                  value={currency.code}
                  onChange={(e) => {
                    const found = CURRENCIES.find(
                      (c) => c.code === e.target.value
                    );
                    if (found) setCurrency(found);
                  }}
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} {c.symbol}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
