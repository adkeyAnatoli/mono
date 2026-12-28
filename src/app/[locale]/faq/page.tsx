import { createStaticRoute } from '@/src/app/components/staticContent/createStaticRoute';

const route = createStaticRoute({
  namespace: 'faqPage',
  metaNamespace: 'faqPageMeta',
  pathname: '/faq',
  faqAccordion: true,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
