import React from 'react';
import style from '../casinoInfoSection/casinoInfoSection.module.css';
import styleJ from './joiningSection.module.css';
import { joiningCopy } from './copy';
import { ContentItem } from '@/src/app/interfaces/dataInterface';
import ContentBlockTable from '@/src/app/components/staticContent/ContentBlockTable';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

type CopyBlock = {
  title: string;
  intro: ContentItem[];
  sections: StaticPageSection[];
  variant?: 'accent';
};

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
        <div
          className={
            item.hideMobileLabel
              ? `${styleJ.tableCard} ${styleJ.tableCardHideLabel}`
              : styleJ.tableCard
          }
          key={idx}
        >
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

function CopyBlockView({ block }: { block: CopyBlock }) {
  if (block.variant === 'accent') {
    return (
      <section className={style.section}>
        <div className={`${style.wrapper} container`}>
          <div className={`${style.surface} ${style.accent}`}>
            <div className={style.middleBlock}>
              <h2 className={`title-black ${style.sectionHeading}`}>
                {block.title}
              </h2>
              {renderItems(block.intro)}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={style.section}>
      <div className={`${style.wrapper} container`}>
        <div className={style.surface}>
          <div className={style.middleBlock}>
            <h2 className={`title-black ${style.sectionHeading}`}>
              {block.title}
            </h2>
            {renderItems(block.intro)}
          </div>
        </div>
        {block.sections.map((section) => (
          <div className={style.surface} key={section.heading}>
            <div className={style.middleBlock}>
              <h3 className="title-black title-small">{section.heading}</h3>
              {renderItems(section.content)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const JoiningSection = () => {
  return (
    <>
      {joiningCopy.blocks.map((block) => (
        <CopyBlockView block={block} key={block.title} />
      ))}
    </>
  );
};

export default JoiningSection;
