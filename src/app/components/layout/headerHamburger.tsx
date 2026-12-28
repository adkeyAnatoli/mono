'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import NavBlock from './navBlock/NavBlock';

export const ClientHamburger: React.FC = () => {
  const [isOpen, setOpen] = useState(false);
  const t = useTranslations('header_section');

  return (
    <>
      <NavBlock open={isOpen} onLinkClick={() => setOpen(false)} />
      <button
        type="button"
        className={`hamburger${isOpen ? ' open' : ''}`}
        aria-expanded={isOpen}
        aria-label={t('menu')}
        onClick={() => setOpen((prev) => !prev)}
      />
    </>
  );
};
