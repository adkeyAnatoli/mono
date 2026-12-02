'use client';
import React, { useCallback } from 'react';
import { useLocale } from 'next-intl';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

export function useCasinoRedirect() {
  const locale = useLocale() as Locale;

  return useCallback(
    (id: number, link: string) => {
      return (e: React.MouseEvent) => {
        if (e.defaultPrevented) return;
        e.preventDefault();
        sessionStorage.setItem('redirectLink', link);
        const path = getPathname({
          locale,
          href: {
            pathname: '/casino/[...id]',
            params: { id: [String(id)] },
          },
        });
        window.open(path, '_blank');
      };
    },
    [locale]
  );
}
