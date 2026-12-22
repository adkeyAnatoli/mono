import { Metadata } from 'next';
import type { Viewport } from 'next';
import './globals.css';
import localFont from 'next/font/local';
import { OffersProvider } from './context/OffersContext';
import siteMeta from './data/siteMeta.json';
import { normalizeMdText } from './utils/normalizeMdText';
import { getSiteOrigin } from './utils/siteUrl';

const ogTitle = normalizeMdText(siteMeta.title);
const ogSiteName = siteMeta.ogSiteName;
const metaDescription = normalizeMdText(siteMeta.description);

const htmlLang = 'en-GB';
const ogLocale = 'en_GB';

const fontHelvetica = localFont({
  src: [
    {
      path: '../../public/fonts/helvetica_regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/helvetica_bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-helvetica',
  display: 'swap',
  preload: false,
  fallback: ['Helvetica', 'Arial', 'sans-serif'],
});

const fontRoboto = localFont({
  src: [
    {
      path: '../../public/fonts/roboto-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/roboto-medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/fonts/roboto-bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-roboto',
  display: 'swap',
  preload: false,
  fallback: ['sans-serif'],
});

export const viewport: Viewport = {
  minimumScale: 1,
  initialScale: 1,
  width: 'device-width',
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteOrigin()),
  title: ogTitle,
  description: metaDescription,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    locale: ogLocale,
    type: 'website',
    url: '/',
    siteName: ogSiteName,
    title: ogTitle,
    description: metaDescription,
    images: [
      {
        url: siteMeta.ogImagePath,
        width: 1200,
        height: 630,
        alt: ogSiteName,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: ogTitle,
    description: metaDescription,
    images: [
      {
        url: siteMeta.ogImagePath,
        width: 1200,
        height: 630,
      },
    ],
  },
  icons: {
    icon: '/svg/icon.svg',
    apple: '/svg/icon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={htmlLang}
      className={`${fontRoboto.variable} ${fontHelvetica.variable}`}
    >
      <head>
        <meta name="language" content="en-GB" />
        <link rel="icon" href="/icons/icon.png" />
        <link rel="apple-touch-icon" href="/icons/icon57.png" sizes="57x57" />
        <link rel="apple-touch-icon" href="/icons/icon60.png" sizes="60x60" />
        <link rel="apple-touch-icon" href="/icons/icon72.png" sizes="72x72" />
        <link rel="apple-touch-icon" href="/icons/icon76.png" sizes="76x76" />
        <link
          rel="apple-touch-icon"
          href="/icons/icon114.png"
          sizes="114x114"
        />
        <link
          rel="apple-touch-icon"
          href="/icons/icon120.png"
          sizes="120x120"
        />
        <link
          rel="apple-touch-icon"
          href="/icons/icon144.png"
          sizes="144x144"
        />
        <link
          rel="apple-touch-icon"
          href="/icons/icon152.png"
          sizes="152x152"
        />
        <link
          rel="apple-touch-icon"
          href="/icons/icon180.png"
          sizes="180x180"
        />
        <link
          rel="icon"
          href="/icons/icon192.png"
          type="image/png"
          sizes="192x192"
        />
      </head>
      <body className={fontRoboto.className}>
        <OffersProvider>{children}</OffersProvider>
      </body>
    </html>
  );
}
