import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

export const joiningCopy: {
  blocks: {
    title: string;
    intro: ContentItem[];
    sections: StaticPageSection[];
    variant?: 'accent';
  }[];
} = {
  blocks: [
    {
      title: 'Bonus de bienvenue Kinbet',
      intro: [
        {
          type: 'paragraph',
          text: 'Recevez jusqu’à 3 000 € + 350 tours gratuits !',
        },
        {
          type: 'paragraph',
          text: 'Le premier dépôt est récompensé par un bonus de 250 %, jusqu’à 3 000 €, accompagné de 350 tours gratuits. Un dépôt minimum de 20 € est nécessaire pour bénéficier de cette promotion.',
        },
        {
          type: 'table',
          headers: ['Votre dépôt', 'Bonus de 250 %', 'Solde total avec bonus'],
          rows: [
            ['20 €', '50 €', '70 €'],
            ['50 €', '125 €', '175 €'],
            ['100 €', '250 €', '350 €'],
            ['200 €', '500 €', '700 €'],
            ['500 €', '1 250 €', '1 750 €'],
            ['1 200 €', '3 000 €', '4 200 €'],
          ],
        },
      ],
      sections: [
        {
          heading: 'Comment activer le bonus ?',
          content: [
            {
              type: 'list-number',
              items: [
                'Cliquez sur « Register » pour créer votre compte.',
                'Choisissez le bonus Casino lors de l’inscription.',
                'Effectuez un premier dépôt d’au moins 20 €.',
                'Activez l’offre et retrouvez vos récompenses dans votre compte.',
              ],
            },
          ],
        },
        {
          heading: 'Conditions du bonus de bienvenue',
          content: [
            {
              type: 'table',
              hideMobileLabel: true,
              headers: ['Condition', 'Détails'],
              rows: [
                ['Bonus sur le premier dépôt', '250 %'],
                ['Bonus maximum', '3 000 €'],
                ['Tours gratuits', '350'],
                ['Dépôt minimum', '20 €'],
                ['Exigence de mise', '35× le dépôt et le bonus'],
                ['Gains des tours gratuits', 'Exigence de mise de 40×'],
                ['Délai pour remplir les conditions', '10 jours'],
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Jeux de casino : découvrez la sélection',
      intro: [
        {
          type: 'paragraph',
          text: 'Le catalogue de Kinbet Casino France est organisé en plusieurs catégories :',
        },
        {
          type: 'list-dotted',
          items: [
            'Top',
            'Nouveautés',
            'Populaires',
            'Exclusivités',
            'Bonus Buy',
            'Megaways',
            'Machines à sous',
            'Jeux de table',
          ],
        },
      ],
      sections: [
        {
          heading: 'Machines à sous sur Casino Kinbet',
          content: [
            {
              type: 'paragraph',
              text: 'Les machines à sous couvrent des thèmes variés et réunissent des tours gratuits, des multiplicateurs, des fonctionnalités Hold & Win et des jackpots. Parmi les jeux à découvrir :',
            },
            {
              type: 'table',
              headers: ['Jeu', 'Fournisseur', 'Caractéristiques'],
              rows: [
                [
                  'Gates of Olympus 1000',
                  'Pragmatic Play',
                  'Multiplicateurs et tours gratuits',
                ],
                [
                  'Cash of Gods',
                  'Belatra Games',
                  'Univers mythologique et bonus',
                ],
                [
                  'Joker Cashpot',
                  'Belatra Games',
                  'Thématique joker et fonctionnalités spéciales',
                ],
                [
                  'Age of the Gods Cash Collect',
                  'Playtech',
                  'Fonction Cash Collect',
                ],
                [
                  'Diamond Desire Deluxe 777',
                  'Catalogue Kinbet',
                  'Machine à sous classique',
                ],
                [
                  'Energy Coins Hold and Win',
                  'Catalogue Kinbet',
                  'Fonction Hold & Win',
                ],
                [
                  'Diamond Explosion 7s',
                  'Catalogue Kinbet',
                  'Symboles classiques',
                ],
              ],
            },
          ],
        },
        {
          heading: 'Casino en direct',
          content: [
            {
              type: 'paragraph',
              text: 'Les jeux en direct recréent l’ambiance des tables de casino, avec de véritables croupiers. Plusieurs catégories sont proposées :',
            },
            {
              type: 'list-dotted',
              items: [
                'Roulette',
                'Blackjack',
                'Tables internationales',
                'Game Shows',
                'Baccarat',
                'Dice',
                'Poker',
              ],
            },
          ],
        },
        {
          heading: 'Roulette, blackjack et baccarat',
          content: [
            {
              type: 'table',
              headers: ['Jeu', 'Fournisseur', 'Catégorie'],
              rows: [
                ['Ca$h Collect Roulette', 'Playtech', 'Roulette en direct'],
                ['Blackjack League', 'Playtech', 'Blackjack en direct'],
                ['Speed Baccarat A', 'Evolution', 'Baccarat en direct'],
                ['Casino Hold’em Live', 'Evolution', 'Poker de casino'],
              ],
            },
            {
              type: 'paragraph',
              text: 'Ca$h Collect Roulette associe les règles de la roulette à des fonctionnalités supplémentaires. Blackjack League propose une expérience de blackjack avec croupier, tandis que Speed Baccarat A privilégie des parties rapides.',
            },
          ],
        },
        {
          heading: 'Game shows',
          content: [
            {
              type: 'paragraph',
              text: 'Une sélection de jeux en direct inspirés des émissions télévisées :',
            },
            {
              type: 'list-dotted',
              items: [
                'Sweet Bonanza CandyLand (Pragmatic Play Live) : une expérience colorée avec une roue et des multiplicateurs.',
                'Adventures Beyond Wonderland (Playtech) : un game show inspiré d’un univers fantastique.',
                'Vegas Ball Bonanza (Evolution) : un jeu en direct avec tirages et récompenses.',
                'Wheel of Fortune : un format de jeu basé sur une roue.',
                'Speedy 7 : une expérience de jeu rapide.',
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Paris sportifs',
      intro: [
        {
          type: 'paragraph',
          text: 'Kinbet Casino FR ne se limite pas aux jeux de casino : une section de paris sportifs réunit des compétitions et des marchés variés, du football au tennis, en passant par le basketball, le hockey et d’autres disciplines internationales.',
        },
        {
          type: 'paragraph',
          text: 'Les cotes, les marchés et la gestion des paris sont accessibles depuis le compte joueur.',
        },
      ],
      sections: [],
      variant: 'accent',
    },
  ],
};
