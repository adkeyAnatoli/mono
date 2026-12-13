import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

export const infoAfterFaqCopy: {
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
} = {
  title: 'Exploring the Casino Game Catalogue',
  content: [
    {
      type: 'paragraph',
      text: 'The catalogue contains 5,300 games from more than 60 developers, including Pragmatic Play, Play’n GO and Quickspin. Selected pokies feature an achievement system that rewards players for completing specific in-game challenges.',
    },
  ],
  sections: [
    {
      heading: 'Pokies and Featured Collections',
      content: [
        {
          type: 'paragraph',
          text: 'The pokies lobby groups games according to their mechanics and popularity:',
        },
        {
          type: 'list-dotted',
          items: [
            'Popular: Established titles such as Sweet Bonanza and Gates of Olympus.',
            'New releases: Recently introduced games from participating developers.',
            'Megaways: Pokies with a variable number of winning combinations.',
            'Hold & Win: Games featuring respins and collectible cash symbols.',
            'Bonus Buy: Titles with direct access to bonus rounds at an additional cost.',
            'Jackpots: Pokies with fixed or progressive prizes.',
          ],
        },
      ],
    },
    {
      heading: 'Live Casino and Table Games',
      content: [
        {
          type: 'paragraph',
          text: 'The live section covers roulette, blackjack, baccarat, poker and interactive game shows. Evolution, Vivo Gaming and Pragmatic Play Live supply titles such as Immersive Roulette, Blackjack Party and Monopoly Live.',
        },
        {
          type: 'paragraph',
          text: 'For Golden Reels Casino play without a live dealer, the electronic table game catalogue offers video poker, European roulette and multiple blackjack variations.',
        },
      ],
    },
    {
      heading: 'Sportsbook',
      content: [
        {
          type: 'paragraph',
          text: 'The bookmaker section covers more than 40 sporting disciplines. Its markets include AFL, rugby, cricket, football, tennis and basketball, alongside esports events such as Counter-Strike and Dota 2.',
        },
      ],
    },
  ],
};
