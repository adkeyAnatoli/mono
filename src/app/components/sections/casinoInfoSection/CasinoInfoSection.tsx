import React from 'react';
import style from './casinoInfoSection.module.css';
import { ContentItem } from '@/src/app/interfaces/dataInterface';
import { casinoInfo } from './copy';
import ContentBlockTable from '@/src/app/components/staticContent/ContentBlockTable';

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
  return (
    <section className={style.section}>
      <div className={`${style.wrapper} container`}>
        <div className={`${style.surface} ${style.accent}`}>
          <h2 className={`title-black ${style.sectionHeading}`}>
            {casinoInfo.title}
          </h2>
          <div className={style.firstBlock_text}>
            {contentToNodes(casinoInfo.content)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CasinoInfoSection;
