import type { ContentItem } from '@/src/app/interfaces/dataInterface';

export const casinoInfo: {
  title: string;
  content: ContentItem[];
} = {
  title: 'Pourquoi choisir Kinbet Casino ?',
  content: [
    {
      type: 'paragraph',
      text: 'Lancé en 2024, Kinbet est un casino en ligne qui propose une expérience de jeu complète sur ordinateur, smartphone et tablette.',
    },
    {
      type: 'list-dotted',
      items: [
        'Un vaste catalogue de jeux : machines à sous, roulette, blackjack, baccarat et game shows.',
        'Des fournisseurs reconnus : Pragmatic Play, Evolution, NetEnt, Playtech, Belatra Games et bien d’autres.',
        'Un bonus de bienvenue généreux : 250 % jusqu’à 3 000 € et 350 tours gratuits.',
        'De nombreuses solutions de paiement : Visa, Mastercard, Skrill, Neteller, MiFinity et cryptomonnaies.',
        'Un programme VIP à cinq niveaux : cashback, récompenses et avantages personnalisés.',
        'Des tournois et promotions : événements spéciaux, bonus de rechargement et défis.',
        'Une plateforme mobile : compatible avec les appareils iOS et Android.',
        'Une assistance 24 h/24 et 7 j/7 : chat en direct et e-mail.',
      ],
    },
  ],
};
