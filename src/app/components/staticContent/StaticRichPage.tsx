import Footer from '@/src/app/components/layout/Footer';
import Header from '@/src/app/components/layout/Header';
import { ContentItem } from '@/src/app/interfaces/dataInterface';
import RenderContentItems from './RenderContentItems';
import style from './staticRichPage.module.css';
import BonusSection from '../sections/bonusSection/BonusSection';
import FaqAccordionList from '../sections/faqSection/FaqAccordionList';
import {
  FaqAccordionItem,
  StaticPageSection,
} from './mapSectionsToFaqItems';
import { getTranslations } from 'next-intl/server';

type Props = {
  locale: string;
  namespace: string;
  faqAccordion?: boolean;
  faqAfterSections?: boolean;
};

export default async function StaticRichPage({
  locale,
  namespace,
  faqAccordion = false,
  faqAfterSections = false,
}: Props) {
  const t = await getTranslations({ locale, namespace });
  const title = t('title');
  const content = t.raw('content') as ContentItem[];
  const sections = t.raw('sections') as StaticPageSection[];
  const faqList = faqAccordion
    ? ((t.raw('faqList') as FaqAccordionItem[] | undefined) ?? null)
    : null;
  const faqTitle =
    faqAfterSections && t.has('faqTitle') ? t('faqTitle') : null;
  const [sectionTitle = title] = title
    .split(/\s+-\s+|:/)
    .map((part) => part.trim());
  const showSections =
    Array.isArray(sections) &&
    sections.length > 0 &&
    (!faqAccordion || faqAfterSections);
  const showFaq = Boolean(faqList && faqList.length > 0);

  return (
    <>
      <Header isHomePage={false} />
      <main>
        <BonusSection h1={title} />
        <section className={style.section}>
          <div className="wrapper container">
            <h2 className="title-black">{sectionTitle}</h2>
            <div className={style.flow}>
              {Array.isArray(content) && content.length > 0 ? (
                <div className={style.textBlock}>
                  <RenderContentItems items={content} />
                </div>
              ) : null}
              {showSections ? (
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
              {showFaq && faqList ? (
                <div className={style.sectionBlock}>
                  {faqTitle ? (
                    <h2 className="title-black title-small">{faqTitle}</h2>
                  ) : null}
                  <FaqAccordionList items={faqList} />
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
