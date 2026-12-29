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
      { num: 10, unit: "+ pays", plus: true, label: "de filiales à coordonner", full: "10+ pays de filiales dont j'ai coordonné les demandes", graphic: "dots" },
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
    0: "Adopte les nouveaux défis et changements avec un état d'esprit positif et sans crainte",
    1: "contribue grandement au développement de l'équipe en présentant des idées innovantes",
    2: "une influence dans les domaines les plus vastes",
    3: "la proposition la plus aboutie que j'ai reçue à ce jour",
    4: "ce que signifie bien travailler et avec finesse",
    5: "créer des échanges naturels et positifs",
    6: "trouvez toujours un moyen de le résoudre, vous passez à l'action et vous obtenez un résultat",
    7: "en réfléchissant toujours du point de vue du client",
    8: "travailler ensemble pour obtenir des résultats",
    9: "au cœur de l'impact sur les performances",
    10: "travaille de manière proactive en alignement avec les objectifs de l'équipe",
    11: "Identifie rapidement ce qui est nécessaire",
    12: "communique avec des preuves",
    13: "intégrer harmonieusement différentes perspectives",
    14: "où l'effort diligent rencontre une personnalité lumineuse, poursuivant à la fois l'efficacité et le plaisir",
    15: "approche professionnelle de la planification avec un contenu ciblé et persuasif",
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
        "S'efforce de s'immerger dans le travail et d'influencer positivement les membres de l'équipe par son attitude et son approche pour favoriser une collaboration confortable. Adopte les nouveaux défis et changements avec un état d'esprit positif et sans crainte.",
      date: "2026",
    },
    {
      feedback:
        "Malgré une charge de travail importante, résout efficacement les tâches assignées et contribue grandement au développement de l'équipe en présentant des idées innovantes.",
      date: "2026",
    },
    {
      feedback:
        "Démontre une influence dans les domaines les plus vastes de la planification et du développement de l'équipe. C'est impressionnant de voir comment il/elle dirige de manière proactive tout en équilibrant le travail de collaboration fondamental avec les responsabilités de planification essentielles.",
      date: "2026",
    },
    {
      feedback:
        "Dans le processus de planification de nouvelles fonctionnalités et d'amélioration des existantes, démontre une compréhension précise du client et une réflexion rigoureuse, créant des résultats avec une haute perspective utilisateur et une grande complétude. C'est de loin la proposition la plus aboutie que j'ai reçue à ce jour.",
      date: "2026",
    },
    {
      feedback:
        "Illustre ce que signifie bien travailler et avec finesse. Excelle dans le travail d'équipe et la collaboration, avec une énergie positive remarquablement impressionnante.",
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
        "Aborde toujours les tâches difficiles avec un état d'esprit positif. Ce fut un plaisir de travailler ensemble pour obtenir des résultats grâce à la disposition joyeuse de Heesung.",
      date: "2025",
    },
    {
      feedback:
        "A l'impact le plus significatif sur les résultats pratiques, depuis la gestion de projet et le suivi des problèmes. Impressionnant de voir quelqu'un qui est au cœur de l'impact sur les performances tout en assumant ses responsabilités jusqu'au bout.",
      date: "2025",
    },
    {
      feedback:
        "Contribue activement dans divers domaines des responsabilités de l'équipe, fait preuve d'empathie face aux défis des collègues et travaille de manière proactive en alignement avec les objectifs de l'équipe.",
      date: "2025",
    },
    {
      feedback:
        "Identifie rapidement ce qui est nécessaire et dirige les tâches méticuleusement et de manière proactive.",
      date: "2025",
    },
    {
      feedback:
        "Exploite son expertise marketing pour tirer diverses conclusions axées sur la performance dans les projets en cours. Identifie et remplit efficacement son rôle dans les tâches de manière proactive. Maintient une attitude positive dans la communication, se concentre sur les opinions des autres et les soutient pour qu'ils atteignent leurs propres résultats. Envisage les tâches dans une perspective large et joue un rôle clé dans la résolution de problèmes. S'efforce de juger objectivement pour la prise de décision et communique avec des preuves.",
      date: "2024",
    },
    {
      feedback:
        "Basé sur la diligence, exécute minutieusement les tâches assignées et dynamise l'atmosphère de l'équipe avec une attitude lumineuse et positive. Excelle dans l'affabilité, communique harmonieusement avec divers membres de l'équipe et joue un rôle central dans la collaboration. Votre énergie positive se propage naturellement pendant les réunions et l'exécution des projets, gardant tout le monde motivé vers nos objectifs. Vous démontrez la capacité de respecter les opinions des autres et d'intégrer harmonieusement différentes perspectives, favorisant l'unité entre les membres de l'équipe même dans des projets complexes.",
      date: "2024",
    },
    {
      feedback:
        "Un planificateur à imiter, où l'effort diligent rencontre une personnalité lumineuse, poursuivant à la fois l'efficacité et le plaisir dans le processus de planification.",
      date: "2024",
    },
    {
      feedback:
        "Votre engagement à accepter pleinement et à exécuter parfaitement les tâches assignées a été exemplaire. Il était positif de vous voir non seulement gérer la planification, mais aussi gérer les calendriers de sprint et continuer à assumer avec diligence les responsabilités de l'équipe précédente avec un sens de la responsabilité. De plus, votre approche professionnelle de la planification avec un contenu ciblé et persuasif était vraiment excellente.",
      date: "2024",
    },
  ],
};
