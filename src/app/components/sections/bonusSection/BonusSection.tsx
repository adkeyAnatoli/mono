'use client';

import React from 'react';
import style from './bonusSection.module.css';
import Button from '../../buttons/ButtonLink';
import BlockLink from '../../blocksLink/BlockLink';
import { useFirstOffer } from '@/src/app/hooks/useFirstOffer';
import { useTranslations } from 'next-intl';

type Props = {
  h1?: string;
};

const BonusSection: React.FC<Props> = ({ h1 }) => {
  const tMeta = useTranslations('metaData');
  const t = useTranslations('welcome_section');
  const h1Text = h1 ?? tMeta('h1');
  const offer = useFirstOffer();
  const bonus = offer?.bonuses.welcome_bonus ?? '';
  const offerId = offer?.id ?? 0;

  const bonusText = (
    <>
      <p className={style.desktop}>
        {t('welcome_offer')}
        <span>{bonus ? ` ${bonus}` : ''}</span>
      </p>
      <p className={style.mobile}>
        {t('welcome_offer')}
        <span>{bonus ? ` ${bonus}` : ''}</span>
      </p>
    </>
  );

  return (
    <section className={style.someSection}>
      <div className={style.bonusSection}>
        <div className={`container ${style.bonusSection_wrapper}`}>
          <div className={style.bonusSection_left}>
            <h1 className={style.h1Block}>{h1Text}</h1>
            {offer ? (
              <BlockLink id={offerId} classes="">
                {bonusText}
              </BlockLink>
            ) : (
              bonusText
            )}
            {offer ? (
              <Button
                id={offerId}
                text={t('button')}
                classes="button-primary"
              />
            ) : (
              <span className="button-primary">{t('button')}</span>
            )}
          </div>
          <div className={style.bonusSection_right}></div>
        </div>
      </div>
    </section>
  );
};

export default BonusSection;
