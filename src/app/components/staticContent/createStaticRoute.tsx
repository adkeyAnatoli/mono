import StaticRichPage from '@/src/app/components/staticContent/StaticRichPage';
import { buildStaticPageMetadata } from '@/src/app/utils/pageMetadata';
import type { StaticPagePathname } from '@/src/app/utils/pageMetadata';
import { routing } from '@/src/i18n/routing';
import { setRequestLocale } from 'next-intl/server';

export function createStaticRoute({
  namespace,
  metaNamespace,
  pathname,
  faqAccordion = false,
  faqAfterSections = false,
}: {
  namespace: string;
  metaNamespace: string;
  pathname: StaticPagePathname;
  faqAccordion?: boolean;
  faqAfterSections?: boolean;
}) {
  function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
  }

  async function generateMetadata({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }) {
    const { locale } = await params;
    return buildStaticPageMetadata({
      locale,
      namespace: metaNamespace,
      pathname,
    });
  }

  async function Page({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }) {
    const { locale } = await params;
    setRequestLocale(locale);
    return (
      <StaticRichPage
        locale={locale}
        namespace={namespace}
        faqAccordion={faqAccordion}
        faqAfterSections={faqAfterSections}
      />
    );
  }

  return { generateStaticParams, generateMetadata, Page };
}
