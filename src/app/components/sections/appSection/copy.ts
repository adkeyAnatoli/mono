import type { ContentItem } from '@/src/app/interfaces/dataInterface';

export const appCopy: {
  title: string;
  content: ContentItem[];
} = {
  title: 'Kinbet Casino mobile : jouez sur iOS et Android',
  content: [
    {
      type: 'paragraph',
      text: 'L’interface responsive s’adapte aux différentes tailles d’écran des smartphones et des tablettes. La plateforme fonctionne sur iOS et Android et donne accès aux principales fonctionnalités depuis un navigateur compatible :',
    },
    {
      type: 'list-dotted',
      items: [
        'Les machines à sous',
        'Les tables de casino en direct',
        'Les paris sportifs',
        'Les promotions et tournois',
        'Le programme VIP',
        'Les dépôts et retraits',
        'L’assistance clientèle.',
      ],
    },
  ],
};
