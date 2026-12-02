import { NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import '../globals.css';
import type { Viewport } from 'next';
import localFont from 'next/font/local';
import { Archivo } from 'next/font/google';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ReactNode } from 'react';
import { WebsiteProvider } from '../context/WebsiteProvider';
import {
  buildHomeLanguages,
  getCanonicalUrl,
  getOgLocale,
} from '@/app/utils/pageMetadata';

const fontArchivo = Archivo({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700'],
  variable: '--font-archivo',
  display: 'swap',
  preload: true,
});

const fontRoboto = localFont({
  src: [
    {
      path: '../../../public/fonts/roboto-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../../public/fonts/roboto-medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../../public/fonts/roboto-bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-roboto',
  display: 'swap',
  preload: true,
  fallback: ['sans-serif'],
});

export const viewport: Viewport = {
  minimumScale: 1,
  initialScale: 1,
  width: 'device-width',
  viewportFit: 'cover',
};

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

const url = process.env.NEXT_PUBLIC_SITE_URL!;
const ogSiteName = process.env.NEXT_PUBLIC_SITE_NAME;
const ogImage = `https://${url}/og-img.webp`;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Omit<Props, 'children'>) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metaData' });
  const canon = getCanonicalUrl('/', locale);

  return {
    title: t('title'),
    description: t('description'),
    openGraph: {
      locale: getOgLocale(locale),
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map(getOgLocale),
      type: 'website',
      url: canon,
      siteName: ogSiteName,
      title: t('title'),
      description: t('description'),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogSiteName,
        },
      ],
    },
    twitter: {
      title: t('title'),
      description: t('description'),
      card: 'summary_large_image',
      site: url,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
        },
      ],
    },
    metadataBase: new URL(`https://${url}`),
    alternates: {
      canonical: canon,
      languages: buildHomeLanguages(),
    },
    icons: {
      icon: '/svg/icon.svg',
      apple: '/svg/icon.svg',
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={`${fontRoboto.variable} ${fontArchivo.variable}`}
    >
      <body className={fontRoboto.className}>
        <NextIntlClientProvider>
          <WebsiteProvider>{children}</WebsiteProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
