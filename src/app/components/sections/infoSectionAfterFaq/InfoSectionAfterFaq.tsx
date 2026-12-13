import React from 'react';
import style from './infoSectionAfterFaq.module.css';
import { ContentItem } from '@/src/app/interfaces/dataInterface';
import { infoAfterFaqCopy } from './copy';
import ContentBlockTable from '@/src/app/components/staticContent/ContentBlockTable';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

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

function SectionCard({ section }: { section: StaticPageSection }) {
  return (
    <div className={style.surface}>
      <h3 className="title-black title-small">{section.heading}</h3>
      {renderItems(section.content)}
    </div>
  );
}

const InfoSectionAfterFaq = () => {
  const data = infoAfterFaqCopy;
  const [firstSection, ...restSections] = data.sections;

  return (
    <section className={style.section}>
      <div className={`${style.wrapper} container`}>
        <h2 className={`title-black ${style.sectionHeading}`}>{data.title}</h2>
        {data.content.length > 0 ? (
          <div className={style.surface}>
            <div className={style.block}>{renderItems(data.content)}</div>
          </div>
        ) : null}
        {firstSection ? (
          <div className={style.subsections}>
            <SectionCard section={firstSection} />
            {restSections.length > 0 ? (
              <div className={style.grid}>
                {restSections.map((section) => (
                  <SectionCard section={section} key={section.heading} />
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default InfoSectionAfterFaq;
