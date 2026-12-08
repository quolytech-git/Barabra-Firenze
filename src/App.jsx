import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import SearchModal from './components/SearchModal';
import CartDrawer from './components/CartDrawer';
import ContactWidget from './components/ContactWidget';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import OurStoryPage from './pages/OurStoryPage';
import ContactPage from './pages/ContactPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <LoadingScreen />
        <ScrollToTop />
        <CustomCursor />
        <Navbar />
        <SearchModal />
        <CartDrawer />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/shop/:slug" element={<ProductDetailPage />} />
          <Route path="/ourstory" element={<OurStoryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmed" element={<OrderSuccessPage />} />
          <Route
            path="/legal/shipping"
            element={<LegalPage type="shipping" />}
          />
          <Route
            path="/legal/returns"
            element={<LegalPage type="returns" />}
          />
          <Route
            path="/legal/privacy-policy"
            element={<LegalPage type="privacy-policy" />}
          />
          <Route
            path="/legal/terms-and-conditions"
            element={<LegalPage type="terms-and-conditions" />}
          />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>

        <Footer />
        <ContactWidget />
      </StoreProvider>
    </BrowserRouter>
  );
}
