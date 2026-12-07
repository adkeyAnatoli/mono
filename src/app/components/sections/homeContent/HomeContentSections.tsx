import type { ReactNode } from 'react';
import Image from 'next/image';
import { ContentItem } from '@/app/interfaces/dataInterface';
import { ContentItems } from '@/app/components/ui/ContentItems';
import { SectionTabs, SectionTabGroup } from '@/app/components/ui/SectionTabs';
import { SectionCardsSlider } from '@/app/components/ui/SectionCardsSlider';
import FaqAccordionList from '@/app/components/sections/faqSection/FaqAccordionList';
import { isQuickAnswersHeading, mapQuickAnswersToFaq } from './mapQuickAnswers';
import style from './homeContent.module.css';

export type HomePageSection = {
  heading: string;
  content: ContentItem[];
};

type Props = {
  intro: ContentItem[];
  sections: HomePageSection[];
  brandTitle?: string;
  gamesSlot?: ReactNode;
  gamesAfterIndex?: number;
};

const DARK_SECTION_INDEXES = new Set([2, 4, 6, 8, 10, 12, 14]);

const TAB_SECTION_INDEXES = new Set([3, 5]);

const CARD_SLIDER_INDEX = 10;

  const siteName = process.env.NEXT_PUBLIC_SITE_NAME;

const SECTION_IMAGES: Record<number, string> = {
  2: '/sectionImg/slot4.webp',
};

const FAQ_IMAGE = '/sectionImg/slot3-mobile.webp';

function isListItem(item: ContentItem | undefined): item is ContentItem {
  return !!item && (item.type === 'list-dotted' || item.type === 'list-number');
}

function isFinalWordHeading(heading: string): boolean {
  const value = heading.toLowerCase();
  return (
    value.includes('short final word') || value.includes('mot de conclusion')
  );
}

function splitH3Groups(content: ContentItem[]): {
  lead: ContentItem[];
  groups: SectionTabGroup[];
  trailing: ContentItem[];
} {
  const firstH3 = content.findIndex(
    (item) => item.type === 'heading' && item.level === 3
  );
  if (firstH3 < 0) {
    return { lead: content, groups: [], trailing: [] };
  }

  const lead = content.slice(0, firstH3);
  const groups: SectionTabGroup[] = [];
  let current: SectionTabGroup | null = null;

  for (let i = firstH3; i < content.length; i += 1) {
    const item = content[i];
    if (item.type === 'heading' && item.level === 3) {
      if (current) groups.push(current);
      current = { title: item.text, items: [] };
      continue;
    }
    if (!current) continue;
    current.items.push(item);
  }
  if (current) groups.push(current);

  return { lead, groups, trailing: [] };
}

function renderSplitLists(
  content: ContentItem[],
  headingClass: string
): ReactNode | null {
  const groups: { label?: ContentItem; list: ContentItem }[] = [];
  let i = 0;

  while (i < content.length) {
    const item = content[i];
    if (
      item.type === 'paragraph' &&
      content[i + 1] &&
      isListItem(content[i + 1])
    ) {
      groups.push({ label: item, list: content[i + 1] });
      i += 2;
      continue;
    }
    if (isListItem(item)) {
      groups.push({ list: item });
      i += 1;
      continue;
    }
    break;
  }

  if (groups.length < 2) return null;

  const consumed = groups.reduce(
    (count, group) => count + (group.label ? 2 : 1),
    0
  );
  const trailing = content.slice(consumed);

  return (
    <>
      <div className={style.splitLists}>
        {groups.map((group, index) => (
          <div key={index}>
            <ContentItems
              items={group.label ? [group.label, group.list] : [group.list]}
              inlineHeadingClassName={headingClass}
            />
          </div>
        ))}
      </div>
      {trailing.length > 0 ? (
        <ContentItems items={trailing} inlineHeadingClassName={headingClass} />
      ) : null}
    </>
  );
}

function SectionBody({
  content,
  headingClass,
  mode = 'stack',
  onDark = false,
}: {
  content: ContentItem[];
  headingClass: string;
  mode?: 'stack' | 'tabs' | 'cards';
  onDark?: boolean;
}) {
  if (mode === 'tabs' || mode === 'cards') {
    const { lead, groups, trailing } = splitH3Groups(content);
    if (groups.length >= 2) {
      return (
        <div className={style.content}>
          {lead.length > 0 ? (
            <ContentItems items={lead} inlineHeadingClassName={headingClass} />
          ) : null}
          {mode === 'cards' ? (
            <SectionCardsSlider cards={groups} headingClass={headingClass} />
          ) : (
            <SectionTabs
              tabs={groups}
              onDark={onDark}
              headingClass={headingClass}
            />
          )}
          {trailing.length > 0 ? (
            <ContentItems
              items={trailing}
              inlineHeadingClassName={headingClass}
            />
          ) : null}
        </div>
      );
    }
  }

  let splitStart = -1;
  for (let i = 0; i < content.length - 1; i += 1) {
    if (content[i].type === 'paragraph' && isListItem(content[i + 1])) {
      const nextPair =
        content[i + 2]?.type === 'paragraph' && isListItem(content[i + 3]);
      if (nextPair) {
        splitStart = i;
        break;
      }
    }
  }

  if (splitStart < 0) {
    return (
      <div className={style.content}>
        <ContentItems items={content} inlineHeadingClassName={headingClass} />
      </div>
    );
  }

  const lead = content.slice(0, splitStart);
  const rest = content.slice(splitStart);
  const split = renderSplitLists(rest, headingClass);

  return (
    <div className={style.content}>
      {lead.length > 0 ? (
        <ContentItems items={lead} inlineHeadingClassName={headingClass} />
      ) : null}
      {split}
    </div>
  );
}

function SideArt({ src, onDark = false }: { src: string; onDark?: boolean }) {
  return (
    <div className={style.sideArt} aria-hidden>
      <Image
        className={`${style.sideArtImg}${onDark ? ` ${style.sideArtImgOnDark}` : ''}`}
        src={src}
        alt={`Casino in ${siteName}`}
        title={`Casino in ${siteName}`}
        width={280}
        height={280}
      />
    </div>
  );
}

export default function HomeContentSections({
  intro,
  sections,
  brandTitle,
  gamesSlot,
}: Props) {
  const firstSection = sections[0];
  const restSections = sections.slice(1);

  return (
    <>
      <section className={style.section}>
        <div className="container">
          {brandTitle ? (
            <h2 className={`title-black ${style.brandTitle}`}>{brandTitle}</h2>
          ) : null}

          <div className={style.card}>
            {Array.isArray(intro) && intro.length > 0 ? (
              <div className={style.leadRow}>
                <div className={style.content}>
                  <ContentItems
                    items={intro}
                    inlineHeadingClassName="title-black title-small"
                  />
                </div>
                <SideArt src="/sectionImg/slot3.webp" />
              </div>
            ) : null}

            {firstSection ? (
              <div className={style.innerBlock}>
                <h2 className={`title-black ${style.sectionHeading}`}>
                  {firstSection.heading}
                </h2>
                <SectionBody
                  content={firstSection.content}
                  headingClass="title-black title-small"
                />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {gamesSlot}

      {restSections.map((section, offset) => {
        const index = offset + 1;
        const isDark = DARK_SECTION_INDEXES.has(index);
        const isFinal = isFinalWordHeading(section.heading);
        const headingClass =
          isDark || isFinal
            ? 'title-white title-small'
            : 'title-black title-small';
        const isFaq = isQuickAnswersHeading(section.heading);
        const imageSrc = SECTION_IMAGES[index];
        const faqItems = isFaq ? mapQuickAnswersToFaq(section.content) : [];
        const bodyMode = TAB_SECTION_INDEXES.has(index)
          ? 'tabs'
          : index === CARD_SLIDER_INDEX
            ? 'cards'
            : 'stack';

        if (isFinal) {
          const finalText = section.content
            .filter((item) => item.type === 'paragraph')
            .map((item) => (item.type === 'paragraph' ? item.text : ''))
            .join(' ');
          return (
            <section
              key={`wrap-${index}`}
              className={`${style.section} ${style.finalBand}`}
            >
              <div className="container">
                <h2 className={style.visuallyHidden}>{section.heading}</h2>
                <p className={style.finalText}>{finalText}</p>
              </div>
            </section>
          );
        }

        return (
          <section
            key={`wrap-${index}`}
            className={`${style.section}${isDark ? ` ${style.sectionDark}` : ''}`}
          >
            <div className="container">
              {isFaq ? (
                <>
                  <h2 className={`title-black ${style.brandTitle}`}>FAQ</h2>
                  <div className={style.faqRow}>
                    <div className={style.faqCol}>
                      <FaqAccordionList items={faqItems} />
                    </div>
                    <SideArt src={FAQ_IMAGE} />
                  </div>
                </>
              ) : isDark ? (
                <div className={imageSrc ? style.leadRow : undefined}>
                  <div className={style.darkBody}>
                    <h2 className={`title-white ${style.brandTitle}`}>
                      {section.heading}
                    </h2>
                    <SectionBody
                      content={section.content}
                      headingClass={headingClass}
                      mode={bodyMode}
                      onDark
                    />
                  </div>
                  {imageSrc ? <SideArt src={imageSrc} onDark /> : null}
                </div>
              ) : (
                <>
                  <h2 className={`title-black ${style.brandTitle}`}>
                    {section.heading}
                  </h2>
                  <SectionBody
                    content={section.content}
                    headingClass={headingClass}
                    mode={bodyMode}
                  />
                </>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}
