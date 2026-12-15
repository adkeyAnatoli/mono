import style from './faqSection.module.css';
import FaqAccordionList from './FaqAccordionList';
import { faqCopy } from './copy';

const FaqSection = () => {
  const faqData = faqCopy;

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
