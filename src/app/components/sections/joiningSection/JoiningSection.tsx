import React from 'react';
import style from '../casinoInfoSection/casinoInfoSection.module.css';
import styleJ from './joiningSection.module.css';
import { joiningCopy } from './copy';
import { ContentItem } from '@/src/app/interfaces/dataInterface';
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
        <div className={styleJ.tableCard} key={idx}>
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

function ContentCard({
  intro,
  sections,
}: {
  intro: ContentItem[];
  sections: StaticPageSection[];
}) {
  return (
    <div className={`${style.surface} ${styleJ.card}`}>
      {intro.length > 0 ? (
        <div className={style.middleBlock}>{renderItems(intro)}</div>
      ) : null}
      {sections.map((section) => (
        <div className={style.middleBlock} key={section.heading}>
          <h3 className="title-black title-small">{section.heading}</h3>
          {renderItems(section.content)}
        </div>
      ))}
    </div>
  );
}

function CopySection({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: ContentItem[];
  sections: StaticPageSection[];
}) {
  return (
    <section className={style.section}>
      <div className={`${style.wrapper} container`}>
        <h2 className={`title-black ${style.sectionHeading}`}>{title}</h2>
        <ContentCard intro={intro} sections={sections} />
      </div>
    </section>
  );
}

const JoiningSection = () => {
  return (
    <>
      <CopySection
        title={joiningCopy.joiningTitle}
        intro={joiningCopy.joiningIntro}
        sections={joiningCopy.mainSections}
      />
      <CopySection
        title={joiningCopy.movingMoneyTitle}
        intro={joiningCopy.movingMoneyIntro}
        sections={joiningCopy.lastSections}
      />
    </>
  );
};

export default JoiningSection;
