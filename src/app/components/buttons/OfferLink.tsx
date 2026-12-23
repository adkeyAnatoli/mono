import Link from 'next/link';
import React, { ReactNode } from 'react';

type Props = {
  id: number;
  className?: string;
  children: ReactNode;
};

export default function OfferLink({ id, className, children }: Props) {
  return (
    <Link
      href={`/casino/${id}`}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </Link>
  );
}
