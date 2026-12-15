import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

export const pageCopy: {
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
} = {
  title: 'Kinbet – Politique de Confidentialité',
  content: [
    {
      type: 'paragraph',
      text: 'La présente Politique de Confidentialité explique comment Kinbet collecte, utilise, conserve et protège vos informations personnelles lorsque vous utilisez notre plateforme. Nous nous engageons à traiter vos données de manière responsable et dans le respect du Règlement général sur la protection des données (RGPD) ainsi que de la législation applicable en matière de protection des données personnelles. Veuillez lire attentivement cette politique avant de créer un compte ou d’utiliser nos services.',
    },
  ],
  sections: [
    {
      heading: '1. Qui sommes-nous',
      content: [
        {
          type: 'paragraph',
          text: 'Kinbet exploite la plateforme de jeux et de paris sportifs accessible depuis un ordinateur, un smartphone ou une tablette. Nous agissons en qualité de responsable du traitement pour l’ensemble des données personnelles collectées via cette plateforme. Pour toute question concernant le traitement de vos données, vous pouvez nous contacter à l’adresse support@kinbetcasino.com.',
        },
      ],
    },
    {
      heading: '2. Informations que nous collectons',
      content: [
        {
          type: 'paragraph',
          text: 'Kinbet collecte des informations personnelles à différentes étapes de votre utilisation de la plateforme. Il s’agit notamment de :',
        },
        {
          type: 'list-dotted',
          items: [
            'Données d’inscription : adresse e-mail, nom complet, pays et devise renseignés lors de la création de votre compte',
            'Documents de vérification d’identité : pièce d’identité officielle avec photo et justificatif de domicile transmis dans le cadre de notre processus de vérification',
            'Informations financières : détails des moyens de paiement, historique des transactions, relevés des dépôts et des retraits',
            'Données techniques et d’appareil : adresse IP, type de navigateur, système d’exploitation et journaux d’activité de session',
            'Communications : échanges entre vous et notre assistance, y compris les conversations par chat en direct et les e-mails',
            'Données comportementales : activité de jeu, durée des sessions et habitudes d’utilisation, employées pour assurer le suivi du jeu responsable',
          ],
        },
        {
          type: 'paragraph',
          text: 'Kinbet ne collecte que les informations nécessaires aux finalités décrites dans la présente politique.',
        },
      ],
    },
    {
      heading: '3. Utilisation de vos informations',
      content: [
        {
          type: 'paragraph',
          text: 'Vos données personnelles sont utilisées pour les finalités suivantes :',
        },
        {
          type: 'list-dotted',
          items: [
            'Créer, gérer et administrer votre compte',
            'Vérifier votre identité et votre âge',
            'Traiter les dépôts, les retraits et les autres opérations financières',
            'Gérer les bonus, les promotions, les tournois et les avantages du programme VIP',
            'Surveiller l’activité de jeu à des fins de jeu responsable et appliquer, si nécessaire, des mesures de protection',
            'Détecter et prévenir la fraude, le blanchiment d’argent et toute autre activité illicite',
            'Vous envoyer des communications liées à votre compte, telles que des confirmations de transaction et des alertes de sécurité',
            'Vous envoyer des communications promotionnelles lorsque vous avez accepté d’en recevoir',
            'Améliorer les performances de la plateforme et l’expérience utilisateur à partir de données d’utilisation agrégées',
          ],
        },
        {
          type: 'paragraph',
          text: 'Vous pouvez vous opposer à la réception de communications commerciales à tout moment en modifiant vos préférences dans les paramètres de votre compte ou en nous contactant directement.',
        },
      ],
    },
    {
      heading: '4. Base juridique du traitement',
      content: [
        {
          type: 'paragraph',
          text: 'Kinbet Casino traite vos données personnelles sur les fondements juridiques suivants :',
        },
        {
          type: 'list-dotted',
          items: [
            'Exécution du contrat : traitement nécessaire à l’exécution de nos obligations au titre du contrat de compte, notamment pour la gestion du compte et le traitement des paiements',
            'Obligation légale : traitement effectué pour respecter la réglementation applicable, notamment en matière de lutte contre le blanchiment d’argent et de protection des données',
            'Intérêts légitimes : traitement nécessaire pour protéger la sécurité de notre plateforme, détecter les activités frauduleuses et améliorer nos services',
            'Consentement : traitement des données à des fins de prospection commerciale, lorsque vous nous avez donné votre accord explicite',
          ],
        },
        {
          type: 'paragraph',
          text: 'Lorsque le traitement repose sur votre consentement, vous avez le droit de le retirer à tout moment, sans que cela remette en cause la licéité du traitement effectué avant ce retrait.',
        },
      ],
    },
    {
      heading: '5. Destinataires de vos informations',
      content: [
        {
          type: 'paragraph',
          text: 'Kinbet ne vend pas vos données personnelles à des tiers. Nous pouvons toutefois les partager avec les catégories de destinataires suivantes lorsque cela est nécessaire :',
        },
        {
          type: 'list-dotted',
          items: [
            'Prestataires de paiement et partenaires bancaires : pour permettre la réalisation de transactions sécurisées sur votre compte',
            'Prestataires de vérification d’identité : pour effectuer les contrôles de vérification requis',
            'Autorités de régulation et autorités judiciaires : lorsque la loi nous oblige à divulguer des informations',
            'Organismes de prévention de la fraude : pour lutter contre les activités illicites et la criminalité financière',
            'Fournisseurs technologiques et de plateforme : prestataires tiers qui contribuent au fonctionnement de la plateforme dans le cadre d’accords stricts de traitement des données',
          ],
        },
        {
          type: 'paragraph',
          text: 'Tous les tiers auxquels nous communiquons des données sont tenus de les traiter de manière sécurisée et conformément à la réglementation applicable en matière de protection des données.',
        },
      ],
    },
    {
      heading: '6. Cookies et technologies de suivi',
      content: [
        {
          type: 'paragraph',
          text: 'Kinbet Casino utilise des cookies et des technologies similaires pour assurer le fonctionnement de notre plateforme et améliorer votre expérience. Les cookies sont de petits fichiers texte enregistrés sur votre appareil lorsque vous visitez notre site. Nous utilisons les catégories de cookies suivantes :',
        },
        {
          type: 'list-dotted',
          items: [
            'Cookies essentiels : indispensables au bon fonctionnement de la plateforme, notamment pour la gestion des sessions et les fonctions de sécurité',
            'Cookies analytiques : utilisés pour comprendre la manière dont les joueurs interagissent avec la plateforme et identifier les axes d’amélioration',
            'Cookies de préférences : utilisés pour mémoriser vos paramètres et personnaliser votre expérience',
            'Cookies publicitaires : utilisés pour proposer des contenus promotionnels pertinents lorsque vous y avez consenti',
          ],
        },
        {
          type: 'paragraph',
          text: 'Vous pouvez gérer vos préférences en matière de cookies à tout moment depuis les paramètres de votre navigateur. La désactivation des cookies essentiels peut affecter le fonctionnement de la plateforme.',
        },
      ],
    },
    {
      heading: '7. Durée de conservation',
      content: [
        {
          type: 'paragraph',
          text: 'Kinbet Casino conserve vos données personnelles aussi longtemps que votre compte reste actif, puis pendant une durée minimale de cinq ans après sa clôture, conformément à nos obligations en matière de lutte contre le blanchiment d’argent. Lorsque les données ne sont plus nécessaires à des fins légales ou réglementaires, nous les supprimons ou les anonymisons de manière sécurisée. Les historiques de transactions et les documents de vérification d’identité sont conservés pendant les durées exigées par la loi applicable.',
        },
      ],
    },
    {
      heading: '8. Sécurité des données',
      content: [
        {
          type: 'paragraph',
          text: 'Nous protégeons vos informations personnelles grâce à un chiffrement SSL 256 bits sur l’ensemble des connexions à la plateforme. L’accès aux données personnelles au sein de notre organisation est limité aux membres du personnel qui en ont besoin pour exercer leurs fonctions. Kinbet Casino procède à des examens réguliers de ses pratiques de sécurité et maintient des mesures techniques et organisationnelles destinées à prévenir tout accès non autorisé, toute divulgation ou toute perte de vos données. En cas de violation de données présentant un risque pour vos droits, nous vous en informerons, ainsi que l’autorité de contrôle compétente, conformément à nos obligations légales.',
        },
      ],
    },
    {
      heading: '9. Transferts internationaux de données',
      content: [
        {
          type: 'paragraph',
          text: 'Lorsqu’il est nécessaire de transférer vos données personnelles en dehors de l’Espace économique européen, nous veillons à ce que des garanties appropriées soient en place afin de protéger vos informations selon un niveau équivalent à celui exigé par le RGPD. Ces garanties peuvent comprendre le recours à des clauses contractuelles types approuvées par la Commission européenne ou des transferts vers des pays reconnus comme offrant un niveau de protection adéquat.',
        },
      ],
    },
    {
      heading: '10. Vos droits',
      content: [
        {
          type: 'paragraph',
          text: 'Conformément au RGPD, vous disposez des droits suivants concernant vos données personnelles :',
        },
        {
          type: 'list-dotted',
          items: [
            'Droit d’accès : vous pouvez demander une copie des données personnelles que nous détenons à votre sujet',
            'Droit de rectification : vous pouvez demander la correction de toute information inexacte ou incomplète',
            'Droit à l’effacement : vous pouvez demander la suppression de vos données lorsqu’elles ne sont plus nécessaires aux finalités pour lesquelles elles ont été collectées, sous réserve de nos obligations légales de conservation',
            'Droit à la limitation : vous pouvez demander que nous limitions le traitement de vos données dans certaines circonstances',
            'Droit à la portabilité : vous pouvez demander que vos données vous soient fournies dans un format structuré et lisible par machine',
            'Droit d’opposition : vous pouvez vous opposer au traitement fondé sur nos intérêts légitimes ou effectué à des fins de prospection commerciale',
            'Droit de retirer votre consentement : lorsque le traitement repose sur votre consentement, vous pouvez le retirer à tout moment',
          ],
        },
        {
          type: 'paragraph',
          text: 'Pour exercer l’un de ces droits, veuillez nous contacter à l’adresse support@kinbetcasino.com. Kinbet Casino répond à toute demande valide dans un délai d’un mois. Si vous n’êtes pas satisfait de la manière dont nous traitons vos données, vous avez le droit d’introduire une réclamation auprès de la Commission nationale de l’informatique et des libertés (CNIL) sur cnil.fr.',
        },
      ],
    },
  ],
};

export const pageMeta: { title: string; description: string } = {
  title: 'Casino Kinbet | Politique de Confidentialité',
  description:
    'Consultez la politique de confidentialité de Kinbet : collecte, utilisation, conservation et protection de vos données personnelles conformément au RGPD.',
};
