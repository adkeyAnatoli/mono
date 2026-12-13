'use client';

import { useOffers } from '@/src/app/context/OffersContext';
import type { IOffer } from '@/src/app/interfaces/mainInterfaces';

export function useFirstOffer(): IOffer | null {
  const { firstOffer } = useOffers();
  return firstOffer;
}
