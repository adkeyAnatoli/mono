import React from 'react';
import style from './infoSectionAfterFaq.module.css';
import { ContentItem } from '@/src/app/interfaces/dataInterface';
import ContentBlockTable from '@/src/app/components/staticContent/ContentBlockTable';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';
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

function SectionCard({ section }: { section: StaticPageSection }) {
  return (
    <div className={style.surface}>
      <div className={style.block}>
        <h3 className="title-black title-small">{section.heading}</h3>
        {renderItems(section.content)}
      </div>
    </div>
  );
}

const InfoSectionAfterFaq = () => {
  const t = useTranslations('withdrawals');
  const data = {
    title: t('title'),
    content: t.raw('content') as ContentItem[],
    sections: (t.raw('sections') as StaticPageSection[]) ?? [],
  };

  return (
    <section className={style.section}>
      <div className={`${style.wrapper} container`}>
        <h2 className={`title-black ${style.sectionHeading}`}>
          {data.title}
        </h2>
        <div className={style.surface}>
          <div className={style.block}>{renderItems(data.content)}</div>
        </div>
        {data.sections.map((section) => (
          <SectionCard section={section} key={section.heading} />
        ))}
      </div>
    </section>
  );
};

export default InfoSectionAfterFaq;
