import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { MEDIA } from '../data/content';
import { useStore } from '../context/StoreContext';
import './VideoShowcaseSection.css';

export default function VideoShowcaseSection() {
  const { t } = useStore();
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(true);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setPlaying(true);
    } else {
      vid.pause();
      setPlaying(false);
    }
  };

  return (
    <section className="video-showcase container-pad" aria-label="Boutique video">
      <motion.div
        className="video-showcase__box"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="video-showcase__copy">
          <div>
            <span className="video-showcase__eyebrow">
              {t.videoSection.eyebrow}
            </span>
            <h2 className="video-showcase__title">{t.videoSection.title}</h2>
            <p className="video-showcase__sub">{t.videoSection.subtitle}</p>
          </div>

          <Link to="/shop" className="video-showcase__cta">
            {t.videoSection.cta} <ArrowRight size={14} />
          </Link>
        </div>

        <div className="video-showcase__media" data-cursor="view">
          <video
            ref={videoRef}
            className="video-showcase__video"
            src={MEDIA.actionPreviewVideo}
            autoPlay
            loop
            muted
            playsInline
          />
          <button
            type="button"
            className="video-showcase__toggle"
            aria-label={playing ? 'Pause video' : 'Play video'}
            onClick={togglePlay}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </div>
      </motion.div>
    </section>
  );
}
