import React from 'react';
import style from './casinoInfoSection.module.css';
import Image from 'next/image';
import { ContentItem } from '@/src/app/interfaces/dataInterface';
import { casinoInfo } from './copy';
import ContentBlockTable from '@/src/app/components/staticContent/ContentBlockTable';
import { siteMeta } from '@/src/app/siteMeta';

function contentToNodes(items: ContentItem[]) {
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

const CasinoInfoSection = () => {
  const WIDTH_IMG = 420;
  const HEIGHT_IMG = 280;
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME;

  const h1 = siteMeta.h1;
  const sectionTitle = h1.split(':')[0]?.trim() ?? h1;

  return (
    <section className={style.section}>
      <div className={`${style.wrapper} container`}>
        <h2 className={`title-black ${style.sectionHeading}`}>
          {sectionTitle}
        </h2>
        <div className={style.surface}>
          <div className={style.firstBlock}>
            <div className={style.firstBlock_image}>
              <Image
                src="/sectionImg/slot3.webp"
                width={WIDTH_IMG}
                height={HEIGHT_IMG}
                alt={`${siteName} Desktop`}
                title={`${siteName} Desktop`}
                loading='lazy'
              />
            </div>
            <div className={style.firstBlock_text}>
              {contentToNodes(casinoInfo.intro)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CasinoInfoSection;
