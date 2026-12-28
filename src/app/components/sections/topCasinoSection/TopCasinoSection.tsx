'use client';
import React from 'react';
import CardCasino from './CardCasino';
import style from './styles/topCasinoSection.module.css';
import { useOffers } from '@/src/app/context/OffersContext';
import { useTranslations } from 'next-intl';

const TopCasinoSection: React.FC = () => {
  const { country, offers, loading } = useOffers();
  const t = useTranslations('topCasino_section');

  if (loading && offers.length === 0) {
    return (
      <section className={`${style.section} container`} aria-busy="true">
        <div className={style.block}>
          <h2 className={`${style.title} title-black`}>{t('top_casinos')}</h2>
          <div className={style.cards}>
            {Array.from({ length: 3 }, (_, index) => (
              <div className={style.skeletonCard} key={index} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (offers.length === 0) return null;

  return (
    <section className={`${style.section} container`}>
      <div className={style.block}>
        <h2 className={`${style.title} title-black`}>
          {t('top_casinos')} {country}
        </h2>
        <div className={style.cards}>
          {offers.slice(0, 6).map((offer, index) => (
            <CardCasino data={offer} key={offer.id} priority={index < 2} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopCasinoSection;
