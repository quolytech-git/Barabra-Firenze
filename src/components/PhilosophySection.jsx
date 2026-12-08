import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PHILOSOPHY_CARDS } from '../data/content';
import './PhilosophySection.css';

function PhilosophyCard({ card, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to="/ourstory" className="philosophy__card" data-cursor="read">
        <div className="philosophy__media">
          <img
            src={card.image}
            alt={card.title}
            loading="lazy"
            className="philosophy__img"
          />
        </div>
        <div className="philosophy__content">
          <h3 className="philosophy__title">{card.title}</h3>
          <p className="philosophy__copy">
            <span className="philosophy__lead">{card.lead} </span>
            <span className="philosophy__body">{card.body}</span>
          </p>
          <span className="philosophy__label">{card.label}</span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function PhilosophySection() {
  const row1 = PHILOSOPHY_CARDS.slice(0, 2);
  const row2 = PHILOSOPHY_CARDS.slice(2, 4);

  return (
    <section className="philosophy container-pad" aria-label="Brand philosophy">
      <div className="philosophy__row philosophy__row--narrow-wide">
        {row1.map((card, i) => (
          <PhilosophyCard key={card.id} card={card} delay={i * 0.08} />
        ))}
      </div>

      <div className="philosophy__row philosophy__row--wide-narrow">
        {row2.map((card, i) => (
          <PhilosophyCard key={card.id} card={card} delay={i * 0.08} />
        ))}
      </div>
    </section>
  );
}
