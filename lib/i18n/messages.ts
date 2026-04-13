export type Locale = "en" | "fr";

export const STORAGE_KEY = "portfolio-locale";

export type Messages = typeof messagesEn;

const messagesEn = {
  intro: {
    welcome: "Welcome to my portfolio",
    cta: "Get Started",
  },
  hero: {
    scrollHint: "Scroll to discover",
    roleLine: "AI Sales",
    roleGradient: "Account Manager",
  },
  who: {
    titleWho: "Who",
    titleAm: "I am",
    p1a: "3 years closing deals, managing",
    p1bold: "strategic B2C and B2B accounts",
    p1b: "and building pipelines in competitive markets.",
    p2a:
      "I automate everything that can be, including prospecting, lead enrichment and reporting, to spend more time where it truly matters: persuading and closing with the right methodologies ",
    fw1: "MEDDICC",
    p2and: "and",
    fw2: "BAND",
    p2end: ".",
    p3a: "Trained in AI applied to business, I build faster, smarter, more scalable sales processes. With the right tools,",
    p3tools: "n8n, Sales Navigator, Python, HubSpot, Salesforce.",
    closingA: "I am part of the",
    closingGradient: "new generation of sales.",
  },
  work: {
    kicker: "— Selected Work",
    title: "Dashboard",
    scrollHint: "Keep scrolling",
  },
  contact: {
    kicker: "— Get in touch",
    title: "Let's work",
    titleGradient: "together.",
    subtitle:
      "Interested in my profile? Feel free to reach out — I'm always open to new opportunities.",
    name: "Name",
    email: "Email",
    subject: "Subject",
    message: "Your message...",
    submit: "Send message",
    subjectMail: "New contact from Portfolio",
  },
  carousel: {
    stats: { label: "Sales Stats", description: "KPIs, performance metrics and pipeline data." },
    experience: { label: "Experience", description: "3 years building pipelines and closing deals." },
    studies: { label: "Education", description: "Academic background and certifications." },
    hobbies: { label: "Hobbies", description: "What drives me outside of work." },
    tools: { label: "Tools", description: "My AI & sales tech stack." },
    clickExplore: "Click to explore →",
  },
  hobby: {
    piano: "Piano",
    motorsports: "Motorsports",
    soccer: "Soccer",
    chess: "Chess",
    boxing: "Boxing",
    running: "Running",
    chessElo: "1200 Elo",
    runningSub: "Half · Marathon",
    runningTimesTitle: "Personal bests",
    runningFeedTitle: "Activities",
    runningFeedKicker: "Personal records",
    runningRunType: "Run",
    runningStatDistance: "Distance",
    runningStatTime: "Moving time",
    runningStatPace: "Avg pace",
    runningPrBadge: "PR",
    runningTimes: [
      { label: "21 km — Rome Half Marathon", time: "1:33:28", distanceKm: 21 },
      { label: "10 km", time: "39:32", distanceKm: 10 },
      { label: "5 km", time: "19:15", distanceKm: 5 },
    ],
  },
  dashboard: {
    back: "Back",
    labels: {
      stats: { title: "Sales Stats", subtitle: "Performance metrics and pipeline data" },
      experience: { title: "Experience", subtitle: "Professional background" },
      studies: { title: "Education", subtitle: "Academic qualifications" },
      hobbies: { title: "Hobbies", subtitle: "What drives me outside of work" },
      tools: { title: "Tools", subtitle: "My AI & sales tech stack" },
    },
    qualificationTitle: "Qualification Approach",
    qualification: [
      "Advanced lead qualification using BANT and MEDDICC frameworks, enabling accurate identification of high-potential opportunities and improved conversion rates.",
      "Ability to map decision-making processes, stakeholders and economic buyers, ensuring efficient deal progression.",
      "Strong expertise in uncovering customer pain points and aligning solutions to business impact.",
      "Data-driven approach to pipeline prioritization and sales cycle optimization.",
      "Active pipeline enrichment through cold calling, consistently feeding the funnel with qualified conversations and new opportunities.",
    ],
    studies: {
      coursework: "Coursework:",
      tools: "Tools:",
    },
    tools: {
      pipelineTitle: "Automated Vibe Prospecting Pipeline",
      pipelineDesc:
        "End-to-end lead generation — from ICP extraction & scoring to CRM sync, LinkedIn outreach and HubSpot nurturing.",
    },
  },
  experience: {
    jobs: [
      {
        period: "January 2025 — Now",
        role: "Account Manager",
        company: "EGERIE Software — Paris",
        bullets: [
          "Managed enterprise-level accounts (CAC 40, SBF 120) using a consultative, solution-oriented approach to drive adoption of cybersecurity solutions.",
          "Owned and developed a €375K sales pipeline, contributing to €170K in influenced revenue.",
          "Exceeded revenue targets through €50K in upsell deals, negotiating customized agreements with multiple stakeholders.",
          "Built strong relationships with C-level executives, leading to 25+ qualified meetings per month.",
          "Designed automated sales workflows (n8n, Python, Sales Navigator) to streamline lead generation and improve pipeline efficiency.",
        ],
      },
      {
        period: "September 2023 — November 2024",
        role: "Account Manager",
        company: "Cryptominers France — Paris",
        bullets: [
          "Developed a B2B and B2C client portfolio through prospecting, lead qualification and full-cycle sales management.",
          "Closed deals generating over €200K in revenue, including commercial negotiations and tailored investment solutions.",
          "Implemented an automated CRM system to structure the sales pipeline and optimize project management.",
          "Conducted market analysis and competitive intelligence to refine sales strategy and identify growth opportunities.",
        ],
      },
      {
        period: "August 2022 — September 2023",
        role: "Wealth Manager",
        company: "Kyze Consulting — Paris",
        bullets: [
          "Managed a portfolio of 19 clients, designing custom investment strategies aligned with financial goals and risk tolerance.",
          "Coordinated relationships with financial partners (banks, insurers, asset managers) to optimize investment solutions.",
          "Structured wealth strategies (Pinel, Malraux, SCPI, LMNP, Life Insurance, PER), resulting in 5 real estate transactions totaling €600K.",
        ],
      },
    ],
  },
  studiesData: [
    {
      period: "2024 — 2026",
      degree: "MSc Artificial Intelligence Applied to Business",
      school: "Eugenia School — Paris",
      coursework: "Business Analytics, Data Visualization, CRM, No-Code, Marketing Analytics",
      tools: "Python, Salesforce, SQL, HubSpot, Dataiku, LLMs, Google Analytics, Airtable, Notion, n8n",
    },
    {
      period: "2021 — 2024",
      degree: "Bachelor in Business — Wealth Management",
      school: "PPA Business School — Paris",
      coursework: "Marketing, Financial & Real Estate Markets, Economics, Accounting, Management",
      tools: "Excel, Power BI, PowerPoint",
    },
  ],
  chess: {
    loading: "Loading board…",
    puzzle1: {
      title: "Mate in 1 — exercise 1",
      objective: "White to play and deliver checkmate in one move.",
      sideLabel: "To move:",
      sideWhite: "White",
      sideBlack: "Black",
    },
    solved: "Checkmate! Puzzle solved.",
    reset: "Reset position",
    hint: "Click a white piece to see moves, then the destination square — or drag and drop.",
    badgeBrilliant: "Correct checkmate",
    badgeBlunder: "Incorrect move",
  },
  piano: {
    title: "Piano repertoire",
    subtitle: "~30 s preview (Apple Music / iTunes) — plays in the browser.",
    previewUnavailable: "Preview unavailable for this track.",
    playPreview: "Play preview of",
    pause: "Pause",
  },
  hobbiesMarquee: {
    aria: "Hobbies and passions",
  },
};

const messagesFr = {
  intro: {
    welcome: "Bienvenue sur mon portfolio",
    cta: "Commencer",
  },
  hero: {
    scrollHint: "Faites défiler pour découvrir",
    roleLine: "AI Sales",
    roleGradient: "Account Manager",
  },
  who: {
    titleWho: "Qui",
    titleAm: "je suis",
    p1a: "3 ans à conclure des deals, gérer des",
    p1bold: "comptes B2C et B2B stratégiques",
    p1b: "et construire des pipelines sur des marchés compétitifs.",
    p2a:
      "J’automatise tout ce qui peut l’être : prospection, enrichissement des leads, reporting, pour passer plus de temps là où ça compte : convaincre et closer avec les bonnes méthodes ",
    fw1: "MEDDICC",
    p2and: "et",
    fw2: "BANT",
    p2end: ".",
    p3a: "Formé à l’IA appliquée au business, je construis des processus commerciaux plus rapides, plus intelligents et plus scalables. Avec les bons outils :",
    p3tools: "n8n, Sales Navigator, Python, HubSpot, Salesforce.",
    closingA: "Je fais partie de la",
    closingGradient: "nouvelle génération des commerciaux.",
  },
  work: {
    kicker: "— Projets",
    title: "Dashboard",
    scrollHint: "Continuez à défiler",
  },
  contact: {
    kicker: "— Contact",
    title: "Travaillons",
    titleGradient: "ensemble.",
    subtitle:
      "Mon profil vous intéresse ? Écrivez-moi, je suis toujours ouvert aux nouvelles opportunités.",
    name: "Nom",
    email: "E-mail",
    subject: "Objet",
    message: "Votre message...",
    submit: "Envoyer",
    subjectMail: "Nouveau contact depuis le portfolio",
  },
  carousel: {
    stats: { label: "Stats commerciales", description: "KPIs, performance et pipeline." },
    experience: { label: "Expérience", description: "3 ans à construire des pipelines et closer." },
    studies: { label: "Formation", description: "Parcours académique et certifications." },
    hobbies: { label: "Loisirs", description: "Ce qui me motive en dehors du travail." },
    tools: { label: "Outils", description: "Stack IA & sales tech." },
    clickExplore: "Cliquer pour explorer →",
  },
  hobby: {
    piano: "Piano",
    motorsports: "Sports auto",
    soccer: "Football",
    chess: "Échecs",
    boxing: "Boxe",
    running: "Course à pied",
    chessElo: "1200 Elo",
    runningSub: "Semi · Marathon",
    runningTimesTitle: "Mes temps",
    runningFeedTitle: "Activités",
    runningFeedKicker: "Records personnels",
    runningRunType: "Course",
    runningStatDistance: "Distance",
    runningStatTime: "Temps en mouvement",
    runningStatPace: "Allure moy.",
    runningPrBadge: "RP",
    runningTimes: [
      { label: "21 km — Semi-marathon de Rome", time: "1:33:28", distanceKm: 21 },
      { label: "10 km", time: "39:32", distanceKm: 10 },
      { label: "5 km", time: "19:15", distanceKm: 5 },
    ],
  },
  dashboard: {
    back: "Retour",
    labels: {
      stats: { title: "Stats commerciales", subtitle: "Indicateurs et pipeline" },
      experience: { title: "Expérience", subtitle: "Parcours professionnel" },
      studies: { title: "Formation", subtitle: "Diplômes et cursus" },
      hobbies: { title: "Loisirs", subtitle: "Ce qui me motive en dehors du travail" },
      tools: { title: "Outils", subtitle: "Stack IA & sales tech" },
    },
    qualificationTitle: "Approche de qualification",
    qualification: [
      "Qualification avancée des leads avec les cadres BANT et MEDDICC, pour mieux identifier les opportunités à fort potentiel et améliorer les taux de conversion.",
      "Capacité à cartographier les processus de décision, les parties prenantes et les acheteurs économiques, pour faire avancer les deals efficacement.",
      "Forte expertise pour identifier les pain points clients et aligner les solutions sur l’impact business.",
      "Approche data pour prioriser le pipeline et optimiser les cycles de vente.",
      "Enrichissement actif du pipe par la prospection téléphonique (cold calling), pour alimenter le funnel avec des conversations qualifiées et de nouvelles opportunités.",
    ],
    studies: {
      coursework: "Cours :",
      tools: "Outils :",
    },
    tools: {
      pipelineTitle: "Pipeline Automated Vibe Prospecting",
      pipelineDesc:
        "Génération de leads de bout en bout — de l’extraction et scoring ICP à la synchro CRM, l’outreach LinkedIn et le nurturing HubSpot.",
    },
  },
  experience: {
    jobs: [
      {
        period: "Janvier 2025 — Aujourd’hui",
        role: "Account Manager",
        company: "EGERIE Software — Paris",
        bullets: [
          "Gestion de comptes enterprise (CAC 40, SBF 120) avec une approche consultative pour accélérer l’adoption de solutions cybersécurité.",
          "Construction et développement d’un pipeline de 375 K€, avec 170 K€ de revenus influencés.",
          "Dépassement des objectifs via 50 K€ d’upsells et négociation d’accords sur-mesure avec plusieurs parties prenantes.",
          "Relations solides avec les directions générales, avec 25+ rendez-vous qualifiés par mois.",
          "Automatisation des workflows de vente (n8n, Python, Sales Navigator) pour fluidifier la prospection et le pipeline.",
        ],
      },
      {
        period: "Septembre 2023 — Novembre 2024",
        role: "Account Manager",
        company: "Cryptominers France — Paris",
        bullets: [
          "Développement d’un portefeuille B2B et B2C par prospection, qualification et gestion du cycle de vente.",
          "Closing de deals > 200 K€ de revenus, négociations commerciales et solutions d’investissement adaptées.",
          "Mise en place d’un CRM automatisé pour structurer le pipeline et le pilotage.",
          "Analyse de marché et veille concurrentielle pour affiner la stratégie commerciale.",
        ],
      },
      {
        period: "Août 2022 — Septembre 2023",
        role: "Wealth Manager",
        company: "Kyze Consulting — Paris",
        bullets: [
          "Gestion d’un portefeuille de 19 clients et stratégies d’investissement alignées sur les objectifs et le profil de risque.",
          "Coordination avec banques, assureurs et asset managers pour optimiser les solutions.",
          "Stratégies patrimoniales (Pinel, Malraux, SCPI, LMNP, assurance-vie, PER), avec 5 transactions immobilières pour 600 K€.",
        ],
      },
    ],
  },
  studiesData: [
    {
      period: "2024 — 2026",
      degree: "MSc Intelligence artificielle appliquée au business",
      school: "Eugenia School — Paris",
      coursework: "Business Analytics, Dataviz, CRM, No-Code, Marketing Analytics",
      tools: "Python, Salesforce, SQL, HubSpot, Dataiku, LLMs, Google Analytics, Airtable, Notion, n8n",
    },
    {
      period: "2021 — 2024",
      degree: "Bachelor Commerce — Gestion de patrimoine",
      school: "PPA Business School — Paris",
      coursework: "Marketing, Marchés financiers & immobiliers, Éco, Compta, Management",
      tools: "Excel, Power BI, PowerPoint",
    },
  ],
  chess: {
    loading: "Chargement du plateau…",
    puzzle1: {
      title: "Mat en 1 — exercice 1",
      objective: "Les blancs jouent et matent en un coup.",
      sideLabel: "Trait aux",
      sideWhite: "Blancs",
      sideBlack: "Noirs",
    },
    solved: "Mat ! Problème résolu.",
    reset: "Réinitialiser la position",
    hint: "Cliquez une pièce blanche pour voir les coups, puis la case d’arrivée — ou glissez-déposez.",
    badgeBrilliant: "Mat correct",
    badgeBlunder: "Coup incorrect",
  },
  piano: {
    title: "Répertoire piano",
    subtitle: "Extrait d’environ 30 s (Apple Music / iTunes) — lecture dans le navigateur.",
    previewUnavailable: "Extrait indisponible pour ce titre.",
    playPreview: "Lire un extrait de",
    pause: "Pause",
  },
  hobbiesMarquee: {
    aria: "Loisirs et passions",
  },
} satisfies typeof messagesEn;

export const messages = {
  en: messagesEn,
  fr: messagesFr,
};
