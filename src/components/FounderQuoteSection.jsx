import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MEDIA } from '../data/content';
import { useStore } from '../context/StoreContext';
import './FounderQuoteSection.css';

function RevealChar({ char, progress, range }) {
  const color = useTransform(progress, range, ['#bdbdbd', '#000000']);
  return <motion.span style={{ color }}>{char}</motion.span>;
}

export default function FounderQuoteSection() {
  const { t } = useStore();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.82', 'center 0.35'],
  });

  const chars = t.founderQuote.split('');
  const total = chars.length;

  return (
    <section
      ref={containerRef}
      className="founder-quote container-pad"
      aria-label="Boutique quote"
    >
      <div className="founder-quote__left">
        <p className="founder-quote__text">
          {chars.map((char, idx) => {
            const start = idx / total;
            const end = Math.min((idx + 1.5) / total, 1);
            return (
              <RevealChar
                key={idx}
                char={char}
                progress={scrollYProgress}
                range={[start, end]}
              />
            );
          })}
        </p>

        <img
          src={MEDIA.keraSignature}
          alt="Barbara Firenze signature"
          className="founder-quote__signature"
          loading="lazy"
        />
      </div>

      <div className="founder-quote__right">
        <div className="founder-quote__portrait-wrap">
          <img
            src={MEDIA.atelierPortrait}
            alt="Barbara Firenze boutique"
            className="founder-quote__portrait"
            loading="lazy"
          />
        </div>
        <span className="founder-quote__caption">
          {t.sections.atelierCaption}
        </span>
      </div>
    </section>
  );
}
