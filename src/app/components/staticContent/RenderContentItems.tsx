import { ContentItem } from '@/src/app/interfaces/dataInterface';
import ContentBlockTable from './ContentBlockTable';
import lastStyle from '../sections/lastSection/lastSection.module.css';

export default function RenderContentItems({
  items,
}: {
  items: ContentItem[];
}) {
  return (
    <>
      {items.map((item: ContentItem, idx: number) => {
        if (item.type === 'heading') {
          return (
            <h3 className="title-black title-small" key={idx}>
              {item.text}
            </h3>
          );
        }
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
            <div className={lastStyle.tableMobFullWidth} key={idx}>
              <ContentBlockTable
                headers={item.headers}
                rows={item.rows}
                variant={item.variant}
                bonusesMobileBg={item.bonusesMobileBg}
                zebra={false}
              />
            </div>
          );
        }
        return null;
      })}
    </>
  );
}
