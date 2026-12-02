'use client';

import Image from 'next/image';
import style from './styles/header.module.css';
import LinkToElement from '../links/LinkToElement';
import { IHeader } from '@/app/interfaces/headerInterface';
import ButtonLinkFirstOffer from '../buttons/ButtonLinkFirstOffer';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import LocaleSwitcher from '../localeSwitch/LocalSwitch';

const Header: React.FC<IHeader> = ({ isHomePage = false }) => {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME;
  const t = useTranslations('header_section');
  const ctaLabel = t('playNow');
  const WIDTH_LOGO = 186;
  const HEIGHT_LOGO = 35;

  const logo = (
    <Image
      src="/svg/logo.svg"
      width={WIDTH_LOGO}
      height={HEIGHT_LOGO}
      alt={`${siteName} Logo`}
      title={`${siteName} Logo`}
      priority
    />
  );

  return (
    <header className={style.header}>
      <div className={`${style.wrapper} container`}>
        <div className={style.logoBlock}>
          {isHomePage ? (
            <LinkToElement data={{ href: 'main', title: '', key: 1 }}>
              {logo}
            </LinkToElement>
          ) : (
            <Link href="/" style={{ height: `${HEIGHT_LOGO}px` }}>
              {logo}
            </Link>
          )}
        </div>
        <div className={style.headerButtonBlock}>
          <LocaleSwitcher />
          <ButtonLinkFirstOffer text={ctaLabel} classes={style.register} />
        </div>
      </div>
    </header>
  );
};

export default Header;
