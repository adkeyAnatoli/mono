'use client';

import React from 'react';
import { IButton } from '../../interfaces/buttonLinkProps';
import OfferLink from './OfferLink';

const ButtonLink: React.FC<IButton> = ({ id, text, classes }) => (
  <OfferLink id={id} className={classes}>
    {text}
  </OfferLink>
);

export default ButtonLink;
