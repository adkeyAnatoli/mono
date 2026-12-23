import React from 'react';
import Image from 'next/image';
import style from './styles/cardCasino.module.css';
import type { IOffer } from '@/app/interfaces/mainInterfaces';
import OfferLink from '../../buttons/OfferLink';
import { apiOfferLogoUrl } from '@/app/utils/apiUrl';

type Props = {
  data: IOffer;
  priority?: boolean;
};

const CardCasino: React.FC<Props> = ({ data, priority = false }) => {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME;
  const logo = apiOfferLogoUrl(data);

  return (
    <OfferLink id={data.id} className={style.cardCasino}>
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
        <span className="button-secondary">Claim Bonus</span>
      </div>
    </OfferLink>
  );
};

export default CardCasino;
