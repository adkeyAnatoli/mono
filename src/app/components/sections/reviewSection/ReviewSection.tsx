import React from 'react';
import style from './reviewSection.module.css';
import { ContentItem } from '@/src/app/interfaces/dataInterface';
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
    return null;
  });
}

const ReviewSection = () => {
  const t = useTranslations('verdict');
  const data = {
    title: t('title'),
    content: t.raw('content') as ContentItem[],
    sections: (t.raw('sections') as StaticPageSection[]) ?? [],
    reviews:
      (t.raw('reviews') as { title: string; text: string; author: string }[]) ??
      [],
  };

  return (
    <section className={style.section}>
      <div className={`${style.wrapper} container`}>
        <h2 className={`title-black ${style.sectionHeading}`}>
          {data.title}
        </h2>
        <div className={style.card}>
          <div className={style.lead}>{renderItems(data.content)}</div>
          {data.sections.map((section) => (
            <div className={style.block} key={section.heading}>
              <h3 className="title-black title-small">{section.heading}</h3>
              {renderItems(section.content)}
            </div>
          ))}
          {data.reviews.length > 0 ? (
            <div className={style.quotes}>
              {data.reviews.map((review) => (
                <article className={style.quote} key={review.author}>
                  <h4 className="title-h4">{review.title}</h4>
                  <div className={style.quoteBlock}>
                    {review.text ? (
                      <p className={style.quoteText}>{review.text}</p>
                    ) : null}
                    <p className={style.author}>{review.author}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
