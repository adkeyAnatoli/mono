import { createStaticRoute } from '@/src/app/components/staticContent/createStaticRoute';

const route = createStaticRoute({
  namespace: 'gamesPage',
  metaNamespace: 'gamesPageMeta',
  pathname: '/games',
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
