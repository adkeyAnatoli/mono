'use client';
import React from 'react';
import Image from 'next/image';
import style from './bonusSection.module.css';
import Button from '../../buttons/ButtonLink';
import { useWebsite } from '@/app/context/WebsiteProvider';
import siteMeta from '@/app/data/siteMeta.json';
import { plainContentText } from '@/app/utils/plainContentText';
import BlockLink from '../../blocksLink/BlockLink';

type Props = {
  h1?: string;
};

const BonusSection: React.FC<Props> = ({ h1 }) => {
  const h1Text = plainContentText(h1 ?? siteMeta.h1);
  const { website } = useWebsite();
  const data = website?.offers?.[0];
  const bonus = data?.bonuses.welcome_bonus ?? '';
  const offerId = data?.id ?? 0;
  const offerLink = data?.link ?? '';

  const bonusCopy = (
    <>
      <p className={style.desktop}>
        Exclusive welcome offer of
        <span>{bonus ? ` ${bonus}` : ''}</span>
      </p>
      <p className={style.mobile}>
        Exclusive welcome bonus of
        <span>{bonus ? ` ${bonus}` : ''}</span>
      </p>
    </>
  );

  return (
    <section className={style.someSection} id="main">
      <div className={style.bonusSection}>
        <div className={style.heroArtDesktop} aria-hidden>
          <Image
            src="/sectionImg/bgWelcome.webp"
            alt=""
            fill
            priority
            sizes="1440px"
            className={style.heroArtDesktopImg}
          />
        </div>

        <div className={`container ${style.bonusSection_wrapper}`}>
          <div className={style.bonusSection_right}>
            <Image
              className={style.heroArtMobile}
              src="/sectionImg/slot1-mobile.webp"
              alt=""
              width={560}
              height={420}
              priority
            />
          </div>
          <div className={style.bonusSection_left}>
            <h1 className={style.h1Block}>{h1Text}</h1>
            {data ? (
              <BlockLink link={offerLink} id={offerId} classes="">
                {bonusCopy}
              </BlockLink>
            ) : (
              bonusCopy
            )}
            <Button
              id={offerId}
              link={offerLink}
              text="Claim Bonus"
              classes={`button-primary ${style.cta}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BonusSection;
