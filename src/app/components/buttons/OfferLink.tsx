'use client';

import { Link } from '@/src/i18n/navigation';
import React, { ReactNode } from 'react';

type Props = {
  id: number;
  className?: string;
  children: ReactNode;
};

export default function OfferLink({ id, className, children }: Props) {
  if (!id) {
    return <span className={className}>{children}</span>;
  }

  return (
    <Link
      href={{
        pathname: '/casino/[...id]',
        params: { id: [String(id)] },
      }}
      target="_blank"
      rel="noopener noreferrer"
      prefetch={false}
      className={className}
    >
      {children}
    </Link>
  );
}
