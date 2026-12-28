'use client';

import React from 'react';
import { IButton } from '../../interfaces/buttonLinkProps';
import OfferLink from './OfferLink';

const ButtonLink: React.FC<IButton> = ({ id, text, link, classes }) => (
  <OfferLink id={id} link={link} className={classes}>
    {text}
  </OfferLink>
);

export default ButtonLink;
