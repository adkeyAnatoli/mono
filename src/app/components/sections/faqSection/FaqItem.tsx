'use client';

import { useState } from 'react';
import Image from 'next/image';
import style from './faqSection.module.css';

interface FaqItemProps {
  title: string;
  text: string;
}

const FaqItem = ({ title, text }: FaqItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`${style.faqBlock} ${isOpen ? style.faqBlockOpen : ''}`}>
      <div onClick={() => setIsOpen(!isOpen)} className={style.faqElement}>
        <span className={style.faqQuestion}>{title}</span>
        <Image
          width={17}
          height={9}
          src={isOpen ? '/svg/arrowUp.png' : '/svg/arrowDown.svg'}
          alt={isOpen ? 'Réduire' : 'Développer'}
        />
      </div>
      <div className={`${style.faqText} ${!isOpen ? style.hidden : ''}`}>
        {text}
      </div>
    </div>
  );
};

export default FaqItem;
