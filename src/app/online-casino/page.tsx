import StaticRichPage from '@/app/components/staticContent/StaticRichPage';
import { buildStaticPageMetadata } from '@/app/utils/pageMetadata';
import pageData from '@/app/data/pages/online-casino.json';
import { asPageJson } from '@/app/data/pageTypes';

export async function generateMetadata() {
  return buildStaticPageMetadata('online-casino');
}

export default function OnlineCasinoPage() {
  return <StaticRichPage data={asPageJson(pageData)} />;
}
