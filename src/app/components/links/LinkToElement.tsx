'use client';

import React, { ReactNode } from 'react';
import { scrollToBlock } from '@/app/utils/scrollToBlock';

type Props = {
  children?: ReactNode;
};

const LinkToElement: React.FC<Props> = ({ children }) => {
  return (
    <p style={{ cursor: 'pointer' }} onClick={() => scrollToBlock()}>
      {children}
    </p>
  );
};

export default LinkToElement;
