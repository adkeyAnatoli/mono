import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

export const pageCopy: {
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
} = {
  title:
    'Golden Reels Casino Australia: FAQ on VIP Rewards, Bonuses and Withdrawals',
  content: [
    {
      type: 'paragraph',
      text: 'This Golden Reels Casino Australia FAQ covers welcome bonuses, VIP progression, mobile access and withdrawals. Find out when daily rewards expire, how bonus bets contribute to your VIP status and what can delay a withdrawal.',
    },
  ],
  sections: [
    {
      heading: 'Can I claim yesterday’s daily reload today?',
      content: [
        {
          type: 'paragraph',
          text: 'Yes, provided the 24-hour collection period is still open. For example, a reload available from 6 pm on Monday remains accessible until 6 pm on Tuesday. The casino may remove the reward once this deadline passes.',
        },
      ],
    },
    {
      heading: 'Does a 5% rebate mean I get back 5% of my losses?',
      content: [
        {
          type: 'paragraph',
          text: 'No, losing A$100 does not automatically entitle you to a A$5 rebate. The term Golden Reels Casino cashback can be misleading here because the rebate calculation uses the game’s theoretical house edge. Two players who wager the same amount on the same pokie at the same rebate rate earn identical rebates, regardless of their individual losses.',
        },
      ],
    },
    {
      heading:
        'Does the first deposit always have the lowest wagering requirement?',
      content: [
        {
          type: 'paragraph',
          text: 'No, the first deposit carries a wagering requirement of 10× to 25×, depending on the deposit amount. If your initial offer requires 25× wagering, the second deposit has a lower requirement of 20×. The third deposit carries the highest multiplier at 30×.',
        },
      ],
    },
    {
      heading: 'Does my first Golden Reels login unlock free spins?',
      content: [
        {
          type: 'paragraph',
          text: 'Signing in alone does not unlock achievement free spins. To earn them, you need to complete the challenge specified for an eligible pokie. The reward terms explain whether you need to wager any winnings before you can withdraw them.',
        },
      ],
    },
    {
      heading:
        'How does using both cash and bonus funds affect my VIP progress?',
      content: [
        {
          type: 'paragraph',
          text: 'The casino calculates the contribution of each balance separately. For example, A$200 in qualifying cash wagers and A$500 in bonus wagers contribute A$250 towards VIP progression. This total consists of A$200 from your cash balance and A$50 from your bonus balance.',
        },
      ],
    },
    {
      heading: 'Do I need a separate account to access the casino on my phone?',
      content: [
        {
          type: 'paragraph',
          text: 'You can sign in through your mobile browser using your existing account details. You do not need to install the Golden Reels Casino app or complete another registration. Your VIP status and promotional balances remain available when you switch devices.',
        },
      ],
    },
    {
      heading: 'Why does my VIP rank still show Gold after I move up a level?',
      content: [
        {
          type: 'paragraph',
          text: 'The Gold rank contains four individual levels, from Gold I to Gold IV. Moving from Gold II to Gold III increases your level within the same rank. Once you complete Gold IV and reach the next qualifying turnover threshold, you enter Platinum I.',
        },
      ],
    },
    {
      heading:
        'How can I check my withdrawal limits at Golden Reels Casino Australia?',
      content: [
        {
          type: 'paragraph',
          text: 'Open the cashier and select your preferred withdrawal method. Check the minimum and maximum amounts available for your account before entering the withdrawal amount. If the cashier does not display your individual limits, contact customer support for clarification.',
        },
      ],
    },
    {
      heading:
        'Does the 24-hour processing period include the time it takes to receive my money?',
      content: [
        {
          type: 'paragraph',
          text: 'No, the finance department may take up to 24 hours to process a withdrawal request once your account passes verification. High transaction volumes or technical issues can extend this period. Your payment provider may require additional time to complete the transfer.',
        },
      ],
    },
    {
      heading: 'Can I add a welcome promo code after registration?',
      content: [
        {
          type: 'paragraph',
          text: 'This depends on whether the promotion allows you to apply a code to an existing account. If you notice the omission after your first Golden Reels login, contact customer support and provide the promotional code. Confirm your eligibility before making your first deposit.',
        },
      ],
    },
  ],
};

export const pageMeta: { title: string; description: string } = {
  title: 'Golden Reels Casino Australia: VIP Rewards and Payout FAQ',
  description:
    'Learn about Golden Reels login, welcome bonuses and VIP rewards. Find answers about daily reloads, rebate calculations and withdrawal processing.',
};
