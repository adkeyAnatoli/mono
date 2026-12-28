import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['pl-PL', 'en', 'de-DE'],
  defaultLocale: 'pl-PL',
  localePrefix: {
    mode: 'as-needed',
    prefixes: {
      en: '/en',
      'de-DE': '/de',
    },
  },
  pathnames: {
    '/': '/',
    '/bonus': '/bonus',
    '/games': '/games',
    '/app': '/app',
    '/login': '/login',
    '/faq': '/faq',
    '/responsible-gambling': '/responsible-gambling',
    '/terms': '/terms',
    '/privacy': '/privacy',
    '/casino/[...id]': '/casino/[...id]',
  },
  localeDetection: false,
});

export type Pathnames = keyof typeof routing.pathnames;
export type Locale = (typeof routing.locales)[number];
