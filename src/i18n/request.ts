import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing';
import { fillMissingMessages } from '@/app/utils/fillMessages';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const frMessages = (await import(`../../messages/fr-FR.json`))
    .default as Record<string, unknown>;

  if (locale === 'fr-FR') {
    return {
      locale,
      messages: frMessages,
    };
  }

  const localeMessages = (await import(`../../messages/${locale}.json`))
    .default as Record<string, unknown>;

  return {
    locale,
    messages: fillMissingMessages(localeMessages, frMessages),
  };
});
