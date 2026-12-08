import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO, MEDIA, PHILOSOPHY_IMAGES } from '../data/content';
import { useStore } from '../context/StoreContext';
import './ActionRowsSection.css';

function ActionRowItem({ row }) {
  const [hovered, setHovered] = useState(false);

  const inner = (
    <div
      className="action-row"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span className="action-row__label">{row.label}</span>

      <div className="action-row__right">
        <div className="action-row__previews" aria-hidden="true">
          <AnimatePresence>
            {hovered && (
              <>
                <motion.div
                  className="action-row__card"
                  style={{ right: 86, zIndex: 1 }}
                  initial={{ opacity: 0, y: 18, rotate: -12, scale: 0.85 }}
                  animate={{ opacity: 1, y: -8, rotate: -7, scale: 1 }}
                  exit={{ opacity: 0, y: 12, rotate: -12, scale: 0.85 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                >
                  <img src={row.previewImage} alt="" />
                </motion.div>

                <motion.div
                  className="action-row__card"
                  style={{ right: 12, zIndex: 2 }}
                  initial={{ opacity: 0, y: 18, rotate: 12, scale: 0.85 }}
                  animate={{ opacity: 1, y: 4, rotate: 6, scale: 1 }}
                  exit={{ opacity: 0, y: 12, rotate: 12, scale: 0.85 }}
                  transition={{
                    type: 'spring',
                    stiffness: 320,
                    damping: 24,
                    delay: 0.04,
                  }}
                >
                  <video
                    src={row.previewVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <span className="action-row__circle">
          {hovered ? <ArrowUpRight size={18} /> : <ArrowRight size={18} />}
        </span>
      </div>
    </div>
  );

  if (row.external) {
    return (
      <a href={row.href} target="_blank" rel="noreferrer">
        {inner}
      </a>
    );
  }

  return <Link to={row.href}>{inner}</Link>;
}

export default function ActionRowsSection() {
  const { t } = useStore();

  const rows = [
    {
      id: 'whatsapp',
      label: t.actionRows.join,
      href: BUSINESS_INFO.whatsappUrl,
      external: true,
      previewImage: MEDIA.actionPreviewImage,
      previewVideo: MEDIA.actionPreviewVideo,
    },
    {
      id: 'instagram',
      label: t.actionRows.follow,
      href: BUSINESS_INFO.instagramUrl,
      external: true,
      previewImage: PHILOSOPHY_IMAGES[0],
      previewVideo: MEDIA.actionPreviewVideo,
    },
    {
      id: 'visit',
      label: t.actionRows.visit,
      href: '/contact',
      previewImage: PHILOSOPHY_IMAGES[1],
      previewVideo: MEDIA.actionPreviewVideo,
    },
  ];

  return (
    <section className="action-rows container-pad" aria-label="Quick actions">
      <div className="action-rows__list">
        {rows.map((row) => (
          <ActionRowItem key={row.id} row={row} />
        ))}
      </div>
    </section>
  );
}
