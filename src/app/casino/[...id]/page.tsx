'use client';

import Footer from '@/src/app/components/layout/Footer';
import Header from '@/src/app/components/layout/Header';
import { useOffers } from '@/src/app/context/OffersContext';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';

export default function RedirectPage() {
  const params = useParams<{ id?: string[] }>();
  const { offers, loading } = useOffers();
  const rawId = Array.isArray(params.id) ? params.id[0] : params.id;
  const id = Number(rawId);

  useEffect(() => {
    if (loading) return;
    const offer = offers.find((item) => item.id === id);
    if (!offer?.link) return;

    const timer = setTimeout(() => window.location.replace(offer.link), 900);
    return () => clearTimeout(timer);
  }, [id, loading, offers]);

  return (
    <>
      <Header isHomePage={false} />
      <main>
        <div className="loader-body" id="loader">
          <div className="loader"></div>
        </div>
      </main>
      <Footer />
    </>
  );
}
