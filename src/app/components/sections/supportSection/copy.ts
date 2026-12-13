import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

export const supportCopy: {
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
} = {
  title: 'Payments and Withdrawal Conditions',
  content: [
    {
      type: 'paragraph',
      text: 'The cashier supports conventional payment services and cryptocurrencies. Transaction limits depend on the selected payment method and account verification status.',
    },
    {
      type: 'table',
      headers: ['Payment category', 'Methods'],
      rows: [
        ['Bank cards', 'Visa, Mastercard'],
        ['Electronic wallets', 'Skrill, Neteller, Payz'],
        ['Prepaid vouchers', 'Neosurf, paysafecard'],
        ['Bank transfer', 'Direct bank transfer'],
        ['Cryptocurrency', 'BTC, ETH, LTC, USDT, XRP'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Golden Reels Casino payment conditions:',
    },
    {
      type: 'list-dotted',
      items: [
        'Minimum deposit: From A$10, depending on the payment method.',
        'Deposit turnover: Deposits generally require 1× wagering before withdrawal. Separate wagering requirements apply to promotional funds.',
        'Withdrawal frequency: Two payment series per day without additional withdrawal fees. Further series incur a 10% charge.',
        'Withdrawal processing: The finance department may take up to 24 hours to review a withdrawal request from a fully verified account. Technical issues or high transaction volumes can extend this period.',
      ],
    },
  ],
  sections: [],
};
