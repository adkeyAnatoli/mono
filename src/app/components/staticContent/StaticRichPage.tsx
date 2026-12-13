import Footer from '@/src/app/components/layout/Footer';
import Header from '@/src/app/components/layout/Header';
import { ContentItem } from '@/src/app/interfaces/dataInterface';
import RenderContentItems from './RenderContentItems';
import style from './staticRichPage.module.css';
import BonusSection from '../sections/bonusSection/BonusSection';
import TopCasinoSection from '../sections/topCasinoSection/TopCasinoSection';
import FaqAccordionList from '../sections/faqSection/FaqAccordionList';
import {
  mapSectionsToFaqItems,
  StaticPageSection,
} from './mapSectionsToFaqItems';

type Props = {
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
  faqAccordion?: boolean;
};

export default function StaticRichPage({
  title,
  content,
  sections,
  faqAccordion = false,
}: Props) {
  const [sectionTitle = title] = title
    .split(/\s+-\s+|:/)
    .map((part) => part.trim());
  const faqItems =
    faqAccordion && sections.length > 0
      ? mapSectionsToFaqItems(sections)
      : null;

  return (
    <>
      <Header isHomePage={false} />
      <main>
        <BonusSection h1={title} />
        {/* <TopCasinoSection /> */}
        <section className={style.section}>
          <div className="wrapper container">
            <h2 className="title-black">{sectionTitle}</h2>
            <div className={style.flow}>
              {content.length > 0 ? (
                <div className={style.textBlock}>
                  <RenderContentItems items={content} />
                </div>
              ) : null}
              {faqItems ? (
                <FaqAccordionList items={faqItems} />
              ) : sections.length > 0 ? (
                <div className={style.sectionBlocks}>
                  {sections.map((section: StaticPageSection, index: number) => (
                    <div className={style.sectionBlock} key={index}>
                      <h2 className="title-black title-small">
                        {section.heading}
                      </h2>
                      <div className={style.textBlock}>
                        <RenderContentItems items={section.content} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
