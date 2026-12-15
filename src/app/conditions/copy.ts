import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

export const pageCopy: {
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
} = {
  title: 'Kinbet Casino – Termes et Conditions',
  content: [
    {
      type: 'paragraph',
      text: 'Les présents Termes et Conditions encadrent l’utilisation de la plateforme et constituent un accord juridiquement contraignant entre vous et Kinbet Casino. En créant un compte ou en utilisant toute partie de notre plateforme, vous confirmez avoir lu, compris et accepté ces conditions dans leur intégralité. Nous nous réservons le droit de modifier ces Termes et Conditions à tout moment. La poursuite de l’utilisation de la plateforme après une modification vaut acceptation des conditions révisées.',
    },
  ],
  sections: [
    {
      heading: '1. Généralités',
      content: [
        {
          type: 'paragraph',
          text: 'Ces conditions s’appliquent à tous les utilisateurs de la plateforme Kinbet, y compris les titulaires d’un compte enregistré et les visiteurs utilisant les modes de démonstration. Les services proposés comprennent les machines à sous, le casino en direct, les jeux de table, les game shows et les paris sportifs, accessibles sur ordinateur, smartphone et tablette. Si l’une des dispositions des présentes est jugée inapplicable, les autres dispositions restent pleinement en vigueur.',
        },
      ],
    },
    {
      heading: '2. Éligibilité',
      content: [
        {
          type: 'paragraph',
          text: 'Pour ouvrir et utiliser un compte sur Kinbet Casino, vous devez remplir les conditions suivantes :',
        },
        {
          type: 'list-dotted',
          items: [
            'Être âgé d’au moins 18 ans',
            'Résider dans un pays où les jeux d’argent en ligne sont légalement autorisés pour vous',
            'Ne pas être inscrit sur un registre d’auto-exclusion ou d’interdiction de jeu applicable',
            'Ne pas être employé, prestataire ou proche parent d’un employé de la plateforme',
          ],
        },
        {
          type: 'paragraph',
          text: 'Nous nous réservons le droit de demander un justificatif d’éligibilité à tout moment. Les comptes ne respectant pas ces critères peuvent être suspendus et les fonds qu’ils contiennent peuvent faire l’objet d’un examen.',
        },
      ],
    },
    {
      heading: '3. Inscription',
      content: [
        {
          type: 'paragraph',
          text: 'Chaque joueur ne peut détenir qu’un seul compte chez Kinbet. Les comptes en double ne sont pas autorisés et peuvent entraîner la fermeture de tous les profils associés ainsi que la perte des soldes qu’ils contiennent. Lors de l’inscription, vous devez fournir des informations exactes et sincères, notamment votre adresse e-mail, votre nom complet, votre pays et votre devise. Vous pouvez également saisir un code promotionnel si vous en possédez un. Vous êtes responsable de la confidentialité de vos identifiants de connexion. Toute activité effectuée depuis votre compte relève de votre responsabilité.',
        },
      ],
    },
    {
      heading: '4. Vérification du compte (KYC)',
      content: [
        {
          type: 'paragraph',
          text: 'Afin de respecter nos obligations de sécurité et de conformité, chaque joueur doit compléter une vérification d’identité avant que les retraits puissent être traités. Le processus de vérification comprend les étapes suivantes :',
        },
        {
          type: 'list-dotted',
          items: [
            'Validation de l’adresse e-mail renseignée lors de l’inscription',
            'Envoi d’une pièce d’identité officielle en cours de validité avec photo',
            'Envoi d’un justificatif de domicile récent',
          ],
        },
        {
          type: 'paragraph',
          text: 'La vérification des documents peut prendre jusqu’à 48 heures. Tant que la vérification n’est pas terminée, les demandes de retrait ne sont pas approuvées. Nous pouvons demander des documents supplémentaires à tout moment si nous le jugeons nécessaire.',
        },
      ],
    },
    {
      heading: '5. Dépôts et retraits',
      content: [
        {
          type: 'paragraph',
          text: '5.1 Dépôts',
        },
        {
          type: 'paragraph',
          text: 'Les dépôts sont traités via des passerelles de paiement sécurisées. Kinbet accepte les cartes bancaires (Visa, Mastercard), les virements bancaires, les portefeuilles électroniques (Skrill, Neteller, MiFinity, Jeton), Paysafecard, CashToCode, Binance Pay ainsi que plusieurs cryptomonnaies, dont Bitcoin, Ethereum, Litecoin, USDT, USDC, Ripple, Bitcoin Cash, Dogecoin et Cardano.',
        },
        {
          type: 'paragraph',
          text: 'Le dépôt minimum est de 20 €, à l’exception des dépôts en Bitcoin, pour lesquels le minimum est de 30 €. Les plafonds maximums varient selon le moyen de paiement : 3 000 € par dépôt pour Visa, 2 000 € pour Mastercard et 400 € pour CashToCode ; la plupart des autres méthodes permettent des dépôts allant jusqu’à 5 000 €. Kinbet ne facture aucun frais sur les dépôts, mais votre prestataire de paiement peut appliquer ses propres frais. Les dépôts doivent être effectués depuis un moyen de paiement ouvert à votre nom.',
        },
        {
          type: 'paragraph',
          text: '5.2 Retraits',
        },
        {
          type: 'paragraph',
          text: 'Pour demander un retrait, connectez-vous à votre compte, ouvrez la section Paiements et sélectionnez l’une des méthodes proposées. Le délai de traitement dépend du moyen choisi, des vérifications nécessaires et des conditions de votre compte. Les plafonds de retrait mensuels peuvent évoluer selon votre statut dans le programme VIP. Les retraits sont, en principe, effectués via le même moyen de paiement que celui utilisé pour le dépôt. Nous nous réservons le droit d’effectuer des contrôles de sécurité supplémentaires avant d’approuver toute demande de retrait.',
        },
      ],
    },
    {
      heading: '6. Bonus et promotions',
      content: [
        {
          type: 'paragraph',
          text: 'Tous les bonus et offres promotionnels sont soumis à des conditions spécifiques, notamment un dépôt minimum et des exigences de mise. Les fonds bonus doivent être misés conformément à ces exigences avant que les gains associés puissent être retirés.',
        },
        {
          type: 'paragraph',
          text: '6.1 Bonus de bienvenue',
        },
        {
          type: 'table',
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
        {
          type: 'paragraph',
          text: 'Le bonus de bienvenue s’applique au premier dépôt et doit être sélectionné lors de l’inscription. À l’expiration du délai de 10 jours, le bonus et les gains associés non misés peuvent être annulés.',
        },
        {
          type: 'paragraph',
          text: '6.2 Autres promotions',
        },
        {
          type: 'paragraph',
          text: 'Les offres de rechargement hebdomadaires sont réservées aux joueurs existants éligibles. Le cashback hebdomadaire Casino Live s’élève à 25 % des pertes admissibles, dans la limite de 200 €, avec une mise de 1×. Le cashback VIP peut atteindre 15 %, avec un plafond de 3 000 €, selon le statut VIP du joueur et les conditions de l’offre. Les tournois, tels que Treasure Island Madness, sont soumis à leur propre règlement.',
        },
        {
          type: 'paragraph',
          text: '6.3 Règles générales',
        },
        {
          type: 'paragraph',
          text: 'Un seul bonus peut être actif à la fois. Les bonus sont destinés à un usage personnel et ne peuvent pas être transférés d’un compte à un autre. Toute tentative d’abus de bonus, de collusion ou d’utilisation de comptes multiples peut entraîner l’annulation du bonus et des gains. Nous nous réservons le droit de retirer, modifier ou annuler toute offre promotionnelle à tout moment.',
        },
      ],
    },
    {
      heading: '7. Programme VIP',
      content: [
        {
          type: 'paragraph',
          text: 'Le programme VIP Kinbet comprend cinq niveaux de fidélité. Selon le niveau atteint, les membres peuvent bénéficier d’offres personnalisées, de cashback, de plafonds de retrait mensuels améliorés, de promotions exclusives et, pour certains statuts, d’un gestionnaire de compte dédié. La progression dépend des critères de fidélité de Kinbet. Les avantages précis et les conditions d’attribution sont consultables dans l’espace VIP. Kinbet peut modifier le programme ou les conditions d’accès à chaque niveau.',
        },
      ],
    },
    {
      heading: '8. Jeu responsable',
      content: [
        {
          type: 'paragraph',
          text: 'Chez Kinbet Casino, nous nous engageons à offrir un environnement de jeu sûr. Le jeu est réservé aux personnes majeures et doit rester un divertissement. Nous vous encourageons à fixer vos limites avant de jouer, à ne miser que ce que vous pouvez vous permettre de perdre, à faire des pauses régulières et à ne jamais chercher à récupérer vos pertes. Les joueurs qui souhaitent limiter ou interrompre leur activité peuvent nous contacter à tout moment pour demander des limites de dépôt, une pause temporaire ou une auto-exclusion de leur compte.',
        },
        {
          type: 'paragraph',
          text: 'Si vous êtes préoccupé par vos habitudes de jeu ou par celles d’un proche, vous pouvez contacter Joueurs Info Service au 09 74 75 13 13 (appel non surtaxé), service d’aide gratuit et confidentiel, ou consulter le site joueurs-info-service.fr. Nous n’encouragerons jamais un joueur à continuer à jouer au-delà de ses limites.',
        },
      ],
    },
    {
      heading: '9. Équité des jeux',
      content: [
        {
          type: 'paragraph',
          text: 'Les jeux proposés sur la plateforme reposent sur des générateurs de nombres aléatoires pour garantir des résultats équitables et imprévisibles. Les jeux en direct sont animés par de véritables croupiers et diffusés en temps réel par des fournisseurs reconnus. Les résultats ne peuvent être manipulés ni par Kinbet ni par les joueurs. Les pourcentages de retour au joueur, lorsqu’ils sont indiqués pour un jeu, correspondent à des moyennes théoriques à long terme et ne garantissent aucun résultat lors d’une session donnée.',
        },
      ],
    },
    {
      heading: '10. Limitation de responsabilité',
      content: [
        {
          type: 'paragraph',
          text: 'Kinbet n’est pas responsable des pertes résultant de défaillances techniques, d’interruptions de service ou de circonstances échappant à notre contrôle raisonnable. Nous ne garantissons pas un accès ininterrompu à la plateforme et déclinons toute responsabilité pour les pertes liées à une interruption de service, à des problèmes de connexion ou à une incompatibilité d’appareil. En cas de dysfonctionnement d’un jeu, les parties jouées et les gains concernés peuvent être annulés. Notre responsabilité totale envers un joueur, en lien avec son utilisation de la plateforme, ne saurait excéder le montant total déposé par ce joueur au cours des 12 mois précédant la réclamation concernée.',
        },
      ],
    },
    {
      heading: '11. Confidentialité et protection des données',
      content: [
        {
          type: 'paragraph',
          text: 'Kinbet collecte et traite vos données personnelles conformément à la réglementation applicable en matière de protection des données, notamment le RGPD, et à notre Politique de confidentialité. Ces données sont collectées pour la gestion des comptes, la vérification d’identité, le respect des obligations réglementaires et l’amélioration de nos services. Nous ne vendons pas et ne partageons pas vos informations personnelles avec des tiers non autorisés. Vous disposez d’un droit d’accès, de rectification et de suppression de vos données personnelles, que vous pouvez exercer à tout moment en nous contactant directement.',
        },
      ],
    },
    {
      heading: '12. Droit applicable et litiges',
      content: [
        {
          type: 'paragraph',
          text: 'Les présents Termes et Conditions sont régis et interprétés conformément à la législation applicable à l’exploitation de la plateforme. Tout litige lié à votre utilisation de la plateforme doit d’abord être soumis à notre service client afin de rechercher une solution amiable. Si le différend n’est pas résolu, vous pouvez recourir aux voies de règlement des litiges prévues par la loi.',
        },
      ],
    },
    {
      heading: '13. Contact',
      content: [
        {
          type: 'paragraph',
          text: 'Pour toute question concernant ces Termes et Conditions ou votre compte, notre équipe d’assistance est disponible 24 h/24 et 7 j/7 :',
        },
        {
          type: 'list-dotted',
          items: [
            'Chat en direct : accessible directement sur la plateforme',
            'Centre d’aide : articles et réponses aux questions fréquentes',
            'E-mail : support@kinbetcasino.com',
          ],
        },
        {
          type: 'paragraph',
          text: 'Nous nous efforçons de répondre à chaque demande rapidement et de la résoudre dès le premier contact.',
        },
      ],
    },
  ],
};

export const pageMeta: { title: string; description: string } = {
  title: 'Kinbet en ligne | Termes et Conditions',
  description:
    'Consultez les termes et conditions de Kinbet casino online : éligibilité, inscription, vérification, dépôts, retraits, bonus, jeu responsable et protection des joueurs.',
};
