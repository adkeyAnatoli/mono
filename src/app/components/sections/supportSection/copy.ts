import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

export const supportCopy: {
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
} = {
  title: 'Dépôts et retraits sur Kinbet Casino en ligne',
  content: [
    {
      type: 'paragraph',
      text: 'Les cartes bancaires, les virements, les portefeuilles électroniques et de nombreuses cryptomonnaies sont acceptés.',
    },
    {
      type: 'table',
      headers: ['Moyen de paiement', 'Dépôt minimum', 'Dépôt maximum'],
      rows: [
        ['Visa', '20 €', '3 000 €'],
        ['Mastercard', '20 €', '2 000 €'],
        ['Virement bancaire', '20 €', '5 000 €'],
        ['Paysafecard, Skrill, Neteller, Jeton, MiFinity', '20 €', '5 000 €'],
        ['CashToCode', '20 €', '400 €'],
        ['Binance Pay', '20 €', '5 000 €'],
        [
          'USDT (TRC20, ERC20), Ethereum, Litecoin, Ripple (XRP), USD Coin (USDC), Bitcoin Cash, Dogecoin, Cardano',
          '20 €',
          '5 000 €',
        ],
        ['Bitcoin', '30 €', '5 000 €'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Pour demander un retrait, il suffit de se connecter au compte, d’ouvrir la section Paiements et de sélectionner l’une des méthodes proposées. Le traitement dépend du moyen choisi, des vérifications nécessaires et des conditions du compte. Les plafonds de retrait peuvent également évoluer selon le statut VIP.',
    },
  ],
  sections: [],
};
