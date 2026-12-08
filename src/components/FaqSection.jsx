import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import './FaqSection.css';

export default function FaqSection() {
  const { t } = useStore();
  const [openId, setOpenId] = useState(t.faqs[0].id);

  return (
    <section id="faq" className="faq-section">
      <div className="faq-section__inner container-pad">
        <h2 className="faq-section__title">
          {t.sections.faqTitleLine1}
          <br />
          {t.sections.faqTitleLine2}
          <br />
          {t.sections.faqTitleLine3}
        </h2>

        <div className="faq-list">
          {t.faqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                data-cursor="read"
              >
                <button
                  type="button"
                  className="faq-item__trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span>{item.question}</span>
                  <span className="faq-item__icon">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-item__body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="faq-item__answer">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
