import { createStaticRoute } from '@/src/app/components/staticContent/createStaticRoute';

const route = createStaticRoute({
  namespace: 'privacyPage',
  metaNamespace: 'privacyPageMeta',
  pathname: '/privacy',
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
