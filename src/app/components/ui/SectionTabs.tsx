'use client';

import * as Tabs from '@radix-ui/react-tabs';
import React from 'react';
import { ContentItem } from '@/app/interfaces/dataInterface';
import { ContentItems } from './ContentItems';
import styles from './sectionTabs.module.css';

export type SectionTabGroup = {
  title: string;
  items: ContentItem[];
};

type Props = {
  tabs: SectionTabGroup[];
  onDark?: boolean;
  headingClass?: string;
  className?: string;
};

export function SectionTabs({
  tabs,
  onDark = false,
  headingClass = 'title-black title-small',
  className,
}: Props) {
  if (tabs.length === 0) return null;

  const first = `tab-0`;

  return (
    <Tabs.Root
      className={`${styles.root}${onDark ? ` ${styles.onDark}` : ''} ${className ?? ''}`}
      defaultValue={first}
    >
      <Tabs.List className={styles.list} aria-label="Section tabs">
        {tabs.map((tab, index) => (
          <Tabs.Trigger
            key={index}
            className={styles.trigger}
            value={`tab-${index}`}
          >
            {tab.title}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {tabs.map((tab, index) => (
        <Tabs.Content
          key={index}
          className={styles.panel}
          value={`tab-${index}`}
        >
          <ContentItems
            items={tab.items}
            inlineHeadingClassName={headingClass}
          />
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
