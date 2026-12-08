import HeroSection from '../components/HeroSection';
import HighlightCardsSection from '../components/HighlightCardsSection';
import SaleSection from '../components/SaleSection';
import NewArrivalsSection from '../components/NewArrivalsSection';
import VideoShowcaseSection from '../components/VideoShowcaseSection';
import PhilosophySection from '../components/PhilosophySection';
import BestSellersSection from '../components/BestSellersSection';
import FounderQuoteSection from '../components/FounderQuoteSection';
import FaqSection from '../components/FaqSection';
import ActionRowsSection from '../components/ActionRowsSection';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <HighlightCardsSection />
      <SaleSection />
      <NewArrivalsSection />
      <VideoShowcaseSection />
      <PhilosophySection />
      <BestSellersSection />
      <FounderQuoteSection />
      <FaqSection />
      <ActionRowsSection />
    </main>
  );
}
