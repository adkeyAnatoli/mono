import Footer from '@/app/components/layout/Footer';
import Header from '@/app/components/layout/Header';
import { ContentItem } from '@/app/interfaces/dataInterface';
import { ContentItems } from '@/app/components/ui/ContentItems';
import style from './staticRichPage.module.css';
import BonusSection from '../sections/bonusSection/BonusSection';
import TopCasinoSection from '../sections/topCasinoSection/TopCasinoSection';
import FaqAccordionList from '../sections/faqSection/FaqAccordionList';
import { getTranslations } from 'next-intl/server';
import type { FaqItem } from '@/app/data/pageTypes';

type PageSection = { heading: string; content: ContentItem[] };

type Props = {
  locale: string;
  namespace: string;
  faqAccordion?: boolean;
  showTopCasino?: boolean;
};

export default async function StaticRichPage({
  locale,
  namespace,
  faqAccordion = false,
  showTopCasino = true,
}: Props) {
  const t = await getTranslations({ locale, namespace });
  const title = t('title');
  const content = (t.raw('content') as ContentItem[]) || [];
  const sections = (t.raw('sections') as PageSection[]) || [];
  const faq = faqAccordion
    ? ((t.raw('faq') as FaqItem[] | undefined) ?? [])
    : null;

  return (
    <>
      <Header isHomePage={false} />
      <main>
        <BonusSection h1={title} />
        {showTopCasino ? <TopCasinoSection /> : null}
        <section className={style.section}>
          <div className="wrapper container">
            <div className={style.flow}>
              <h2 className={`title-black ${style.pageHeading}`}>{title}</h2>
              {content.length > 0 ? (
                <div className={style.textBlock}>
                  <ContentItems
                    items={content}
                    inlineHeadingClassName="title-black title-small"
                  />
                </div>
              ) : null}
              {faq && faq.length > 0 ? (
                <FaqAccordionList items={faq} />
              ) : sections.length > 0 ? (
                <div className={style.sectionBlocks}>
                  {sections.map((section, index) => (
                    <div className={style.sectionBlock} key={index}>
                      <h2 className="title-black title-small">
                        {section.heading}
                      </h2>
                      <div className={style.textBlock}>
                        <ContentItems
                          items={section.content}
                          inlineHeadingClassName="title-black title-small"
                        />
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
