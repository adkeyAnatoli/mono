import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

export const reviewCopy: {
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
  reviews: { title: string; text: string; author: string }[];
} = {
  title: 'Kinbet Casino avis : points forts et points à surveiller',
  content: [
    {
      type: 'paragraph',
      text: 'Cet avis Kinbet casino résume ce que la plateforme met en avant et ce qu’il vaut mieux vérifier avant de s’inscrire.',
    },
  ],
  sections: [
    {
      heading: 'Points forts',
      content: [
        {
          type: 'list-dotted',
          items: [
            'Un catalogue varié : machines à sous, casino en direct, game shows et paris sportifs.',
            'Des fournisseurs connus, dont Pragmatic Play, Evolution et Playtech.',
            'Un classement par catégories qui facilite la recherche d’un titre précis.',
            'Plusieurs moyens de paiement, dont des portefeuilles électroniques et des cryptomonnaies.',
            'Un programme VIP à cinq niveaux, avec cashback et offres personnalisées.',
          ],
        },
      ],
    },
    {
      heading: 'Points à vérifier',
      content: [
        {
          type: 'list-dotted',
          items: [
            'Une exigence de mise de 35× (dépôt et bonus) et de 40× sur les gains des tours gratuits, à remplir en 10 jours.',
            'La vérification des documents, qui peut prendre jusqu’à 48 heures.',
            'Des plafonds de retrait qui varient selon la méthode et le statut VIP.',
          ],
        },
      ],
    },
    {
      heading: 'Avis de joueurs',
      content: [
        {
          type: 'paragraph',
          text: 'Pour un Kinbet avis complet, voici les commentaires de joueurs sur les jeux, les fonctionnalités et l’expérience mobile.',
        },
      ],
    },
  ],
  reviews: [
    {
      title: 'J’ai surtout joué à Gates of Olympus 1000.',
      text: 'Les multiplicateurs rendent les parties assez mouvementées. J’aime bien aussi pouvoir retrouver mes jeux rapidement dans les favoris.',
      author: 'Maxime',
    },
    {
      title: 'J’ai testé Sweet Bonanza avec des mises de 0,20 €.',
      text: 'Le jeu est sympa, surtout pendant les tours gratuits. L’interface du casino est plutôt simple à utiliser.',
      author: 'Lucas',
    },
    {
      title: 'Je préfère les jeux live aux machines à sous.',
      text: 'J’ai essayé Speed Baccarat et quelques tables de blackjack. La qualité vidéo est bonne sur mon ordinateur.',
      author: 'Thomas',
    },
    {
      title: 'Je joue principalement depuis mon téléphone.',
      text: 'J’ai testé Starburst et Book of Dead, ça fonctionne bien sur mon écran. La navigation est assez pratique.',
      author: 'Camille',
    },
    {
      title: 'J’utilise surtout Skrill pour mes dépôts.',
      text: 'J’aime bien avoir plusieurs options de paiement et pouvoir consulter l’historique directement dans mon compte.',
      author: 'Nicolas',
    },
    {
      title:
        'J’ai commencé avec 30 € sur quelques slots, notamment Gates of Olympus.',
      text: 'J’ai eu quelques petits gains pendant la session, mais rien d’énorme. Le catalogue est vraiment varié.',
      author: 'Alex',
    },
    {
      title: 'Je regarde surtout les promotions et les offres de cashback.',
      text: 'Le programme VIP a plusieurs niveaux, donc c’est intéressant de voir les avantages proposés à chaque étape.',
      author: 'Julien',
    },
    {
      title:
        'J’ai découvert quelques jeux que je connaissais pas, comme Cash of Gods.',
      text: 'J’aime bien la façon dont les machines à sous sont classées, c’est facile de chercher un titre précis.',
      author: 'Sarah',
    },
  ],
};
