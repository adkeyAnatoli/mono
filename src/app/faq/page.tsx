import StaticRichPage from '@/src/app/components/staticContent/StaticRichPage';
import { buildPageMetadata } from '@/src/app/utils/pageMetadata';
import { pageCopy, pageMeta } from './copy';

export function generateMetadata() {
  return buildPageMetadata({
    title: pageMeta.title,
    description: pageMeta.description,
    pathname: '/faq',
  });
}

export default function FaqStandalonePage() {
  return (
    <StaticRichPage
      title={pageCopy.title}
      content={pageCopy.content}
      sections={pageCopy.sections}
      faqAccordion
    />
  );
}
