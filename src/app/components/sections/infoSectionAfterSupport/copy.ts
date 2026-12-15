import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

export const infoAfterSupportCopy: {
  blocks: {
    title: string;
    content: ContentItem[];
    sections: StaticPageSection[];
  }[];
} = {
  blocks: [
    {
      title: 'Comment s’inscrire sur Kinbet Casino ?',
      content: [
        {
          type: 'paragraph',
          text: 'La création d’un compte se déroule en quelques étapes :',
        },
        {
          type: 'list-number',
          items: [
            'Cliquez sur le bouton jaune « Register » en haut à droite.',
            'Sélectionnez votre bonus préféré : Casino ou Paris sportifs.',
            'Ajoutez un code promotionnel si vous en possédez un.',
            'Renseignez votre adresse e-mail, votre nom complet, votre pays et votre devise.',
            'Validez l’inscription et complétez les vérifications demandées.',
          ],
        },
        {
          type: 'paragraph',
          text: 'La vérification des documents peut prendre jusqu’à 48 heures.',
        },
      ],
      sections: [
        {
          heading: 'Connexion Kinbet Casino FR',
          content: [
            {
              type: 'paragraph',
              text: 'Pour accéder à votre compte, cliquez sur « Log in », saisissez votre adresse e-mail ou votre identifiant, puis votre mot de passe. En cas d’oubli, utilisez le lien de récupération disponible sur la page de connexion.',
            },
          ],
        },
      ],
    },
    {
      title: 'Assistance 24 h/24 et 7 j/7',
      content: [
        {
          type: 'paragraph',
          text: 'Pour toute question sur le compte, les paiements ou une promotion, l’assistance est annoncée comme disponible 24 heures sur 24 et 7 jours sur 7. Elle est joignable par chat en direct ou par e-mail à support@kinbetcasino.com. Le centre d’aide regroupe également des réponses aux questions les plus fréquentes. Quel est votre avis Kinbet ?',
        },
      ],
      sections: [],
    },
  ],
};
