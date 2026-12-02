import { NextIntlClientProvider } from 'next-intl';
import { Link } from '@/i18n/navigation';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import { WebsiteProvider } from './context/WebsiteProvider';
import { routing } from '@/i18n/routing';
import messages from '../../messages/fr-FR.json';

export default function NotFound() {
  const copy = messages.notFoundPage;

  return (
    <NextIntlClientProvider locale={routing.defaultLocale} messages={messages}>
      <WebsiteProvider>
        <Header />
        <main className="not-found container">
          <h1 className="not-found-title">404</h1>
          <p className="not-found-content">{copy.title}</p>
          <p className="not-found-content">{copy.description}</p>
          <Link href="/">
            <button className="button-primary">{copy.home}</button>
          </Link>
        </main>
        <Footer />
      </WebsiteProvider>
    </NextIntlClientProvider>
  );
}
