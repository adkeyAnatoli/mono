'use client';

import React from 'react';
import Image from 'next/image';
import style from './styles/cardCasino.module.css';
import { IBonusSection } from '@/src/app/interfaces/bonusSectionInterface';
import OfferLink from '../../buttons/OfferLink';
import { apiOfferLogoUrl } from '@/src/app/utils/apiUrl';
import { useTranslations } from 'next-intl';

const CardCasino: React.FC<IBonusSection> = ({ data, priority = false }) => {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME;
  const t = useTranslations('topCasino_section');

  return (
    <div className={style.gradientContainer}>
      <OfferLink id={data.id} className={style.casinoCard}>
        <h3 className={style.visuallyHidden}>{data.name}</h3>
        <Image
          className={style.cardImage}
          src={apiOfferLogoUrl(data)}
          width={183}
          height={73}
          alt={`${data.name} in ${siteName}`}
          title={`${data.name} in ${siteName}`}
          priority={priority}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
        />
        <span className={style.cardBonusText}>
          <span className={style.cardWelcome} aria-hidden="true">
            {t('welcome_bonus')}
          </span>
          <span className={style.cardBonus}>{data.bonuses.welcome_bonus}</span>
        </span>
        <span className={style.cardButton}>
          <span className="button-secondary">{t('claim_bonus')}</span>
        </span>
      </OfferLink>
    </div>
  );
};

export default CardCasino;
