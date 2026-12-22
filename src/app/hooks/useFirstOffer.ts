'use client';

import { useOffers } from '@/app/context/OffersContext';

export function useFirstOffer() {
  const { firstOffer } = useOffers();
  return firstOffer;
}
