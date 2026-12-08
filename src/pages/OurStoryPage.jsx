import { useState } from 'react';
import { MEDIA, OUR_PILLARS } from '../data/content';
import BestSellersSection from '../components/BestSellersSection';
import FounderQuoteSection from '../components/FounderQuoteSection';
import ActionRowsSection from '../components/ActionRowsSection';
import './Pages.css';

export default function OurStoryPage() {
  const [activePillar, setActivePillar] = useState(OUR_PILLARS[0]);

  return (
    <main>
      <section className="story-hero">
        <img
          src={MEDIA.ourStoryHero}
          alt="Valleria atelier craftsmanship"
          className="story-hero__bg"
        />
        <div className="story-hero__scrim" />
        <div className="story-hero__content container-pad">
          <h1 className="story-hero__title">
            MADE BY HAND.
            <br />
            MEANT BY HEART.
          </h1>
        </div>
      </section>

      <section className="story-section container-pad">
        <div className="section-header">
          <div className="section-header__left">
            <h2 className="section-header__title">OUR PILLARS</h2>
            <span className="section-header__subtitle">
              THE HOUSE OF PHILOSOPHY — WHAT GUIDES US
            </span>
          </div>
        </div>

        <div className="story-pillars">
          <div className="story-pillars__list">
            {OUR_PILLARS.map((pillar) => (
              <button
                type="button"
                key={pillar.id}
                className={`story-pillar-btn ${
                  activePillar.id === pillar.id
                    ? 'story-pillar-btn--active'
                    : ''
                }`}
                onClick={() => setActivePillar(pillar)}
              >
                {pillar.title}
              </button>
            ))}
          </div>

          <div className="story-pillar-detail" data-cursor="read">
            <img src={activePillar.image} alt={activePillar.title} />
            <h3 className="philosophy__title">{activePillar.title}</h3>
            <p className="pdp__desc" style={{ color: 'var(--text-primary)' }}>
              {activePillar.body}
            </p>
          </div>
        </div>
      </section>

      <section className="story-section container-pad">
        <div className="section-header">
          <div className="section-header__left">
            <h2 className="section-header__title">OUR STORY</h2>
            <span className="section-header__subtitle">
              IT STARTED AT A KITCHEN TABLE
            </span>
          </div>
        </div>
        <p className="pdp__desc" style={{ maxWidth: 680 }}>
          Before our Barcelona studio existed, Valleria began with a single
          cutting mat, a roll of vegetable-tanned hide, and the conviction that
          everyday leather goods deserve the same quiet reverence as heirloom
          tailoring. Nearly a century of craft tradition informs every seam we
          pull today.
        </p>
      </section>

      <FounderQuoteSection />
      <BestSellersSection />
      <ActionRowsSection />
    </main>
  );
}
