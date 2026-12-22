import StaticRichPage from '@/app/components/staticContent/StaticRichPage';
import { buildStaticPageMetadata } from '@/app/utils/pageMetadata';
import resortPage from '@/app/data/pages/resort.json';
import { asPageJson } from '@/app/data/pageTypes';

export async function generateMetadata() {
  return buildStaticPageMetadata('resort');
}

export default function ResortPage() {
  return <StaticRichPage data={asPageJson(resortPage)} />;
}
