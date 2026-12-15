import React from 'react';
import style from './appSection.module.css';
import { appCopy } from './copy';
import { ContentItem } from '@/src/app/interfaces/dataInterface';
import ContentBlockTable from '@/src/app/components/staticContent/ContentBlockTable';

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
  return (
    <section id="mobile" className={style.section}>
      <div className={`container ${style.columnWrap}`}>
        <div className={style.blueWrap}>
          <h2 className={`title-black ${style.sectionHeading}`}>
            {appCopy.title}
          </h2>
          <div className={style.firstBlock_text}>
            {renderItems(appCopy.content)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppSection;
