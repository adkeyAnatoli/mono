import React from 'react';
import style from './reviewSection.module.css';
import { reviewCopy } from './copy';
import { ContentItem } from '@/src/app/interfaces/dataInterface';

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
  const data = reviewCopy;

  return (
    <section className={style.section}>
      <div className={`${style.wrapper} container`}>
        <div className={style.card}>
          <div className={style.lead}>
            <h2 className={`title-black ${style.sectionHeading}`}>
              {data.title}
            </h2>
            {renderItems(data.content)}
          </div>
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
