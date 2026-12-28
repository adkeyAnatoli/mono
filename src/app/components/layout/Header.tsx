'use client';
import React from 'react';
import Image from 'next/image';
import style from './styles/header.module.css';
import LinkToElement from '../links/LinkToElement';
import { Link } from '@/src/i18n/navigation';
import { IHeader } from '@/src/app/interfaces/headerInterface';
import ButtonLinkFirstOffer from '../buttons/ButtonLinkFirstOffer';
import LocaleSwitcher from '../localeSwitch/LocalSwitch';
import { useTranslations } from 'next-intl';
import NavBlock from './navBlock/NavBlock';
import { ClientHamburger } from './headerHamburger';

const Header: React.FC<IHeader> = ({ isHomePage }) => {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME;
  const t = useTranslations('header_section');

  const WIDTH_LOGO = 139;
  const HEIGHT_LOGO = 44;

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
          <ClientHamburger />
          {isHomePage ? (
            <LinkToElement
              data={{ href: 'main', title: '', key: 1, height: HEIGHT_LOGO }}
            >
              {logo}
            </LinkToElement>
          ) : (
            <Link href="/" style={{ height: `${HEIGHT_LOGO}px` }}>
              {logo}
            </Link>
          )}
        </div>
        <div className={style.headerButtonBlock}>
          <NavBlock open={false} />
          <LocaleSwitcher />
          {isHomePage ? (
            <ButtonLinkFirstOffer
              text={t('playNow')}
              classes={style.register}
            />
          ) : (
            <Link href="/" className={style.register}>
              {t('playNow')}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
