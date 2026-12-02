'use client';

import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { ContentItems } from './ContentItems';
import { SectionTabs, SectionTabGroup } from './SectionTabs';
import styles from './sectionCardsSlider.module.css';
import 'swiper/css';
import 'swiper/css/navigation';

type Props = {
  cards: SectionTabGroup[];
  headingClass?: string;
};

export function SectionCardsSlider({
  cards,
  headingClass = 'title-black title-small',
}: Props) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  if (cards.length === 0) return null;

  const syncEdges = (swiper: SwiperType) => {
    setAtStart(swiper.isBeginning);
    setAtEnd(swiper.isEnd);
  };

  return (
    <div className={styles.root}>
      <div className={styles.desktopOnly}>
        <div className={styles.head}>
          <button
            ref={prevRef}
            type="button"
            className={`${styles.navBtn} ${styles.navBtnPrev}${atStart ? ` ${styles.navBtnDisabled}` : ''}`}
            aria-label="Previous"
          />
          <button
            ref={nextRef}
            type="button"
            className={`${styles.navBtn} ${styles.navBtnNext}${atEnd ? ` ${styles.navBtnDisabled}` : ''}`}
            aria-label="Next"
          />
        </div>
        <Swiper
          className={styles.swiper}
          modules={[Navigation]}
          slidesPerView={2}
          spaceBetween={48}
          watchOverflow
          onBeforeInit={(swiper) => {
            const nav = swiper.params.navigation;
            if (nav && typeof nav === 'object') {
              nav.prevEl = prevRef.current;
              nav.nextEl = nextRef.current;
            }
          }}
          onSwiper={(swiper) => {
            syncEdges(swiper);
            if (
              swiper.params.navigation &&
              typeof swiper.params.navigation === 'object'
            ) {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiper.navigation.init();
              swiper.navigation.update();
            }
          }}
          onSlideChange={syncEdges}
          onReachBeginning={syncEdges}
          onReachEnd={syncEdges}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
        >
          {cards.map((card, index) => (
            <SwiperSlide key={index} className={styles.slide}>
              <article className={styles.card}>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <div className={styles.cardBody}>
                  <ContentItems
                    items={card.items}
                    inlineHeadingClassName={headingClass}
                  />
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className={styles.mobileOnly}>
        <SectionTabs tabs={cards} onDark headingClass={headingClass} />
      </div>
    </div>
  );
}
