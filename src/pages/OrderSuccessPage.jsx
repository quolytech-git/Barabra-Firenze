import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';
import { useStore } from '../context/StoreContext';
import './Pages.css';

export default function OrderSuccessPage() {
  const { t, lastOrder } = useStore();

  const paymentLabel =
    lastOrder?.paymentMethod === 'bank'
      ? t.checkout.bankTitle
      : t.checkout.cashTitle;

  return (
    <main className="order-success container-pad">
      <motion.div
        className="order-success__card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="order-success__icon"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.1 }}
        >
          <Check size={24} />
        </motion.div>

        <span className="pdp__category">{t.orderSuccess.eyebrow}</span>
        <h1 className="pdp__title">{t.orderSuccess.title}</h1>
        <p className="pdp__desc" style={{ maxWidth: 520 }}>
          {t.orderSuccess.desc}
        </p>

        <div className="order-success__meta">
          <div>
            <span>{t.orderSuccess.orderIdLabel}</span>
            <strong>{lastOrder?.orderRef || 'BF-4821'}</strong>
          </div>
          <div>
            <span>{t.orderSuccess.paymentLabel}</span>
            <strong>{paymentLabel}</strong>
          </div>
          <div>
            <span>{t.orderSuccess.deliveryLabel}</span>
            <strong>{t.orderSuccess.deliveryVal}</strong>
          </div>
        </div>

        <div className="order-success__actions">
          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-solid-black"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <MessageCircle size={15} />
            {t.orderSuccess.whatsappBtn}
          </a>
          <Link to="/shop" className="btn-outline-black">
            {t.orderSuccess.continueBtn}
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
