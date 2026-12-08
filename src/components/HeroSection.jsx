import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MEDIA } from '../data/content';
import './Sections.css';

export default function HeroSection() {
  const scrollToNewArrivals = (e) => {
    e.preventDefault();
    document
      .getElementById('newarrivals')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" aria-label="Hero">
      <motion.img
        src={MEDIA.heroBg}
        alt="Woman holding black leather Valleria shoulder bag in a field"
        className="hero__bg"
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="hero__scrim" />

      <div className="hero__content container-pad">
        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          CARRY YOUR
          <br />
          STORY
        </motion.h1>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link to="/shop" className="hero__btn hero__btn--primary">
            SHOP THE COLLECTION
          </Link>
          <a
            href="#newarrivals"
            onClick={scrollToNewArrivals}
            className="hero__btn hero__btn--secondary"
          >
            NEW ARRIVALS
          </a>
        </motion.div>
      </div>
    </section>
  );
}
