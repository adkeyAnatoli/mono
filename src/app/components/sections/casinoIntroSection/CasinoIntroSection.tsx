import Image from 'next/image';
import styles from './casinoIntroSection.module.css';
import data from '@/app/data/dataCasinoIntro.json';
import { ContentItem, ContentSection } from '@/app/interfaces/dataInterface';
import { ContentItems } from '@/app/components/ui/ContentItems';
import { plainContentText } from '@/app/utils/plainContentText';

const dataNew = data as {
  title: string;
  image: { src: string; alt: string };
  highlights: string[];
  content: ContentItem[];
  whoWeAre: ContentSection;
};

const CasinoIntroSection = () => {
  const title = plainContentText(dataNew.title);

  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <h2 className={styles.title}>{title}</h2>

        <div className={styles.imageWrap}>
          <Image
            className={styles.imageDesktop}
            src="/sectionImg/slot3.webp"
            alt={dataNew.image.alt}
            title={dataNew.image.alt}
            width={694}
            height={520}
            sizes="(max-width: 768px) 0px, 420px"
          />
          <Image
            className={styles.imageMobile}
            src="/sectionImg/slot3-mobile.webp"
            alt={dataNew.image.alt}
            title={dataNew.image.alt}
            width={404}
            height={303}
            sizes="(max-width: 768px) 280px, 0px"
          />
        </div>

        {dataNew.content.length > 0 ? (
          <div className={styles.content}>
            <ContentItems items={dataNew.content} />
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default CasinoIntroSection;
