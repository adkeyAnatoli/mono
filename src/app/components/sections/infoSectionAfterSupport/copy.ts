import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

export const infoAfterSupportCopy: {
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
} = {
  title: 'Professional Help',
  content: [
    {
      type: 'table',
      headers: ['Organisation', 'Support services', 'Contact details'],
      rows: [
        [
          'Gambling Help Online',
          'Free and confidential gambling counselling, available 24/7',
          'gamblinghelponline.org.au · 1800 858 858',
        ],
        [
          'Gamblers Anonymous Australia',
          'Peer support groups, online and in-person recovery meetings',
          'gaaustralia.org.au',
        ],
        [
          'National Debt Helpline',
          'Free financial counselling and assistance with gambling-related debt',
          'ndh.org.au · 1800 007 007',
        ],
      ],
    },
  ],
  sections: [],
};
