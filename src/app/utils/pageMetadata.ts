import type { Metadata } from 'next';
import privacyPage from '@/app/data/pages/privacy.json';
import termsPage from '@/app/data/pages/terms.json';
import faqPage from '@/app/data/pages/faq.json';
import casinoOffersPage from '@/app/data/pages/casino-offers.json';
import resortPage from '@/app/data/pages/resort.json';
import onlineCasinoPage from '@/app/data/pages/online-casino.json';
import casinoComparisonPage from '@/app/data/pages/casino-comparison.json';
import siteMeta from '@/app/data/siteMeta.json';
import { getSiteHost } from '@/app/utils/siteUrl';

export type StaticPageSlug =
  | 'privacy'
  | 'terms'
  | 'faq'
  | 'casino-offers'
  | 'resort'
  | 'online-casino'
  | 'casino-comparison';

const PAGE_META: Record<
  StaticPageSlug,
  { title: string; description: string }
> = {
  privacy: privacyPage.meta,
  terms: termsPage.meta,
  faq: faqPage.meta,
  'casino-offers': casinoOffersPage.meta,
  resort: resortPage.meta,
  'online-casino': onlineCasinoPage.meta,
  'casino-comparison': casinoComparisonPage.meta,
};

export async function buildStaticPageMetadata(
  slug: StaticPageSlug
): Promise<Metadata> {
  const { title, description } = PAGE_META[slug];
  const pathname = `/${slug}`;

  return {
    title,
    description,
    openGraph: {
      type: 'website',
      url: pathname,
      locale: 'en_GB',
      title,
      description,
      images: [
        {
          url: siteMeta.ogImagePath,
          width: 1200,
          height: 630,
          alt: siteMeta.ogSiteName,
        },
      ],
    },
    twitter: {
      title,
      description,
      card: 'summary_large_image',
      site: getSiteHost(),
      images: [
        {
          url: siteMeta.ogImagePath,
          width: 1200,
          height: 630,
        },
      ],
    },
    alternates: {
      canonical: pathname,
    },
  };
}
