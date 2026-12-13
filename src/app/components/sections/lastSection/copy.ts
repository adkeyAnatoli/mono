import type {
  ContentItem,
  LastSectionTable,
} from '@/src/app/interfaces/dataInterface';

export const lastSectionCopy: {
  title: string;
  content: ContentItem[];
  tables: LastSectionTable[];
} = {
  title: 'Key Features',
  content: [
    {
      type: 'table',
      headers: ['Parameter', 'Details'],
      rows: [
        ['Established', '2023'],
        ['Operator', 'Cavolo Boss Limitada'],
        ['Gambling licence', 'Anjouan, ALSI-082404002-FI1'],
        ['Original operating company', 'Golden Reels B.V.'],
        ['Game catalogue', '5,300 games'],
        ['Software providers', '60+'],
        ['Welcome package', 'Three deposit bonuses'],
        ['VIP programme', '21 levels across 9 ranks'],
        ['VIP rebate', 'Up to 5% of the theoretical house edge'],
        ['Daily reload', 'Available without additional wagering'],
        ['Account currency', 'AUD'],
        ['Interface language', 'English'],
        ['Age requirement', '18+'],
      ],
    },
  ],
  tables: [],
};
