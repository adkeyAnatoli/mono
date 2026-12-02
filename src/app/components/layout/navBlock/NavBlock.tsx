'use client';
import React from 'react';
import style from './navBlock.module.css';
import styleHeader from '../styles/header.module.css';
import { Link, usePathname } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
type NavHref = '/' | '/about' | '/faq' | '/terms' | '/privacy';

const MAIN_NAV_LINKS: {
  href: NavHref;
  labelKey: 'home' | 'about' | 'faq' | 'terms' | 'privacy';
}[] = [
  { href: '/', labelKey: 'home' },
  { href: '/about', labelKey: 'about' },
  { href: '/faq', labelKey: 'faq' },
  { href: '/terms', labelKey: 'terms' },
  { href: '/privacy', labelKey: 'privacy' },
];

const NavBlock: React.FC<{ open: boolean; onLinkClick?: () => void }> = ({
  open,
  onLinkClick,
}) => {
  const pathname = usePathname();
  const t = useTranslations('nav');

  return (
    <nav
      className={`${style.navBlock} ${styleHeader.navBlock}`}
      aria-label="Main navigation"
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
