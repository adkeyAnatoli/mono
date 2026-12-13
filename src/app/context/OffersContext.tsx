'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { IOffer } from '@/src/app/interfaces/mainInterfaces';

type OffersContextType = {
  country: string;
  offers: IOffer[];
  firstOffer: IOffer | null;
  loading: boolean;
};

const OffersContext = createContext<OffersContextType>({
  country: '',
  offers: [],
  firstOffer: null,
  loading: true,
});

export function OffersProvider({ children }: { children: React.ReactNode }) {
  const idSite = process.env.NEXT_PUBLIC_SITE_ID!;
  const [country, setCountry] = useState('');
  const [offers, setOffers] = useState<IOffer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetch(`/api/website/get-website/${idSite}`)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        const list = Array.isArray(data?.offers) ? (data.offers as IOffer[]) : [];
        setCountry(data?.website?.country_name ?? '');
        setOffers(list);
      })
      .catch(console.error)
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [idSite]);

  return (
    <OffersContext.Provider
      value={{
        country,
        offers,
        firstOffer: offers[0] ?? null,
        loading,
      }}
    >
      {children}
    </OffersContext.Provider>
  );
}

export function useOffers() {
  return useContext(OffersContext);
}
