import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { getPathname } from '@/i18n/navigation';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL!;
const siteName = process.env.NEXT_PUBLIC_SITE_NAME;
const ogImage = `https://${siteUrl}/og-img.webp`;

export type StaticPagePathname = '/about' | '/privacy' | '/terms' | '/faq';

function getLocalizedPath(
  pathname: StaticPagePathname | '/',
  locale: string
): string {
  return getPathname({
    locale: locale as Locale,
    href: pathname,
  });
}

function getCanonicalUrl(
  pathname: StaticPagePathname | '/',
  locale: string
): string {
  return `https://${siteUrl}${getLocalizedPath(pathname, locale)}`;
}

function getOgLocale(locale: string): string {
  if (locale === 'fr-FR') return 'fr_FR';
  if (locale === 'en') return 'en';
  return locale.replace('-', '_');
}

export async function buildStaticPageMetadata({
  locale,
  namespace,
  pathname,
}: {
  locale: string;
  namespace: string;
  pathname: StaticPagePathname;
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace });
  const title = t('title');
  const description = t('description');
  const canonical = getCanonicalUrl(pathname, locale);

  const languages: Record<string, string> = {
    'x-default': getLocalizedPath(pathname, routing.defaultLocale),
  };
  for (const loc of routing.locales) {
    languages[loc] = getLocalizedPath(pathname, loc);
  }

  return {
    title,
    description,
    openGraph: {
      locale: getOgLocale(locale),
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map(getOgLocale),
      type: 'website',
      url: canonical,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: siteName,
        },
      ],
    },
    twitter: {
      title,
      description,
      card: 'summary_large_image',
      site: siteUrl,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
        },
      ],
    },
    alternates: {
      canonical,
      languages,
    },
  };
}

export function buildHomeLanguages(): Record<string, string> {
  const languages: Record<string, string> = {
    'x-default': getLocalizedPath('/', routing.defaultLocale),
  };
  for (const loc of routing.locales) {
    languages[loc] = getLocalizedPath('/', loc);
  }
  return languages;
}

export { getCanonicalUrl, getLocalizedPath, getOgLocale };
