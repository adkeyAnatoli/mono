'use client';

import React from 'react';
import Image from 'next/image';
import style from './styles/cardCasino.module.css';
import type { IOffer } from '@/app/interfaces/mainInterfaces';
import ButtonLink from '../../buttons/ButtonLink';
import { useCasinoRedirect } from '@/app/hooks/useCasinoRedirect';
import { apiOfferLogoUrl } from '@/app/utils/apiUrl';

type Props = {
  data: IOffer;
  priority?: boolean;
};

const CardCasino: React.FC<Props> = ({ data, priority = false }) => {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME;
  const handleRedirect = useCasinoRedirect();
  const logo = apiOfferLogoUrl(data);

  const onCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a')) return;
    handleRedirect(data.id, data.link)(e);
  };

  return (
    <div className={style.cardCasino} onClick={onCardClick}>
      <div className={style.cardHead}>
        <div className={style.logoWrap}>
          {logo ? (
            <Image
              src={logo}
              width={190}
              height={76}
              alt={`${data.name} in ${siteName}`}
              title={`${data.name} in ${siteName}`}
              priority={priority}
              loading={priority ? 'eager' : 'lazy'}
            />
          ) : null}
        </div>
        <div className={style.welcomeLabel}>Welcome Bonus</div>
      </div>
      <div className={style.cardBody}>
        <p>{data.bonuses.welcome_bonus}</p>
        <ButtonLink
          id={data.id}
          text="Claim Bonus"
          link={data.link}
          classes="button-secondary"
        />
      </div>
    </div>
  );
};

export default CardCasino;
