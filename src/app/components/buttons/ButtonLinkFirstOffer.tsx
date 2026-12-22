'use client';

import React from 'react';
import OfferLink from './OfferLink';
import { useOffers } from '@/app/context/OffersContext';
import { useFirstOffer } from '@/app/hooks/useFirstOffer';

type Props = {
  text: string;
  classes: string;
};

const ButtonLinkFirstOffer: React.FC<Props> = ({ text, classes }) => {
  const { loading } = useOffers();
  const offer = useFirstOffer();

  if (loading || !offer) {
    return <span className={classes}>{text}</span>;
  }

  return (
    <OfferLink id={offer.id} link={offer.link} className={classes}>
      {text}
    </OfferLink>
  );
};

export default ButtonLinkFirstOffer;
