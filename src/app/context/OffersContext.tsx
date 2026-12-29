'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { IOffer } from '@/src/app/interfaces/mainInterfaces';

const OFFERS_FETCH_TIMEOUT_MS = 10_000;

type OffersContextType = {
  country: string;
  offers: IOffer[];
  firstOffer: IOffer | null;
  loading: boolean;
  error: boolean;
};

const OffersContext = createContext<OffersContextType>({
  country: '',
  offers: [],
  firstOffer: null,
  loading: true,
  error: false,
});

export function OffersProvider({ children }: { children: React.ReactNode }) {
  const idSite = process.env.NEXT_PUBLIC_SITE_ID!;
  const [country, setCountry] = useState('');
  const [offers, setOffers] = useState<IOffer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => {
      controller.abort();
    }, OFFERS_FETCH_TIMEOUT_MS);

    fetch(`/api/website/get-website/${idSite}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to load offers');
        }
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const list = Array.isArray(data?.offers)
          ? (data.offers as IOffer[])
          : [];
        setCountry(data?.website?.country_name ?? '');
        setOffers(list);
        setError(false);
      })
      .catch(() => {
        if (cancelled) return;
        setError(true);
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timeoutId);
    };
  }, [idSite]);

  return (
    <OffersContext.Provider
      value={{
        country,
        offers,
        firstOffer: offers[0] ?? null,
        loading,
        error,
      }}
    >
      {children}
    </OffersContext.Provider>
  );
}

export function useOffers() {
  return useContext(OffersContext);
}
