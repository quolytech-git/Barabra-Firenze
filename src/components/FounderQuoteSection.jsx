import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FOUNDER_QUOTE, MEDIA } from '../data/content';
import './FounderQuoteSection.css';

function RevealChar({ char, progress, range }) {
  const color = useTransform(progress, range, ['#bdbdbd', '#000000']);
  return <motion.span style={{ color }}>{char}</motion.span>;
}

export default function FounderQuoteSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.82', 'center 0.35'],
  });

  const chars = FOUNDER_QUOTE.split('');
  const total = chars.length;

  return (
    <section
      ref={containerRef}
      className="founder-quote container-pad"
      aria-label="Founder quote"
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
          alt="Kera signature"
          className="founder-quote__signature"
          loading="lazy"
        />
      </div>

      <div className="founder-quote__right">
        <div className="founder-quote__portrait-wrap">
          <img
            src={MEDIA.atelierPortrait}
            alt="Kera in the atelier"
            className="founder-quote__portrait"
            loading="lazy"
          />
        </div>
        <span className="founder-quote__caption">Kera . In the atelier</span>
      </div>
    </section>
  );
}
