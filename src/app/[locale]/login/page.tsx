import { createStaticRoute } from '@/src/app/components/staticContent/createStaticRoute';

const route = createStaticRoute({
  namespace: 'loginPage',
  metaNamespace: 'loginPageMeta',
  pathname: '/login',
});

export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
