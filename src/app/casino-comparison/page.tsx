import StaticRichPage from '@/app/components/staticContent/StaticRichPage';
import { buildStaticPageMetadata } from '@/app/utils/pageMetadata';
import casinoComparisonPage from '@/app/data/pages/casino-comparison.json';
import { asPageJson } from '@/app/data/pageTypes';

export async function generateMetadata() {
  return buildStaticPageMetadata('casino-comparison');
}

export default function CasinoComparisonPage() {
  return <StaticRichPage data={asPageJson(casinoComparisonPage)} />;
}
