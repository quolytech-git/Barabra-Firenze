import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import './HighlightCardsSection.css';

export default function HighlightCardsSection() {
  const { t } = useStore();

  return (
    <section
      className="highlight-cards container-pad"
      aria-label="Boutique highlights"
    >
      <div className="highlight-cards__grid">
        {t.highlightCards.map((card, idx) => (
          <motion.div
            key={card.tag}
            className="highlight-card"
            data-cursor="read"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: idx * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="highlight-card__tag">{card.tag}</span>
            <div>
              <h3 className="highlight-card__title">{card.title}</h3>
              <p className="highlight-card__desc">{card.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
