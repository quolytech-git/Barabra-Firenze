import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MessageCircle,
  Phone,
  Instagram,
  Mail,
  ArrowUpRight,
  X,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';
import { useStore } from '../context/StoreContext';
import './ContactWidget.css';

export default function ContactWidget() {
  const { t } = useStore();
  const [open, setOpen] = useState(false);

  return (
    <div className="contact-widget">
      <AnimatePresence>
        {open && (
          <motion.div
            className="contact-widget__panel"
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            role="dialog"
            aria-label={t.contactWidget.title}
          >
            <div className="contact-widget__head">
              <div className="contact-widget__title">
                {t.contactWidget.title}
              </div>
              <div className="contact-widget__sub">
                {t.contactWidget.subtitle}
              </div>
            </div>

            <div className="contact-widget__links">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-widget__item"
              >
                <span className="contact-widget__item-left">
                  <MessageCircle size={15} />
                  <span>{t.contactWidget.whatsapp}</span>
                </span>
                <ArrowUpRight size={14} />
              </a>

              <a href="tel:+355699889209" className="contact-widget__item">
                <span className="contact-widget__item-left">
                  <Phone size={15} />
                  <span>{t.contactWidget.call}</span>
                </span>
                <ArrowUpRight size={14} />
              </a>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-widget__item"
              >
                <span className="contact-widget__item-left">
                  <Instagram size={15} />
                  <span>{t.contactWidget.instagram}</span>
                </span>
                <ArrowUpRight size={14} />
              </a>

              <Link
                to="/contact"
                className="contact-widget__item"
                onClick={() => setOpen(false)}
              >
                <span className="contact-widget__item-left">
                  <Mail size={15} />
                  <span>{t.contactWidget.formLink}</span>
                </span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="contact-widget__trigger"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.96 }}
        aria-expanded={open}
        aria-label={t.contactWidget.button}
      >
        {open ? (
          <X size={15} />
        ) : (
          <motion.span
            className="contact-widget__dot"
            animate={{ opacity: [1, 0.35, 1], scale: [1, 1.35, 1] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          />
        )}
        <span>{t.contactWidget.button}</span>
      </motion.button>
    </div>
  );
}
