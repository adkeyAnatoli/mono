import style from './supportSection.module.css';
import data from '@/app/data/dataSupport.json';
import { ContentItem } from '@/app/interfaces/dataInterface';
import { ContentItems } from '@/app/components/ui/ContentItems';
import { plainContentText } from '@/app/utils/plainContentText';

const dataNew = data as {
  title: string;
  content: ContentItem[];
};

const SupportSection = () => {
  const title = plainContentText(dataNew.title);

  return (
    <section className={style.section}>
      <div className={`container ${style.inner}`}>
        <h2 className="title-black">{title}</h2>
        {dataNew.content.length > 0 ? (
          <div className={style.content}>
            <ContentItems items={dataNew.content} />
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default SupportSection;
