import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

export const infoAfterFaqCopy: {
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
} = {
  title: 'Promotions et tournois de Kinbet casino online',
  content: [
    {
      type: 'paragraph',
      text: 'De nouvelles promotions apparaissent régulièrement. En plus du bonus de bienvenue, les joueurs trouvent des offres de rechargement hebdomadaires, des récompenses cashback, des défis et des événements spéciaux.',
    },
  ],
  sections: [
    {
      heading: 'Bonus de rechargement',
      content: [
        {
          type: 'paragraph',
          text: 'Des bonus de rechargement hebdomadaires sont proposés après le premier dépôt. Réservées aux joueurs existants éligibles, ces promotions permettent d’obtenir des fonds bonus supplémentaires lors de certains dépôts.',
        },
      ],
    },
    {
      heading: 'Cashback',
      content: [
        {
          type: 'paragraph',
          text: 'Le cashback dépend de l’activité du joueur et de son niveau VIP.',
        },
        {
          type: 'table',
          headers: [
            'Offre de cashback',
            'Taux',
            'Montant maximum',
            'Conditions',
          ],
          rows: [
            ['Cashback hebdomadaire Casino Live', '25 %', '200 €', 'Mise 1×'],
            ['Cashback VIP', 'Jusqu’à 15 %', '3 000 €', 'Selon le statut VIP'],
          ],
        },
        {
          type: 'paragraph',
          text: 'Le cashback hebdomadaire Casino Live permet aux joueurs éligibles de récupérer 25 % de leurs pertes admissibles, dans la limite de 200 €. Les membres VIP concernés peuvent accéder à des offres allant jusqu’à 15 %, avec un plafond de 3 000 €, selon leur statut et les conditions promotionnelles.',
        },
      ],
    },
    {
      heading: 'Tournoi Treasure Island Madness',
      content: [
        {
          type: 'paragraph',
          text: 'Treasure Island Madness est un tournoi associé à Pragmatic Play, avec une dotation annoncée de 250 000 €.',
        },
      ],
    },
  ],
};
