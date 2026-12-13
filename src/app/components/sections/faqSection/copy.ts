import type { FaqAccordionItem } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

export const faqCopy: {
  title: string;
  faqList: FaqAccordionItem[];
} = {
  title: 'Frequently Asked Questions',
  faqList: [
    {
      title: 'Does a Golden Reels no deposit bonus always require wagering?',
      text: 'Wagering requirements depend on the type of reward. Daily reloads carry no additional wagering requirements, while promotional free spins may have separate conditions for winnings. Check the individual bonus terms before claiming a reward.',
    },
    {
      title: 'Do all pokies contribute equally to bonus wagering?',
      text: 'Contribution rates depend on the terms of each promotion. Certain pokies may contribute only partially towards wagering requirements, while other titles may not qualify at all. Check the list of eligible games before activating a bonus.',
    },
    {
      title:
        'What if I can’t access the email linked to my Golden Reels Casino login?',
      text: 'Contact customer support from an email address you can access. Give the team your registered email address and explain that you can no longer receive password reset messages there. Ask how to verify your identity and update the email address on your account.',
    },
    {
      title: 'Why might a withdrawal require additional verification?',
      text: 'The payments team may request proof of identity, residential address or payment method ownership. Additional checks help prevent unauthorised transactions and financial fraud. Incomplete or inconsistent account information may extend the withdrawal processing time.',
    },
    {
      title: 'Where can I read another Golden Reels Casino review?',
      text: 'You can find detailed information on reputable independent casino review websites. Look for reviews that cover the game catalogue, bonus conditions, payment methods and customer support. Check the publication date to ensure the information remains relevant.',
    },
  ],
};
