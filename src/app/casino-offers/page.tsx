import StaticRichPage from '@/app/components/staticContent/StaticRichPage';
import { buildStaticPageMetadata } from '@/app/utils/pageMetadata';
import casinoOffersPage from '@/app/data/pages/casino-offers.json';
import { asPageJson } from '@/app/data/pageTypes';

export async function generateMetadata() {
  return buildStaticPageMetadata('casino-offers');
}

export default function CasinoOffersPage() {
  return <StaticRichPage data={asPageJson(casinoOffersPage)} />;
}
