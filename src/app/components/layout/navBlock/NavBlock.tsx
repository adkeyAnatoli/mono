'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/src/i18n/navigation';
import style from './navBlock.module.css';
import styleHeader from '../styles/header.module.css';

const MAIN_NAV_LINKS = [
  { href: '/' as const, labelKey: 'main' as const },
  { href: '/bonus' as const, labelKey: 'bonuses' as const },
  { href: '/games' as const, labelKey: 'games' as const },
  { href: '/app' as const, labelKey: 'app' as const },
  { href: '/login' as const, labelKey: 'signup' as const },
] as const;

const NavBlock: React.FC<{ open: boolean; onLinkClick?: () => void }> = ({
  open,
  onLinkClick,
}) => {
  const pathname = usePathname();
  const t = useTranslations('header_section');

  return (
    <nav
      className={`${style.navBlock} ${styleHeader.navBlock}`}
      aria-label={t('navLabel')}
    >
      <ul className={`${style.ulBlock} ${open ? style.open : ''}`}>
        {MAIN_NAV_LINKS.map(({ href, labelKey }) => {
          const isActive = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                className={isActive ? style.active : undefined}
                aria-current={isActive ? 'page' : undefined}
                onClick={onLinkClick}
              >
                {t(labelKey)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default NavBlock;
