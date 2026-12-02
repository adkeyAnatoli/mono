import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['fr-FR', 'en'],
  defaultLocale: 'fr-FR',
  localePrefix: {
    mode: 'as-needed',
    prefixes: {
      en: '/en',
    },
  },
  pathnames: {
    '/': '/',
    '/about': {
      'fr-FR': '/a-propos',
      en: '/about',
    },
    '/faq': '/faq',
    '/terms': {
      'fr-FR': '/conditions',
      en: '/terms',
    },
    '/privacy': {
      'fr-FR': '/confidentialite',
      en: '/privacy',
    },
    '/casino/[...id]': '/casino/[...id]',
  },
  localeDetection: false,
});

export type Pathnames = keyof typeof routing.pathnames;
export type Locale = (typeof routing.locales)[number];
