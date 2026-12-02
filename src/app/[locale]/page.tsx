import Footer from '@/app/components/layout/Footer';
import Header from '@/app/components/layout/Header';
import BonusSection from '@/app/components/sections/bonusSection/BonusSection';
import TopCasinoSection from '@/app/components/sections/topCasinoSection/TopCasinoSection';
import TopGamesSection from '@/app/components/sections/topGamesSection/TopGamesSection';
import HomeContentSections from '@/app/components/sections/homeContent/HomeContentSections';
import { ContentItem } from '@/app/interfaces/dataInterface';
import { routing } from '@/i18n/routing';
import { getGames } from '@/app/api/api';
import { getTranslations, setRequestLocale } from 'next-intl/server';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type PageSection = { heading: string; content: ContentItem[] };

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'homePage' });
  const tFooter = await getTranslations({ locale, namespace: 'footer' });
  const title = t('title');
  const content = t.raw('content') as ContentItem[];
  const sections = t.raw('sections') as PageSection[];
  const games = await getGames('gambling');

  return (
    <>
      <Header isHomePage={true} />
      <main>
        <BonusSection h1={title} />
        <TopCasinoSection />
        <HomeContentSections
          brandTitle={tFooter('title')}
          intro={content}
          sections={sections}
          gamesSlot={games.length > 0 ? <TopGamesSection data={games} /> : null}
        />
      </main>
      <Footer />
    </>
  );
}
