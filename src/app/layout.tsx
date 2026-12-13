import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Montserrat, Roboto } from 'next/font/google';
import { OffersProvider } from './context/OffersContext';
import { siteMeta } from './siteMeta';

const fontMontserrat = Montserrat({
  weight: ['700'],
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
  preload: true,
});

const fontRoboto = Roboto({
  weight: ['400', '500', '700', '900'],
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
  preload: true,
});

export const viewport: Viewport = {
  minimumScale: 1,
  initialScale: 1,
  width: 'device-width',
  viewportFit: 'cover',
};

const url = process.env.NEXT_PUBLIC_SITE_URL;
const ogSiteName = process.env.NEXT_PUBLIC_SITE_NAME;
const ogImage = `https://${url}/og-img.webp`;
const title = siteMeta.title;
const description = siteMeta.description;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: 'website',
    url: `https://${url}`,
    title,
    description,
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
    title,
    description,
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
    canonical: `https://${url}`,
  },
  icons: { icon: '/svg/icon.svg' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU" className={`${fontMontserrat.variable} ${fontRoboto.variable}`}>
      <head>
        <meta name="language" content="en-AU" />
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
      <body>
        <OffersProvider>{children}</OffersProvider>
      </body>
    </html>
  );
}
