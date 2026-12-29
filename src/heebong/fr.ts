import { ko } from "./ko";
// Texte français. Mêmes faits que le coréen (ko.ts). Le texte à l'intérieur des écrans d'exemple reste en coréen.
// 대표 프로젝트 문구 (한국어와 같은 순서: 해외 사이트, 통합 계정, 학습 플랫폼, 웨비나)
const PROJECTS = [{"title": "Réunir des sites étrangers dispersés en un seul", "summary": "J'ai regroupé dans une seule structure des sites séparés par produit et par pays.", "problem": "Plus de 8 sites produits étaient gérés séparément, et les sites par pays étaient eux aussi divisés. Les produits et les canaux de contact visibles changeaient selon le pays et la langue.", "decision": "Même sur le même site en anglais, chaque pays devait voir un contenu différent. J'ai donc fixé les règles d'affichage selon le pays de connexion, et non selon la langue.", "work": "J'ai conçu l'architecture de l'information commune, les règles d'affichage par pays et les parcours de contact. J'ai fixé l'ordre de lancement en mettant en balance les demandes des filiales et les capacités de développement.", "result": "C'est devenu un seul site en coréen, anglais, japonais et espagnol. Il a ensuite été étendu aux sites d'Amérique du Nord et du Sud."}, {"title": "Réunir les comptes de chaque service en un seul compte e-mail", "summary": "J'ai conçu, par type d'utilisateur, le passage des utilisateurs existants vers la nouvelle connexion.", "problem": "Chaque produit et service avait son propre mode de connexion, si bien qu'une même personne devait gérer plusieurs comptes.", "decision": "J'ai divisé la migration en trois parcours, selon que l'utilisateur avait des informations vérifiées et selon qu'il se trouvait en Corée ou à l'étranger. Pendant la transition, l'ancien identifiant et la connexion par e-mail étaient tous deux acceptés.", "work": "J'ai repensé la connexion, l'inscription, la récupération de compte, la modification des informations et la suppression du compte. J'ai aussi défini le traitement des exceptions, comme une adresse e-mail déjà utilisée.", "result": "J'ai informé les utilisateurs par e-mail, pop-up et FAQ tout en suivant l'avancement de la migration, et la nouvelle plateforme de comptes a ouvert en juillet 2023."}, {"title": "Une plateforme d'apprentissage pour rendre des devoirs et obtenir un certificat", "period": "2026.02-Aujourd'hui", "summary": "J'ai créé un parcours où l'on ne se contente pas de regarder des vidéos : on pratique et on obtient un certificat.", "problem": "Avec des vidéos seules, les utilisateurs avaient peu de raisons de se connecter ou de revenir.", "decision": "J'ai séparé le lancement, avec les devoirs d'abord puis les quiz et les cours, en tenant compte de l'impact marketing et de ce qui pouvait être développé.", "work": "J'ai conçu le parcours, de la recherche d'un devoir à la remise, la relecture par un expert, la demande de corrections et la délivrance du certificat. J'ai aussi défini ce que l'utilisateur et l'opérateur peuvent faire à chaque étape.", "result": "Les devoirs ont été lancés en août 2026, puis les quiz et les cours en décembre."}, {"title": "Refonte de la plateforme de contenus webinaires", "period": "2026.02-Aujourd'hui", "summary": "J'ai permis de parcourir les vidéos selon plusieurs critères, tout en revoyant la façon dont l'équipe gère les contenus.", "problem": "Tout est parti d'une demande de l'équipe marketing, qui voulait suivre les inscriptions aux webinaires dans l'outil de gestion client. En regardant de plus près, il fallait modifier chaque publication quand le titre d'un intervenant changeait, et les contenus recommandés étaient choisis à la main à chaque fois.", "decision": "Au lieu de seulement connecter le formulaire demandé, j'ai inclus la gestion des contenus dans la même refonte.", "work": "J'ai réuni les contenus et les informations sur les intervenants au même endroit et créé des filtres par domaine, produit, région et niveau. Les contenus sur des sujets proches sont désormais recommandés automatiquement.", "result": "Le lancement s'est fait en trois étapes, avec des formations et des guides pour que les filiales du Japon et d'Australie publient elles-mêmes leurs contenus. Quand la lecture vidéo a été bloquée dans un pays, j'ai mis en place un autre moyen de visionnage en une journée."}];

export const fr = {
  ...ko,
  meta: { title: "Hee Sung Kim | Product Manager" },
  nav: {
    ...ko.nav,
    home: "Accueil",
    feedback: "Retours",
    menuLabel: "Aller à la section",
    languageLabel: "Langue",
    links: [
      { id: "projects", label: "Projets" },
      { id: "feedback", label: "Ce que disent mes collègues" },
      { id: "career", label: "Parcours et contact" },
    ],
  },
  home: { role: "Product Manager", name: "Hee Sung Kim" },
  hero: {
    ...ko.hero,
    role: "Product Manager",
    name: "Hee Sung Kim",
    headline: "Je conçois des services web internationaux.",
    headlineBreakAfter: 0,
    headlineMobileBreakAfter: 0,
    headlineIcons: { 1: "pencil", 4: "browser", 5: "globe" } as Record<number, "globe" | "browser" | "pencil">,
    ctaProjects: "Voir les projets",
  },
  glance: {
    ...ko.glance,
    title: "En bref",
    items: [
      { num: 5, unit: "+ ans", plus: true, label: "à concevoir des services web internationaux", full: "5+ ans à concevoir des services web internationaux", graphic: "bar" },
      { num: 10, unit: "+ pays", plus: true, label: "coordonner les demandes des filiales", full: "10+ pays où j'ai coordonné les demandes des filiales", graphic: "dots" },
      { num: 4, unit: " langues", plus: false, label: "pour un site de marque", full: "4 langues pour un site de marque que j'ai conçu", graphic: "langs" },
    ],
  },
  projects: {
    title: "Projets phares",
    open: "Voir le détail",
    close: "Fermer",
    labels: {"problem": "Problème", "decision": "Décision", "work": "Ce que j'ai fait", "result": "Résultat", "figure": "Illustration"},
    items: ko.projects.items.map((it, i) => ({ ...it, ...PROJECTS[i] })),
  },
  otherProjects: {
    title: "Autres projets",
    companyAbout: {"MIDAS IT": "Entreprise qui crée des logiciels d'ingénierie pour analyser et concevoir des structures comme les bâtiments, les ponts et les sols", "elago Korea": "Marque qui fabrique des coques et des accessoires pour appareils Apple et Samsung"} as Record<string, string>,
    aboutLabel: "À propos",
    items: [
      { company: "MIDAS IT", name: "Outil interne de gestion", period: "2022.07-2023.07", text: "J'ai conçu un outil interne pour gérer les membres, les produits et les conditions d'utilisation au même endroit." },
      { company: "MIDAS IT", name: "Communauté d'ingénieurs", period: "2024.09-2026.02", text: "À partir de recherches auprès de plus de 60 ingénieurs en structure, j'ai conçu une fonction de portfolio pour présenter leur parcours et des scénarios de recommandation de contenus par IA, jusqu'à la phase bêta." },
      { company: "MIDAS IT", name: "Amélioration d'une campagne participative", period: "2026.10", text: "J'ai analysé les données de visite, proposé dix améliorations et je les ai appliquées moi-même." },
      { company: "MIDAS IT", name: "Refonte de la page événements", period: "2026.11", text: "J'ai transformé une page centrée sur de grandes bannières en une page où l'on trouve les événements par calendrier et par recherche, et comparé quatre semaines avant et après." },
      { company: "elago Korea", name: "Marketplace Amazon France", period: "2020.05-2021.05", text: "J'ai géré les publicités, les promotions et les fiches produits, et travaillé avec des influenceurs locaux en anglais et en français." },
    ],
  },
  feedback: {
    ...ko.feedback,
    title: "Ce que disent mes collègues",
    subtitle: "Retours reçus en travaillant avec de nombreuses équipes",
    total: "Total",
    count: "retours",
    anonymous: "Anonyme",
    more: "Voir plus",
    less: "Réduire",
  },
  feedbackHighlights: {
    0: "Accueille les nouveaux défis et les changements positivement, sans crainte",
    1: "contribue largement au progrès de l'équipe en proposant de bonnes idées",
    2: "une influence sur le plus grand nombre de domaines",
    3: "de loin le dossier de conception le plus abouti que j'aie reçu jusqu'ici",
    4: "ce que veut dire bien travailler, et travailler avec finesse",
    5: "créer des échanges naturels et positifs",
    6: "trouvez toujours un moyen de le résoudre, vous passez à l'action et vous obtenez un résultat",
    7: "en réfléchissant toujours du point de vue du client",
    8: "construire des résultats ensemble",
    9: "aussi centrale pour les résultats",
    10: "Travaille avec initiative, en phase avec les objectifs de l'équipe",
    11: "Repère vite ce qui est nécessaire",
    12: "communique en s'appuyant sur des faits",
    13: "réunir harmonieusement des points de vue différents",
    14: "le travail assidu et la bonne humeur se rejoignent pour rendre la conception à la fois efficace et agréable",
    15: "cette façon professionnelle de concevoir de manière convaincante",
  } as Record<number, string>,
  career: {
    ...ko.career,
    title: "Parcours et contact",
    experienceTitle: "Expérience",
    educationTitle: "Formation",
    languagesTitle: "Langues",
    contactTitle: "Contact",
    present: "Aujourd'hui",
    linkedInLabel: "Voir le profil",
    emailLabel: "E-mail",
    experience: [
      { company: "MIDAS IT", role: "Product Manager", start: "2021.08", end: null as string | null },
      { company: "elago Korea", role: "Europe Marketing Manager", start: "2020.05", end: "2021.05" as string | null },
    ],
    education: [
      { school: "Université Hankuk des études étrangères", detail: "Double cursus en interprétation et traduction du français, et en gestion" },
      { school: "Université Lumière Lyon 2", schoolFr: "", detail: "Étudiante en échange" },
    ],
    languages: [
      { lang: "Anglais", cert: "OPIc IH" },
      { lang: "Français", cert: "DELF B2" },
    ],
  },
  footer: { backToTop: "Retour en haut" },
  feedbackData: [
    {
      feedback:
        "S'investit pleinement dans son travail et cherche, par son attitude et sa manière de faire, à aider l'équipe à collaborer plus sereinement. Accueille les nouveaux défis et les changements positivement, sans crainte.",
      date: "2026",
    },
    {
      feedback:
        "Malgré une lourde charge de travail, mène bien ses missions et contribue largement au progrès de l'équipe en proposant de bonnes idées.",
      date: "2026",
    },
    {
      feedback:
        "Exerce une influence sur le plus grand nombre de domaines de l'équipe, de la conception au développement. Sa façon de prendre les devants, en menant de front le travail de fond pour collaborer avec l'équipe et les tâches de conception essentielles, est impressionnante.",
      date: "2026",
    },
    {
      feedback:
        "En concevant de nouvelles fonctionnalités et en améliorant les existantes, comprend précisément les clients et y réfléchit en profondeur, pour des livrables soignés et centrés sur l'utilisateur. C'est de loin le dossier de conception le plus abouti que j'aie reçu jusqu'ici.",
      date: "2026",
    },
    {
      feedback:
        "Montre très bien ce que veut dire bien travailler, et travailler avec finesse. Excelle aussi dans le travail d'équipe et la collaboration, et son énergie positive est vraiment marquante.",
      date: "2026",
    },
    {
      feedback:
        "Tout au long de notre collaboration, vous nous avez activement soutenus en tenant compte des objectifs et des résultats de chacun, et votre façon de créer des échanges naturels et positifs m'a marqué.",
      date: "2026",
    },
    {
      feedback:
        "Quels que soient la situation ou le problème, vous trouvez toujours un moyen de le résoudre, vous passez à l'action et vous obtenez un résultat. Cela m'impressionne à chaque fois !",
      date: "2026",
    },
    {
      feedback:
        "Vous accordez de l'importance aux détails comme à la cohérence d'ensemble, et vous améliorez la qualité en réalisant vous-même ce qui est nécessaire. Surtout, votre façon de collaborer, en réfléchissant toujours du point de vue du client pour trouver des pistes d'amélioration, était très positive.",
      date: "2026",
    },
    {
      feedback:
        "J'apprécie de vous voir toujours aborder les tâches difficiles avec un état d'esprit positif. Grâce à votre bonne humeur, Heesung, construire des résultats ensemble a été un plaisir.",
      date: "2025",
    },
    {
      feedback:
        "A le plus grand impact sur les résultats concrets, à commencer par la gestion de projet et le suivi des problèmes. Impressionnant de voir une personne aussi centrale pour les résultats assumer ses responsabilités jusqu'au bout.",
      date: "2025",
    },
    {
      feedback:
        "Joue un rôle actif dans tous les domaines de l'équipe et réfléchit avec ses collègues à leurs difficultés. Travaille avec initiative, en phase avec les objectifs de l'équipe.",
      date: "2025",
    },
    {
      feedback:
        "Repère vite ce qui est nécessaire et mène le travail avec soin et initiative.",
      date: "2025",
    },
    {
      feedback:
        "Met ses compétences en marketing au service des projets en cours pour en tirer des conclusions variées, orientées résultats. Trouve elle-même son rôle dans chaque projet et s'en acquitte bien. Communique avec une attitude positive, écoute attentivement l'avis des autres et les aide à obtenir leurs propres résultats. Aborde les projets avec une vision large et joue son rôle dans la résolution des problèmes. Cherche à juger objectivement pour prendre des décisions et communique en s'appuyant sur des faits.",
      date: "2024",
    },
    {
      feedback:
        "S'appuie sur sa rigueur pour mener à bien ses missions et anime l'équipe par une attitude toujours lumineuse et positive. Très accessible, elle communique facilement avec de nombreux collègues et occupe une place centrale dans la collaboration. Son énergie positive se diffuse naturellement en réunion comme en projet, et garde chacun motivé vers l'objectif. Respectueuse des avis des autres, elle sait aussi réunir harmonieusement des points de vue différents, ce qui semble créer de la cohésion même dans les projets complexes.",
      date: "2024",
    },
    {
      feedback:
        "Une conceptrice dont j'aimerais suivre l'exemple, chez qui le travail assidu et la bonne humeur se rejoignent pour rendre la conception à la fois efficace et agréable.",
      date: "2024",
    },
    {
      feedback:
        "Votre volonté d'accepter chaque mission et de la mener parfaitement a été un exemple pour moi. C'était bien de vous voir, en plus de la conception, gérer le calendrier des sprints et continuer sans vous plaindre, avec sens des responsabilités, les tâches héritées de votre équipe précédente. Vos dossiers ont aussi un objectif clair, et cette façon professionnelle de concevoir de manière convaincante était vraiment remarquable.",
      date: "2024",
    },
  ],
};
