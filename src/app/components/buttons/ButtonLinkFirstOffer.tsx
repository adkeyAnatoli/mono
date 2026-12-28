'use client';

import { IButtonFirstOffer } from '@/src/app/interfaces/buttonLinkProps';
import React from 'react';
import { useOffers } from '../../context/OffersContext';
import { useFirstOffer } from '@/src/app/hooks/useFirstOffer';
import OfferLink from './OfferLink';

const ButtonLinkFirstOffer: React.FC<IButtonFirstOffer> = ({
  text,
  classes,
}) => {
  const { loading } = useOffers();
  const firstOffer = useFirstOffer();

  if (loading || !firstOffer) {
    return <span className={classes}>{text}</span>;
  }

  return (
    <OfferLink
      id={firstOffer.id}
      link={firstOffer.link}
      className={classes}
    >
      {text}
    </OfferLink>
  );
};

export default ButtonLinkFirstOffer;
