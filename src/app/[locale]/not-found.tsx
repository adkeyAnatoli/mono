'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import Footer from '@/app/components/layout/Footer';
import Header from '@/app/components/layout/Header';

export default function NotFound() {
  const t = useTranslations('notFoundPage');
  return (
    <>
      <Header />
      <main className="not-found container">
        <h1 className="not-found-title">404</h1>
        <p className="not-found-content">{t('title')}</p>
        <p className="not-found-content">{t('description')}</p>
        <Link href="/">
          <button className="button-primary">{t('home')}</button>
        </Link>
      </main>
      <Footer />
    </>
  );
}
