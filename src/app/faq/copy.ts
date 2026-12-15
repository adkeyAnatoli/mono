import type { ContentItem } from '@/src/app/interfaces/dataInterface';
import type { StaticPageSection } from '@/src/app/components/staticContent/mapSectionsToFaqItems';

export const pageCopy: {
  title: string;
  content: ContentItem[];
  sections: StaticPageSection[];
} = {
  title: 'Kinbet Casino FR – Foire aux questions',
  content: [
    {
      type: 'paragraph',
      text: 'Nous avons réuni les réponses aux questions les plus fréquentes des joueurs de Kinbet. Si vous ne trouvez pas l’information recherchée, notre équipe d’assistance est disponible à tout moment par chat en direct ou par e-mail.',
    },
  ],
  sections: [
    {
      heading:
        'Comment récupérer mon mot de passe si je n’ai plus accès à mon compte ?',
      content: [
        {
          type: 'paragraph',
          text: 'Rendez-vous sur la page de connexion et cliquez sur le lien de récupération du mot de passe. Vous pourrez ensuite en définir un nouveau. Une fois l’accès rétabli, nous vous recommandons de choisir un mot de passe unique et sécurisé, que vous n’utilisez sur aucun autre site. Si vous rencontrez la moindre difficulté, notre assistance peut vous aider par chat en direct.',
        },
      ],
    },
    {
      heading: 'Comment utiliser un code promotionnel sur Kinbet ?',
      content: [
        {
          type: 'paragraph',
          text: 'Lors de la création de votre compte, un champ vous permet d’ajouter un code promotionnel si vous en possédez un. Vous choisissez ensuite votre bonus préféré, Casino ou Paris sportifs, puis vous finalisez votre inscription. Pensez à vérifier les conditions associées à chaque offre avant de l’activer.',
        },
      ],
    },
    {
      heading: 'Comment fonctionne le bonus de bienvenue ?',
      content: [
        {
          type: 'paragraph',
          text: 'Le bonus de bienvenue offre 250 % sur votre premier dépôt, jusqu’à 3 000 €, accompagné de 350 tours gratuits. Un dépôt minimum de 20 € est nécessaire. Le bonus doit être sélectionné lors de l’inscription, puis activé après votre premier dépôt. Vous retrouvez ensuite vos récompenses dans votre compte.',
        },
      ],
    },
    {
      heading: 'Quelles sont les conditions de mise du bonus de bienvenue ?',
      content: [
        {
          type: 'paragraph',
          text: 'Le bonus est soumis à une exigence de mise de 35 fois le montant du dépôt et du bonus. Les gains issus des tours gratuits sont soumis à une exigence de mise de 40 fois. Vous disposez de 10 jours pour remplir ces conditions. Les fonds doivent être misés avant que les gains associés puissent être retirés.',
        },
      ],
    },
    {
      heading: 'Comment fonctionne le cashback ?',
      content: [
        {
          type: 'paragraph',
          text: 'Kinbet propose deux types de cashback. Le cashback hebdomadaire Casino Live permet de récupérer 25 % des pertes admissibles, dans la limite de 200 €, avec une mise de 1×. Le cashback VIP peut aller jusqu’à 15 %, avec un plafond de 3 000 €, selon votre statut VIP et les conditions de l’offre. Les détails de chaque promotion sont consultables dans votre compte.',
        },
      ],
    },
    {
      heading:
        'Combien de niveaux compte le programme VIP et quels sont ses avantages ?',
      content: [
        {
          type: 'paragraph',
          text: 'Le programme VIP Kinbet comprend cinq niveaux de fidélité. Plus vous progressez, plus les avantages évoluent : offres personnalisées, cashback, plafonds de retrait mensuels améliorés, promotions exclusives et, pour certains statuts, un gestionnaire de compte dédié. Les critères de progression et les conditions d’attribution sont disponibles dans l’espace VIP de votre compte.',
        },
      ],
    },
    {
      heading:
        'L’application mobile offre-t-elle les mêmes fonctionnalités que la version ordinateur ?',
      content: [
        {
          type: 'paragraph',
          text: 'Oui. Kinbet fonctionne sur les appareils iOS et Android et vous donne accès aux machines à sous, au casino en direct, aux paris sportifs, aux promotions, au programme VIP, aux dépôts et retraits ainsi qu’à l’assistance. L’interface responsive s’adapte automatiquement à la taille de votre écran, ce qui facilite la navigation sur smartphone comme sur tablette.',
        },
      ],
    },
    {
      heading: 'Quels documents dois-je fournir pour vérifier mon identité ?',
      content: [
        {
          type: 'paragraph',
          text: 'Vous devrez transmettre une pièce d’identité officielle en cours de validité avec photo, accompagnée d’un justificatif de domicile récent. La vérification des documents peut prendre jusqu’à 48 heures. Une fois vos documents validés, votre compte est entièrement actif et vos demandes de retrait peuvent être traitées.',
        },
      ],
    },
    {
      heading: 'Quels jeux et quels fournisseurs trouve-t-on sur Kinbet ?',
      content: [
        {
          type: 'paragraph',
          text: 'Le catalogue rassemble des machines à sous, des jeux de table, des jeux en direct et des game shows, proposés par des studios reconnus tels que Pragmatic Play, Evolution, NetEnt, Playtech, Belatra Games et Microgaming. Les jeux sont classés en catégories (Top, Nouveautés, Populaires, Exclusivités, Bonus Buy, Megaways, Machines à sous et Jeux de table), ce qui permet de trouver rapidement un titre précis.',
        },
      ],
    },
    {
      heading: 'Quels jeux en direct sont disponibles ?',
      content: [
        {
          type: 'paragraph',
          text: 'Le casino en direct propose de la roulette, du blackjack, du baccarat, du poker de casino, des tables internationales, des jeux de dés et des game shows, tous animés par de véritables croupiers. Parmi les titres disponibles figurent Ca$h Collect Roulette, Blackjack League, Speed Baccarat A, Casino Hold’em Live, Sweet Bonanza CandyLand et Adventures Beyond Wonderland.',
        },
      ],
    },
    {
      heading: 'Peut-on parier sur le sport sur Kinbet ?',
      content: [
        {
          type: 'paragraph',
          text: 'Oui. Une section est consacrée aux paris sportifs, avec des événements de football, de tennis, de basketball, de hockey et d’autres disciplines internationales. Vous pouvez consulter les cotes, choisir vos marchés et gérer vos paris directement depuis votre compte Kinbet. Lors de l’inscription, vous pouvez sélectionner le bonus Paris sportifs.',
        },
      ],
    },
    {
      heading: 'Quelles promotions sont proposées aux joueurs existants ?',
      content: [
        {
          type: 'paragraph',
          text: 'Après votre premier dépôt, vous pouvez bénéficier de bonus de rechargement hebdomadaires, de cashback, de défis et d’événements spéciaux. Des tournois sont également organisés régulièrement, comme Treasure Island Madness, associé à Pragmatic Play et doté de 250 000 €. Chaque offre est soumise à ses propres conditions, à consulter avant participation.',
        },
      ],
    },
    {
      heading: 'Quels moyens de paiement puis-je utiliser ?',
      content: [
        {
          type: 'paragraph',
          text: 'Kinbet accepte les cartes Visa et Mastercard, les virements bancaires, Paysafecard, Skrill, Neteller, CashToCode, Jeton, MiFinity, Binance Pay et de nombreuses cryptomonnaies, dont Bitcoin, Ethereum, Litecoin, USDT, USDC, Ripple, Bitcoin Cash, Dogecoin et Cardano. Le dépôt minimum est de 20 €, sauf pour le Bitcoin (30 €). Les plafonds de dépôt varient selon la méthode choisie.',
        },
      ],
    },
    {
      heading: 'Comment demander un retrait ?',
      content: [
        {
          type: 'paragraph',
          text: 'Connectez-vous à votre compte, ouvrez la section Paiements et sélectionnez l’une des méthodes proposées. Le délai de traitement dépend du moyen choisi, des vérifications nécessaires et des conditions de votre compte. Les plafonds de retrait mensuels peuvent augmenter avec votre progression dans le programme VIP.',
        },
      ],
    },
    {
      heading: 'Comment contacter l’assistance Kinbet ?',
      content: [
        {
          type: 'paragraph',
          text: 'Notre équipe est disponible 24 h/24 et 7 j/7 par chat en direct sur la plateforme ou par e-mail à support@kinbetcasino.com. Le centre d’aide regroupe également des réponses aux questions les plus fréquentes. Pour une demande concernant votre compte, pensez à indiquer l’adresse e-mail de votre inscription afin d’accélérer le traitement.',
        },
      ],
    },
    {
      heading:
        'Où trouver de l’aide si je pense avoir un problème avec le jeu ?',
      content: [
        {
          type: 'paragraph',
          text: 'Le jeu doit rester un divertissement et est réservé aux personnes majeures. Si vous souhaitez limiter ou interrompre votre activité, contactez notre assistance pour demander des limites de dépôt, une pause ou une auto-exclusion. Vous pouvez aussi joindre Joueurs Info Service au 09 74 75 13 13, un service d’aide gratuit et confidentiel.',
        },
      ],
    },
  ],
};

export const pageMeta: { title: string; description: string } = {
  title: 'Kinbet Casino en ligne | FAQ – Vos questions, nos réponses',
  description:
    'Trouvez les réponses aux questions fréquentes sur Kinbet : bonus, inscription, vérification, paiements, programme VIP, accès mobile et assistance.',
};
