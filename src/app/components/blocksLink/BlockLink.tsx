'use client';

import React, { ReactNode } from 'react';
import OfferLink from '../buttons/OfferLink';

type Props = {
  children: ReactNode;
  id: number;
  classes: string;
};

const BlockLink: React.FC<Props> = ({ children, id, classes }) => (
  <OfferLink id={id} className={classes}>
    {children}
  </OfferLink>
);

export default BlockLink;
