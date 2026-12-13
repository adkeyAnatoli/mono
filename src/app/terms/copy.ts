import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

export const pageCopy: {
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
} = {
  title: 'Golden Reels AU Terms: Website Use and Account Enquiries',
  content: [
    {
      type: 'paragraph',
      text: 'Last updated: 4 December 2026',
    },
    {
      type: 'paragraph',
      text: 'These Golden Reels AU terms govern how you use this independent review website, quote its articles and contact its editors. The gambling operator sets separate conditions for player accounts, payments and promotions.',
    },
  ],
  sections: [
    {
      heading: '1. Scope and Acceptance',
      content: [
        {
          type: 'paragraph',
          text: 'By using this website, you agree to these terms. You can read the reviews, compare payment methods and consult the FAQ without opening a gambling account. The publisher is responsible for the articles, tables and examples that appear on this site.',
        },
        {
          type: 'paragraph',
          text: 'If you contact the editors, use the page title to identify the material you are asking about. Leave private account details out of your message. The editors can review published information but have no access to your player records.',
        },
      ],
    },
    {
      heading: '2. Age and Australian Access Restrictions',
      content: [
        {
          type: 'paragraph',
          text: 'The Golden Reels AU review is intended for readers aged 18 and over. Under the Interactive Gambling Act 2001, operators must not provide online casino services to people physically present in Australia. The restriction applies to visitors as well as residents. An overseas licence does not authorise an operator to offer those services in Australia.',
        },
        {
          type: 'paragraph',
          text: 'References to Australian dollars throughout this website identify the currency used in an example or a table. An amount shown in AUD does not establish that a reader in Australia can open an account, make a deposit or participate in an offer. The same distinction applies to descriptions of games, payment methods and mobile features.',
        },
      ],
    },
    {
      heading: '3. Account and Payment Enquiries',
      content: [
        {
          type: 'paragraph',
          text: 'The publisher describes Golden Reels Casino online services for reference. The operator handles account access, identity checks, payment requests and decisions about individual rewards. Use the following table to direct your enquiry.',
        },
        {
          type: 'table',
          headers: ['Your enquiry', 'Who handles it', 'What to include'],
          rows: [
            [
              'A withdrawal limit appears incorrectly in an article',
              'Editorial team',
              'Page title, quoted figure and the source of the correction',
            ],
            [
              'A withdrawal is pending or the amount differs from your request',
              'Operator’s payment support',
              'Transaction reference, date and amount',
            ],
            [
              'A VIP rebate or daily reload is missing or has expired',
              'Operator’s account support',
              'Reward type, expected credit date and a description of the issue',
            ],
            [
              'A table or link on the review website does not work',
              'Editorial team',
              'Page address and the section affected',
            ],
          ],
        },
        {
          type: 'paragraph',
          text: 'Keep your login details private. If you lose access to your account, use the operator’s password reset form or contact its support team. Do not send passwords, one-time codes, identity documents or full card numbers to the editors.',
        },
      ],
    },
    {
      heading: '4. Payment Figures and Reward Examples',
      content: [
        {
          type: 'paragraph',
          text: 'The online casino Golden Reels review uses published payment conditions to explain withdrawal procedures and processing times. A stated processing period covers the operator’s review of a withdrawal request. Payment providers may require additional time to complete the transfer.',
        },
        {
          type: 'paragraph',
          text: 'The VIP examples in the review illustrate how qualifying wagers contribute to rank progression and how the theoretical house edge affects rebate calculations. These examples do not guarantee a particular reward amount or VIP status.',
        },
        {
          type: 'paragraph',
          text: 'If you dispute a reward calculation on your account, contact the operator and identify the relevant transaction. Report mathematical errors in published examples directly to the editors.',
        },
      ],
    },
    {
      heading: '5. Quoting and Reusing Published Material',
      content: [
        {
          type: 'paragraph',
          text: 'You may quote a short extract from an article if you identify the source and preserve its meaning. Keep qualifications alongside the figure they explain. For example, if you quote a rebate rate from a Golden Reels Casino online review, specify that the percentage applies to the theoretical house edge of the game.',
        },
        {
          type: 'paragraph',
          text: 'Ask the publisher for permission before reproducing a complete article, table or graphic, unless applicable law permits the use. A quotation must not imply that the publisher endorses your website, product or service.',
        },
      ],
    },
    {
      heading: '6. Corrections, Complaints and Your Rights',
      content: [
        {
          type: 'paragraph',
          text: 'To report an editorial error, give the page title, quote the sentence or table entry and explain what needs correcting. For a complaint about a suspected prohibited interactive gambling service, you can use the Australian Communications and Media Authority’s interactive gambling complaint form.',
        },
        {
          type: 'paragraph',
          text: 'Nothing in these terms limits any right or remedy that cannot be excluded under the Australian Consumer Law.',
        },
        {
          type: 'paragraph',
          text: 'The publisher may update these terms when website features, editorial procedures or applicable legal requirements change. The date at the top of the page identifies the latest revision.',
        },
      ],
    },
  ],
};

export const pageMeta: { title: string; description: string } = {
  title: 'Golden Reels AU Terms | Review Website Terms of Use',
  description:
    'Read the online casino Golden Reels website terms. Learn how to quote a review, report an error and direct account or payment enquiries to the operator.',
};
