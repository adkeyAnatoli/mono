import React from 'react';
import OfferLink from './OfferLink';

type Props = {
  text: string;
  classes: string;
  id: number;
};

const ButtonLink: React.FC<Props> = ({ id, text, classes }) => (
  <OfferLink id={id} className={classes}>
    {text}
  </OfferLink>
);

export default ButtonLink;
