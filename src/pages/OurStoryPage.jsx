import { useState } from 'react';
import { MEDIA, PHILOSOPHY_IMAGES } from '../data/content';
import { useStore } from '../context/StoreContext';
import BestSellersSection from '../components/BestSellersSection';
import FounderQuoteSection from '../components/FounderQuoteSection';
import ActionRowsSection from '../components/ActionRowsSection';
import './Pages.css';

export default function OurStoryPage() {
  const { t } = useStore();
  const [activeIdx, setActiveIdx] = useState(0);
  const activePillar = t.philosophy[activeIdx] || t.philosophy[0];

  return (
    <main>
      <section className="story-hero">
        <img
          src={MEDIA.ourStoryHero}
          alt="Barbara Firenze Tirana boutique"
          className="story-hero__bg"
        />
        <div className="story-hero__scrim" />
        <div className="story-hero__content container-pad">
          <h1 className="story-hero__title">
            {t.story.hero1}
            <br />
            {t.story.hero2}
          </h1>
        </div>
      </section>

      <section className="story-section container-pad">
        <div className="section-header">
          <div className="section-header__left">
            <h2 className="section-header__title">{t.story.pillarsTitle}</h2>
            <span className="section-header__subtitle">
              {t.story.pillarsSub}
            </span>
          </div>
        </div>

        <div className="story-pillars">
          <div className="story-pillars__list">
            {t.philosophy.map((pillar, idx) => (
              <button
                type="button"
                key={pillar.id}
                className={`story-pillar-btn ${
                  activeIdx === idx ? 'story-pillar-btn--active' : ''
                }`}
                onClick={() => setActiveIdx(idx)}
              >
                {pillar.title}
              </button>
            ))}
          </div>

          <div className="story-pillar-detail" data-cursor="read">
            <img src={PHILOSOPHY_IMAGES[activeIdx]} alt={activePillar.title} />
            <h3 className="philosophy__title">{activePillar.title}</h3>
            <p className="pdp__desc" style={{ color: 'var(--text-primary)' }}>
              {activePillar.lead} {activePillar.body}
            </p>
          </div>
        </div>
      </section>

      <section className="story-section container-pad">
        <div className="section-header">
          <div className="section-header__left">
            <h2 className="section-header__title">{t.story.storyTitle}</h2>
            <span className="section-header__subtitle">
              {t.story.storySub}
            </span>
          </div>
        </div>
        <p className="pdp__desc" style={{ maxWidth: 680 }}>
          {t.story.storyBody}
        </p>
      </section>

      <FounderQuoteSection />
      <BestSellersSection />
      <ActionRowsSection />
    </main>
  );
}
