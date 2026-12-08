import HeroSection from '../components/HeroSection';
import SaleSection from '../components/SaleSection';
import NewArrivalsSection from '../components/NewArrivalsSection';
import PhilosophySection from '../components/PhilosophySection';
import BestSellersSection from '../components/BestSellersSection';
import FounderQuoteSection from '../components/FounderQuoteSection';
import FaqSection from '../components/FaqSection';
import ActionRowsSection from '../components/ActionRowsSection';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <SaleSection />
      <NewArrivalsSection />
      <PhilosophySection />
      <BestSellersSection />
      <FounderQuoteSection />
      <FaqSection />
      <ActionRowsSection />
    </main>
  );
}
