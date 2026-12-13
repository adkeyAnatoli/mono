import style from './faqSection.module.css';
import FaqAccordionList from './FaqAccordionList';
import { faqCopy } from './copy';

const FaqSection = () => {
  const faqData = faqCopy;

  return (
    <section className={style.section}>
      <div className="container">
        <h2 className="title-black">FAQ</h2>
        <FaqAccordionList items={faqData.faqList} />
      </div>
    </section>
  );
};

export default FaqSection;
