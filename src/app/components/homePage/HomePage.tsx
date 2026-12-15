import Footer from '../layout/Footer';
import Header from '../layout/Header';
import AppSection from '../sections/appSection/AppSection';
import BonusSection from '../sections/bonusSection/BonusSection';
import CasinoInfoSection from '../sections/casinoInfoSection/CasinoInfoSection';
import FaqSection from '../sections/faqSection/FaqSection';
import InfoSectionAfterFaq from '../sections/infoSectionAfterFaq/InfoSectionAfterFaq';
import InfoSectionAfterSupport from '../sections/infoSectionAfterSupport/InfoSectionAfterSupport';
import JoiningSection from '../sections/joiningSection/JoiningSection';
import LastSection from '../sections/lastSection/LastSection';
import ReviewSection from '../sections/reviewSection/ReviewSection';
import SupportSection from '../sections/supportSection/SupportSection';
import TopCasinoSection from '../sections/topCasinoSection/TopCasinoSection';
import TopGamesSection from '../sections/topGamesSection/TopGamesSection';

interface IHomePageProps {
  isHomePage: boolean;
}

export default function Home({ isHomePage }: IHomePageProps) {
  return (
    <>
      <Header isHomePage={isHomePage} />
      <main>
        <BonusSection />
        <TopCasinoSection />
        <CasinoInfoSection />
        <TopGamesSection />
        <JoiningSection />
        <InfoSectionAfterFaq />
        <LastSection />
        <SupportSection />
        <AppSection />
        <InfoSectionAfterSupport />
        <ReviewSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
