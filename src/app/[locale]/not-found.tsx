import { getTranslations } from 'next-intl/server';
import { Link } from '@/src/i18n/navigation';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

export default async function NotFound() {
  const t = await getTranslations('notFoundPage');
  return (
    <>
      <Header isHomePage={false} />
      <main className="not-found container">
        <h2 className="not-found-title">404</h2>
        <p className="not-found-content">{t('textOne')}</p>
        <p className="not-found-content">{t('textTwo')}</p>
        <Link href="/">
          <button className="button-primary">{t('back')}</button>
        </Link>
      </main>
      <Footer />
    </>
  );
}
