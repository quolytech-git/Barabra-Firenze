import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { BUSINESS_INFO, MEDIA } from '../data/content';
import { useStore } from '../context/StoreContext';
import './Footer.css';

export default function Footer() {
  const { t } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleHashLink = (e, hashId) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer>
      <div id="newsletter" className="footer-newsletter">
        <img
          src={MEDIA.newsletterFarmhouse}
          alt="Barbara Firenze Tirana"
          className="footer-newsletter__bg"
          loading="lazy"
        />
        <div className="footer-newsletter__scrim" />

        <div className="footer-newsletter__inner container-pad">
          <div>
            <h2 className="footer-newsletter__title">
              {t.footer.newsletterTitle1}
              <br />
              {t.footer.newsletterTitle2}
              <br />
              {t.footer.newsletterTitle3}
            </h2>
            <p className="footer-newsletter__desc">{t.footer.newsletterDesc}</p>
          </div>

          <div className="footer-newsletter__form-wrap">
            <form className="footer-newsletter__form" onSubmit={handleSubmit}>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                required
                placeholder={t.footer.emailPlaceholder}
                aria-label="Email address"
                className="footer-newsletter__input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="footer-newsletter__btn">
                {subscribed ? t.footer.subscribed : t.footer.subscribe}
              </button>
            </form>
            <p className="footer-newsletter__note">
              {t.footer.privacyPrefix}{' '}
              <Link to="/legal/privacy-policy">{t.footer.privacyLink}</Link>.
            </p>
          </div>
        </div>
      </div>

      <div className="site-footer container-pad">
        <div className="footer-grid">
          <div>
            <div className="footer-col__heading">{BUSINESS_INFO.name}</div>
            <p className="footer-col__brand-copy">{t.footer.brandTagline}</p>
          </div>

          <div>
            <div className="footer-col__heading">{t.footer.colShop}</div>
            <ul className="footer-col__links">
              <li>
                <Link to="/shop" className="footer-col__link">
                  {t.nav.shop}
                </Link>
              </li>
              <li>
                <a
                  href="/#bestseller"
                  className="footer-col__link"
                  onClick={(e) => handleHashLink(e, 'bestseller')}
                >
                  {t.sections.bestTitle}
                </a>
              </li>
              <li>
                <a
                  href="/#newarrivals"
                  className="footer-col__link"
                  onClick={(e) => handleHashLink(e, 'newarrivals')}
                >
                  {t.hero.ctaSecondary}
                </a>
              </li>
              <li>
                <a
                  href="/#sale"
                  className="footer-col__link"
                  onClick={(e) => handleHashLink(e, 'sale')}
                >
                  {t.nav.sale}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-col__heading">{t.footer.colHouse}</div>
            <ul className="footer-col__links">
              <li>
                <Link to="/ourstory" className="footer-col__link">
                  {t.nav.ourStory}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-col__link">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link to="/legal/shipping" className="footer-col__link">
                  {t.footer.shipping}
                </Link>
              </li>
              <li>
                <Link to="/legal/returns" className="footer-col__link">
                  {t.footer.returns}
                </Link>
              </li>
              <li>
                <a
                  href="/#faq"
                  className="footer-col__link"
                  onClick={(e) => handleHashLink(e, 'faq')}
                >
                  {t.footer.faq}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-col__heading">{t.footer.colSocial}</div>
            <ul className="footer-col__links">
              <li>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-col__link"
                >
                  INSTAGRAM ({BUSINESS_INFO.handle})
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-col__link"
                >
                  FACEBOOK
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-col__link"
                >
                  WHATSAPP
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-col__heading">{t.footer.colSupport}</div>
            <ul className="footer-col__links">
              <li className="footer-col__link">{t.footer.hours}</li>
              <li>
                <a href="tel:+355676053852" className="footer-col__link">
                  {BUSINESS_INFO.primaryPhone}
                </a>
              </li>
              <li>
                <a href="tel:+355699889209" className="footer-col__link">
                  {BUSINESS_INFO.secondaryPhone}
                </a>
              </li>
              <li>
                <a href="tel:+355693889693" className="footer-col__link">
                  {BUSINESS_INFO.directoryPhone}
                </a>
              </li>
              <li>
                <Link to="/404" className="footer-col__link">
                  {t.footer.notFound}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-wordmark" aria-label={t.brandName}>
          <svg
            viewBox="0 0 1200 84"
            className="footer-wordmark__svg"
            role="img"
            aria-label={t.brandName}
          >
            <text
              x="50%"
              y="68"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="var(--font-display)"
              fontSize="64"
              textLength="1180"
              lengthAdjust="spacingAndGlyphs"
            >
              BARBARA FIRENZE
            </text>
          </svg>
        </div>

        <div className="footer-bottom">
          <span>
            {t.footer.copyright} · {t.loadingCredit}
          </span>
          <div className="footer-bottom__links">
            <Link to="/legal/privacy-policy">{t.footer.privacyLink}</Link>
            <Link to="/legal/terms-and-conditions">{t.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
