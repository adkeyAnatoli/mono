import { preload } from 'react-dom';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import BonusSection from './components/sections/bonusSection/BonusSection';
import FaqSection from './components/sections/faqSection/FaqSection';
import InfoSectionAfterFaq from './components/sections/infoSectionAfterFaq/InfoSectionAfterFaq';
import CasinoIntroSection from './components/sections/casinoIntroSection/CasinoIntroSection';
import CasinoInfoSection from './components/sections/casinoInfoSection/CasinoInfoSection';
import SupportSection from './components/sections/supportSection/SupportSection';
import TopCasinoSection from './components/sections/topCasinoSection/TopCasinoSection';
import TopGamesSection from './components/sections/topGamesSection/TopGamesSection';

function preloadAboveFoldImages() {
  preload('/sectionImg/bg-mobile.webp', {
    as: 'image',
    fetchPriority: 'high',
    media: '(max-width: 875px)',
  });
  preload('/sectionImg/slot1-mobile.webp', {
    as: 'image',
    fetchPriority: 'high',
    media: '(max-width: 875px)',
  });
  preload('/sectionImg/slot1.webp', {
    as: 'image',
    fetchPriority: 'high',
    media: '(min-width: 876px)',
  });
  preload('/sectionImg/bg.webp', {
    as: 'image',
    fetchPriority: 'high',
    media: '(min-width: 876px)',
  });
}

export default function Home() {
  preloadAboveFoldImages();

  return (
    <>
      <Header isHomePage={true} />
      <main>
        <BonusSection />
        <TopCasinoSection />
        <CasinoIntroSection />
        <TopGamesSection />
        <SupportSection />
        <CasinoInfoSection />
        <InfoSectionAfterFaq />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
