'use client';

import Footer from '@/src/app/components/layout/Footer';
import Header from '@/src/app/components/layout/Header';
import { useOffers } from '@/src/app/context/OffersContext';
import { Link } from '@/src/i18n/navigation';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

const REDIRECT_DELAY_MS = 900;

function parseOfferId(rawId: string | string[] | undefined): number | null {
  const segments = Array.isArray(rawId) ? rawId : rawId ? [rawId] : [];
  if (segments.length !== 1 || !/^\d+$/.test(segments[0])) {
    return null;
  }

  const id = Number(segments[0]);
  return id > 0 ? id : null;
}

function isValidOfferLink(link: string | undefined): link is string {
  if (!link) return false;

  try {
    const url = new URL(link);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

export default function RedirectPage() {
  const params = useParams<{ id?: string[] }>();
  const { offers, loading, error } = useOffers();
  const t = useTranslations('casinoRedirect');
  const id = useMemo(() => parseOfferId(params.id), [params.id]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (id === null) {
      setFailed(true);
      return;
    }

    if (loading) return;

    if (error) {
      setFailed(true);
      return;
    }

    const offer = offers.find((item) => item.id === id);
    if (!isValidOfferLink(offer?.link)) {
      setFailed(true);
      return;
    }

    const timer = setTimeout(() => {
      window.location.replace(offer.link);
    }, REDIRECT_DELAY_MS);

    return () => clearTimeout(timer);
  }, [error, id, loading, offers]);

  const showError = failed || id === null;

  return (
    <>
      <Header isHomePage={false} />
      <main>
        {showError ? (
          <div className="not-found container">
            <p className="not-found-content">{t('unavailable')}</p>
            <Link href="/">
              <button className="button-primary">{t('back')}</button>
            </Link>
          </div>
        ) : (
          <div className="loader-body" id="loader">
            <div className="loader"></div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
