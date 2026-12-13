import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

export const pageCopy: {
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
} = {
  title: 'Golden Reels Casino AU: Website Privacy and Personal Information',
  content: [
    {
      type: 'paragraph',
      text: 'Last updated: 4 December 2026',
    },
    {
      type: 'paragraph',
      text: 'This Golden Reels Casino AU privacy policy explains how the publisher handles personal information when you browse the independent review website or contact its editorial team. The policy follows the applicable requirements of the Privacy Act 1988 and the Australian Privacy Principles (APPs).',
    },
  ],
  sections: [
    {
      heading: '1. Responsibility for Personal Information',
      content: [
        {
          type: 'paragraph',
          text: 'The website publisher manages information associated with page visits, editorial correspondence and website maintenance. The gambling operator manages personal information connected with player registration, identity verification, deposits and withdrawals under its own privacy policy.',
        },
        {
          type: 'paragraph',
          text: 'Reading articles, comparing VIP benefits or checking bonus conditions requires no gambling account. Avoid including financial records or gambling account credentials in messages concerning published content.',
        },
      ],
    },
    {
      heading: '2. Information We Collect and Its Purpose',
      content: [
        {
          type: 'paragraph',
          text: 'When you visit the Golden Reels Australia review website, your browser supplies technical information necessary to display its pages. Additional personal information may reach the publisher when you submit an enquiry or report an error.',
        },
        {
          type: 'table',
          headers: ['Information category', 'Examples', 'Purpose'],
          rows: [
            [
              'Technical information',
              'IP address, browser type, operating system',
              'Deliver pages and identify technical problems',
            ],
            [
              'Browsing activity',
              'Pages viewed, visit duration, navigation patterns',
              'Assess website performance',
            ],
            [
              'Contact details',
              'Name and email address',
              'Respond to correspondence',
            ],
            [
              'Editorial enquiries',
              'Message content and references to articles',
              'Investigate inaccuracies and prepare responses',
            ],
          ],
        },
        {
          type: 'paragraph',
          text: 'The information collected depends on your interaction with the website and the features you use.',
        },
      ],
    },
    {
      heading: '3. Cookies and Browsing Preferences',
      content: [
        {
          type: 'paragraph',
          text: 'Cookies may help the Golden Reels online review website maintain browsing preferences, measure page performance and support technical functionality. Their purpose and duration depend on the settings and services in use.',
        },
        {
          type: 'paragraph',
          text: 'Website cookies generally fall into the following categories:',
        },
        {
          type: 'list-dotted',
          items: [
            'Essential cookies: Support page delivery, navigation and security functions.',
            'Preference cookies: Remember selected website settings between visits.',
            'Analytics cookies: Help assess how visitors interact with published content.',
          ],
        },
        {
          type: 'paragraph',
          text: 'You can manage or remove cookies through your browser settings. Restricting certain cookies may affect features that depend on stored preferences or session information.',
        },
      ],
    },
    {
      heading: '4. Information Sharing and Overseas Processing',
      content: [
        {
          type: 'paragraph',
          text: 'The publisher may share limited personal information with service providers that support the Golden Reels Casino AU website. Each disclosure serves a specific operational purpose.',
        },
        {
          type: 'table',
          headers: ['Recipient category', 'Reason for disclosure'],
          rows: [
            ['Hosting providers', 'Website availability and technical storage'],
            [
              'Email service providers',
              'Delivery and management of correspondence',
            ],
            ['Analytics providers', 'Measurement of website usage'],
            [
              'Relevant authorities',
              'Compliance with lawful information requests',
            ],
          ],
        },
        {
          type: 'paragraph',
          text: 'Some service providers may process information outside Australia. Where overseas disclosure occurs, the publisher applies the safeguards required by applicable privacy legislation, including cross-border disclosure obligations under APP 8 where relevant.',
        },
      ],
    },
    {
      heading: '5. Information Security and Retention',
      content: [
        {
          type: 'paragraph',
          text: 'Personal information requires protection throughout its collection, storage and eventual disposal. The publisher takes reasonable precautions against unauthorised access, alteration, accidental loss and disclosure.',
        },
        {
          type: 'paragraph',
          text: 'Correspondence concerning Golden Reels Australia articles remains available for as long as necessary to resolve the relevant enquiry. Technical records may require different retention periods depending on security, maintenance and legal requirements.',
        },
        {
          type: 'paragraph',
          text: 'When personal information no longer serves a legitimate purpose and no legal obligation requires its retention, the publisher takes reasonable steps to delete or de-identify it.',
        },
      ],
    },
    {
      heading: '6. Access, Correction and Privacy Complaints',
      content: [
        {
          type: 'paragraph',
          text: 'You may request access to personal information that the publisher holds about you and ask for corrections where details are inaccurate or incomplete. Requests should identify the relevant correspondence or interaction with the Golden Reels online review website.',
        },
        {
          type: 'paragraph',
          text: 'You may contact the publisher to:',
        },
        {
          type: 'list-dotted',
          items: [
            'Access information: Request details of personal information held about you.',
            'Correct records: Ask the publisher to update inaccurate or incomplete information.',
            'Manage preferences: Change applicable cookie settings or communication preferences.',
            'Raise a complaint: Report concerns about the collection, use or disclosure of your information.',
          ],
        },
        {
          type: 'paragraph',
          text: 'The publisher may request sufficient information to establish your identity before responding to an access request. If the matter falls within the jurisdiction of the Office of the Australian Information Commissioner (OAIC), you may lodge a complaint if you receive no response within 30 days or remain dissatisfied with the outcome.',
        },
      ],
    },
    {
      heading: '7. Changes to This Privacy Policy',
      content: [
        {
          type: 'paragraph',
          text: 'The publisher updates this policy when website functionality, information handling practices or applicable privacy requirements change. The revision date at the beginning of the document identifies the latest version.',
        },
      ],
    },
  ],
};

export const pageMeta: { title: string; description: string } = {
  title: 'Golden Reels Casino AU | Website Privacy Policy',
  description:
    'Read the Golden Reels Australia privacy policy. Learn how we handle browsing data, cookies and editorial enquiries, and how to exercise your rights.',
};
