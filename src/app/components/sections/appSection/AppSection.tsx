import React from 'react';
import style from './appSection.module.css';
import Image from 'next/image';
import { ContentItem } from '@/src/app/interfaces/dataInterface';
import ContentBlockTable from '@/src/app/components/staticContent/ContentBlockTable';
import { useTranslations } from 'next-intl';

function renderItems(items: ContentItem[]) {
  return items.map((item: ContentItem, idx: number) => {
    if (item.type === 'paragraph') {
      return (
        <p className="text" key={idx}>
          {item.text}
        </p>
      );
    }
    if (item.type === 'list-dotted') {
      return (
        <ul key={idx}>
          {item.items!.map((listItem, liIndex) => (
            <li className="text" key={liIndex}>
              {listItem}
            </li>
          ))}
        </ul>
      );
    }
    if (item.type === 'list-number') {
      return (
        <ol key={idx}>
          {item.items!.map((listItem, liIndex) => (
            <li className="text" key={liIndex}>
              {listItem}
            </li>
          ))}
        </ol>
      );
    }
    if (item.type === 'table') {
      return (
        <ContentBlockTable
          key={idx}
          headers={item.headers}
          rows={item.rows}
          variant={item.variant}
          bonusesMobileBg={item.bonusesMobileBg}
        />
      );
    }
    return null;
  });
}

const AppSection: React.FC = () => {
  const WIDTH_IMG = 550;
  const HEIGHT_IMG = 670;
  const WIDTH_IMG_MOBILE = 536;
  const HEIGHT_IMG_MOBILE = 310;
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME;
  const t = useTranslations('mobile');
  const content = t.raw('content') as ContentItem[];

  return (
    <section id="mobile" className={style.section}>
      <div className={`container ${style.columnWrap}`}>
        <h2 className={`title-black ${style.sectionHeading}`}>{t('title')}</h2>
        <div className={style.promoRow}>
          <div className={style.imgColumn}>
            <Image
              className={style.hiddenImg}
              src="/sectionImg/slot4-mobile.webp"
              width={WIDTH_IMG_MOBILE}
              height={HEIGHT_IMG_MOBILE}
              alt={`${siteName} Mobile`}
              title={`${siteName} Mobile`}
              loading="lazy"
            />
            <Image
              className={style.desktopImg}
              src="/sectionImg/slot4.webp"
              width={WIDTH_IMG}
              height={HEIGHT_IMG}
              alt={`${siteName} Mobile`}
              title={`${siteName} Mobile`}
              loading="lazy"
            />
          </div>
          <div className={style.blueWrap}>
            <div className={style.firstBlock_text}>{renderItems(content)}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppSection;
