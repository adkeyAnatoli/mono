import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

export const joiningCopy: {
  joiningTitle: string;
  joiningIntro: ContentItem[];
  mainSections: StaticPageSection[];
  movingMoneyTitle: string;
  movingMoneyIntro: ContentItem[];
  lastSections: StaticPageSection[];
} = {
  joiningTitle: 'VIP Programme with 21 Levels and Daily Rewards',
  joiningIntro: [
    {
      type: 'paragraph',
      text: 'The VIP programme covers nine ranks and 21 levels, from Novice to Eternal. After your first Golden Reels Casino login, you start at Novice and progress through the ranks by placing qualifying wagers.',
    },
    {
      type: 'paragraph',
      text: 'The programme offers daily reloads, Reels Points and rebates of up to 5% of the theoretical house edge.',
    },
  ],
  mainSections: [
    {
      heading: 'VIP Ranks and Qualification Requirements',
      content: [
        {
          type: 'paragraph',
          text: 'The casino tracks qualifying turnover across all account wallets. Real-money wagers contribute 100% towards VIP progression, while bonus wagers contribute 10%.',
        },
        {
          type: 'table',
          headers: ['VIP rank', 'Number of levels', 'Level progression'],
          rows: [
            ['Novice', '1', 'Novice'],
            ['Regular', '1', 'Regular'],
            ['Bronze', '1', 'Bronze'],
            ['Silver', '1', 'Silver'],
            ['Gold', '4', 'I–IV'],
            ['Platinum', '4', 'I–IV'],
            ['Ultimate', '6', 'I–VI'],
            ['Mythic', '2', 'I–II'],
            ['Eternal', '1', 'Eternal'],
          ],
        },
        {
          type: 'paragraph',
          text: 'For example, A$1,000 in qualifying real-money wagers contributes A$1,000 towards VIP progression. The same amount in bonus wagers contributes A$100.',
        },
      ],
    },
    {
      heading: 'VIP Rewards and Membership Benefits',
      content: [
        {
          type: 'paragraph',
          text: 'During Golden Reels Casino play, members accumulate rewards according to their wagering activity and VIP status:',
        },
        {
          type: 'list-dotted',
          items: [
            'Rebate: Members from Bronze onwards can claim up to 5% of the theoretical house edge on qualifying wagers. Accumulated rebates remain available for 72 hours.',
            'Daily reload: Members receive daily rewards based on their wagering activity. Each instalment has a 24-hour claim period and requires no additional deposit or wagering.',
            'Reels Points (RP): Qualifying bets generate loyalty points at a rate that depends on the member’s rank.',
            'Dedicated support: Higher ranks include personalised customer assistance, while Eternal members receive access to a dedicated VIP support service.',
          ],
        },
      ],
    },
    {
      heading: 'How the Rebate Calculation Works',
      content: [
        {
          type: 'paragraph',
          text: 'The theoretical house edge determines the amount eligible for a rebate. At Golden Reels Casino, two pokies with different return-to-player (RTP) percentages can therefore generate different rewards on identical wagers.',
        },
        {
          type: 'table',
          headers: [
            'Qualifying wagers',
            'House edge',
            'Rebate rate',
            'Rebate amount',
          ],
          rows: [
            ['A$1,000', '1%', '5%', 'A$0.50'],
            ['A$1,000', '2%', '5%', 'A$1.00'],
            ['A$1,000', '3%', '5%', 'A$1.50'],
          ],
        },
        {
          type: 'paragraph',
          text: 'The casino calculates the rebate independently of the actual outcome of each gaming session. Members can accumulate rebates even when their winnings exceed their wagers.',
        },
      ],
    },
  ],
  movingMoneyTitle: 'Welcome Offers and Additional Promotions',
  movingMoneyIntro: [
    {
      type: 'paragraph',
      text: 'The bonus programme includes a three-deposit welcome package, recurring promotions and VIP rewards. Before claiming a Golden Reels no deposit bonus or a deposit match, check the wagering requirements, expiry date and eligible games.',
    },
  ],
  lastSections: [
    {
      heading: 'Three-Deposit Welcome Package',
      content: [
        {
          type: 'paragraph',
          text: 'New players can receive a matching bonus on each of their first three qualifying deposits. The size of the first deposit determines the bonus percentage and wagering requirement.',
        },
        {
          type: 'table',
          headers: ['Deposit', 'Bonus match', 'Wagering requirement'],
          rows: [
            ['First', '50%–100%', '10×–25×'],
            ['Second', '75%', '20×'],
            ['Third', '100%', '30×'],
          ],
        },
        {
          type: 'paragraph',
          text: 'For example, a qualifying second deposit of A$100 earns A$75 in bonus funds, while the same amount on the third deposit earns A$100. Wagering requirements apply to the combined deposit and bonus amount.',
        },
        {
          type: 'paragraph',
          text: 'If you have a Golden Reels bonus code, enter it in the promotional code field during registration.',
        },
      ],
    },
    {
      heading: 'Recurring Casino Offers',
      content: [
        {
          type: 'paragraph',
          text: 'Existing members can participate in tournaments, collect promotional rewards and receive bonuses through the loyalty programme. Available offers include:',
        },
        {
          type: 'list-dotted',
          items: [
            'Loot boxes: Members can receive free spins, cash rewards and other prizes through promotional boxes.',
            'Casino tournaments: Participants compete for leaderboard positions and prizes according to individual tournament rules.',
            'Referral bonuses: Members can receive a percentage of their referred friends’ reload rewards, while eligible new players receive 20 free spins on their first deposit.',
            'Promotional codes: Newsletter subscribers and social media followers can receive a Golden Reels bonus code for free spins, deposit bonuses and other promotional rewards.',
          ],
        },
      ],
    },
  ],
};
