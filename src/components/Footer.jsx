import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { MEDIA } from '../data/content';
import './Footer.css';

export default function Footer() {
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
          alt="White farmhouse in a green field"
          className="footer-newsletter__bg"
          loading="lazy"
        />
        <div className="footer-newsletter__scrim" />

        <div className="footer-newsletter__inner container-pad">
          <div>
            <h2 className="footer-newsletter__title">
              FROM OUR
              <br />
              HANDS TO
              <br />
              YOURS
            </h2>
            <p className="footer-newsletter__desc">
              New pieces, restocks and the occasional studio note. No spam, ever.
            </p>
          </div>

          <div className="footer-newsletter__form-wrap">
            <form className="footer-newsletter__form" onSubmit={handleSubmit}>
              <input
                type="email"
                required
                placeholder="jane@gmail.com"
                aria-label="Email address"
                className="footer-newsletter__input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="footer-newsletter__btn">
                {subscribed ? 'SUBSCRIBED' : 'SUBSCRIBE'}
              </button>
            </form>
            <p className="footer-newsletter__note">
              By signing up, you agree to our{' '}
              <Link to="/legal/privacy-policy">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </div>

      <div className="site-footer container-pad">
        <div className="footer-grid">
          <div>
            <div className="footer-col__heading">Valleria</div>
            <p className="footer-col__brand-copy">
              HANDMADE PREMIUM BAGS - SINCE 1928.
            </p>
          </div>

          <div>
            <div className="footer-col__heading">Shop</div>
            <ul className="footer-col__links">
              <li>
                <Link to="/shop" className="footer-col__link">
                  SHOP
                </Link>
              </li>
              <li>
                <a
                  href="/#bestseller"
                  className="footer-col__link"
                  onClick={(e) => handleHashLink(e, 'bestseller')}
                >
                  BEST SELLERS
                </a>
              </li>
              <li>
                <a
                  href="/#newarrivals"
                  className="footer-col__link"
                  onClick={(e) => handleHashLink(e, 'newarrivals')}
                >
                  NEW ARRIVALS
                </a>
              </li>
              <li>
                <a
                  href="/#sale"
                  className="footer-col__link"
                  onClick={(e) => handleHashLink(e, 'sale')}
                >
                  SALE
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-col__heading">House</div>
            <ul className="footer-col__links">
              <li>
                <Link to="/ourstory" className="footer-col__link">
                  OUR STORY
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-col__link">
                  CONTACT US
                </Link>
              </li>
              <li>
                <Link to="/legal/shipping" className="footer-col__link">
                  SHIPPING
                </Link>
              </li>
              <li>
                <Link to="/legal/returns" className="footer-col__link">
                  RETURNS
                </Link>
              </li>
              <li>
                <a
                  href="/#faq"
                  className="footer-col__link"
                  onClick={(e) => handleHashLink(e, 'faq')}
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-col__heading">Social</div>
            <ul className="footer-col__links">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-col__link"
                >
                  INSTAGRAM
                </a>
              </li>
              <li>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-col__link"
                >
                  FACEBOOK
                </a>
              </li>
              <li>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-col__link"
                >
                  X (TWITTER)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-col__heading">Support</div>
            <ul className="footer-col__links">
              <li className="footer-col__link">WE ARE HERE M-F. 9AM - 5PM CET.</li>
              <li>
                <a href="tel:+49123128790432" className="footer-col__link">
                  +49 123128790432
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@valleria.com"
                  className="footer-col__link"
                >
                  SUPPORT@VALLERIA.COM
                </a>
              </li>
              <li>
                <Link to="/404" className="footer-col__link">
                  404 PAGE
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-wordmark">VALLERIA</div>

        <div className="footer-bottom">
          <span>© VALLERIA 2026 - ALL RIGHTS RESERVED</span>
          <div className="footer-bottom__links">
            <Link to="/legal/privacy-policy">PRIVACY POLICY</Link>
            <Link to="/legal/terms-and-conditions">TERMS &amp; CONDITIONS</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
