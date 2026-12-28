import { createStaticRoute } from '@/src/app/components/staticContent/createStaticRoute';

const route = createStaticRoute({
  namespace: 'appPage',
  metaNamespace: 'appPageMeta',
  pathname: '/app',
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
