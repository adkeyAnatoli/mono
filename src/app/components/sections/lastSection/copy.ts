import type {
  ContentItem,
  LastSectionTable,
} from '@/src/app/interfaces/dataInterface';

export const lastSectionCopy: {
  title: string;
  content: ContentItem[];
  tables: LastSectionTable[];
} = {
  title: 'Programme VIP : cinq niveaux de fidélité',
  content: [
    {
      type: 'paragraph',
      text: 'Les récompenses et les avantages évoluent au fil de la progression : offres personnalisées, cashback, plafonds de retrait mensuels améliorés et accompagnement dédié pour certains membres.',
    },
    {
      type: 'table',
      headers: ['Niveau', 'Avantages'],
      rows: [
        [
          'Niveau 1',
          'Accès au programme de fidélité et aux promotions admissibles',
        ],
        [
          'Niveau 2',
          'Récompenses supplémentaires et offres personnalisées selon l’éligibilité',
        ],
        [
          'Niveau 3',
          'Promotions VIP et offres de cashback selon les conditions',
        ],
        [
          'Niveau 4',
          'Avantages personnalisés et possibilités d’augmentation des plafonds de retrait',
        ],
        [
          'Niveau 5',
          'Avantages VIP supérieurs, offres exclusives et gestionnaire de compte dédié selon les conditions',
        ],
      ],
    },
    {
      type: 'paragraph',
      text: 'La progression dépend des critères de fidélité de la plateforme. Les avantages précis et les conditions d’attribution sont consultables dans l’espace VIP.',
    },
  ],
  tables: [],
};
