import React from 'react';
import style from './supportSection.module.css';
import lastStyle from '../lastSection/lastSection.module.css';
import { ContentItem } from '@/src/app/interfaces/dataInterface';
import { supportCopy } from './copy';
import ContentBlockTable from '@/src/app/components/staticContent/ContentBlockTable';

type Segment =
  | { kind: 'copy'; items: ContentItem[] }
  | { kind: 'table'; item: ContentItem & { type: 'table' } };

function segmentsFromContent(items: ContentItem[]): Segment[] {
  const segments: Segment[] = [];
  let bucket: ContentItem[] = [];

  const flushBucket = () => {
    if (bucket.length > 0) {
      segments.push({ kind: 'copy', items: bucket });
      bucket = [];
    }
  };

  items.forEach((item) => {
    if (item.type === 'table') {
      flushBucket();
      segments.push({ kind: 'table', item });
    } else {
      bucket.push(item);
    }
  });
  flushBucket();
  return segments;
}

function renderContentItems(items: ContentItem[]) {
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

const SupportSection = () => {
  const segments = segmentsFromContent(supportCopy.content);

  return (
    <section className={style.section}>
      <div className={`${style.wrapper} container`}>
        <h2 className="title-black">{supportCopy.title}</h2>
        {segments.map((seg, segIdx) => {
          if (seg.kind === 'copy') {
            return (
              <div key={`copy-${segIdx}`} className={style.textBlock}>
                {renderContentItems(seg.items)}
              </div>
            );
          }
          return (
            <div
              className={lastStyle.tableMobFullWidth}
              key={`table-${segIdx}`}
            >
              <ContentBlockTable
                headers={seg.item.headers}
                rows={seg.item.rows}
                variant={seg.item.variant}
                bonusesMobileBg={seg.item.bonusesMobileBg}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SupportSection;
