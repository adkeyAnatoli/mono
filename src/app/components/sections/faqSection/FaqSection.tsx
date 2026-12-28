import style from './faqSection.module.css';
import FaqAccordionList from './FaqAccordionList';
import { useTranslations } from 'next-intl';
import type { FaqAccordionItem } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

const FaqSection = () => {
  const t = useTranslations('faqSection');
  const faqData = {
    title: t('title'),
    faqList: t.raw('faqList') as FaqAccordionItem[],
  };

  return (
    <section className={style.section}>
      <div className="container">
        <h2 className="title-black">{faqData.title}</h2>
        <FaqAccordionList items={faqData.faqList} />
      </div>
    </section>
  );
};

export default FaqSection;
