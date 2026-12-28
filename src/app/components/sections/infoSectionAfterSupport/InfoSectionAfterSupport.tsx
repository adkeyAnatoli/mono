import React from 'react';
import { infoAfterSupportCopy } from './copy';
import style from './infoSectionAfterSupport.module.css';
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
        <div className={style.tableCard} key={idx}>
          <ContentBlockTable
            headers={item.headers}
            rows={item.rows}
            variant={item.variant}
            bonusesMobileBg={item.bonusesMobileBg}
          />
        </div>
      );
    }
    return null;
  });
}

const InfoSectionAfterSupport = () => {
  const data = infoAfterSupportCopy;

  return (
    <section className={style.section}>
      <div className={`${style.wrapper} container`}>
        {data.blocks.map((block) => (
          <React.Fragment key={block.title}>
            <div className={style.card}>
              <h2 className={`title-black ${style.sectionHeading}`}>
                {block.title}
              </h2>
              {renderItems(block.content)}
            </div>
            {block.sections.map((section) => (
              <div className={style.card} key={section.heading}>
                <h3 className="title-black title-small">{section.heading}</h3>
                {renderItems(section.content)}
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default InfoSectionAfterSupport;
