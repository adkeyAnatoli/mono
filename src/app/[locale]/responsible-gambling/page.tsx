import { createStaticRoute } from '@/src/app/components/staticContent/createStaticRoute';

const route = createStaticRoute({
  namespace: 'responsiblePage',
  metaNamespace: 'responsiblePageMeta',
  pathname: '/responsible-gambling',
  faqAccordion: true,
  faqAfterSections: true,
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
