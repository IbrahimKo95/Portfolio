// Tout le contenu du portfolio, en français et en anglais.
// Les projets viennent des dépôts GitHub d'Ibrahim ; le parcours, de son LinkedIn.

export const LOCALES = ["fr", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);

type L = Record<Locale, string>;

export const SITE_URL = "https://ibrahimko.fr";
export const EMAIL = "Ibrahkonate95@gmail.com";
export const GITHUB = "https://github.com/IbrahimKo95";
export const LINKEDIN = "https://www.linkedin.com/in/ibrahimko95/";
/** Chemin du CV dans /public. Laisser null tant qu'aucun CV à jour n'est fourni : le bouton est alors masqué. */
export const CV_PATH: string | null = null;

export type Shot = { src: string; alt: L };
export type Project = {
  id: string;
  label: string;
  kind: L;
  date: string; // AAAA-MM-JJ, publication sur GitHub
  palette: [string, string, string]; // couleurs réelles de l'interface du projet
  desc: L;
  points: Record<Locale, string[]>;
  stack: string;
  shots: Shot[];
  phones?: boolean;
  private?: boolean;
  links: { label: L; href: string; main?: boolean }[];
  keywords: string;
};

export const PROJECTS: Project[] = [
  {
    id: "kairos",
    label: "Kairos",
    kind: { fr: "Application Windows", en: "Windows app" },
    date: "2026-12-05",
    palette: ["#FF8A4C", "#FF5A5F", "#9AA3FF"],
    desc: {
      fr: "Un enregistreur de clips de jeu qui tourne en fond pendant que tu joues, et transforme les dernières minutes en clip au moment où tu le demandes.",
      en: "A game clip recorder that runs in the background while you play, and turns the last few minutes into a clip the moment you ask.",
    },
    points: {
      fr: ["Replay instantané, gardé en mémoire", "Encodage par la carte graphique, sans perte d'images en jeu", "Clips automatiques quand il se passe quelque chose"],
      en: ["Instant replay, kept in memory", "Encoded by the graphics card, no frame drops in game", "Automatic clips when something happens"],
    },
    stack: "Rust, Tauri 2, React, TypeScript",
    shots: [
      { src: "/projets/kairos-clips.jpg", alt: { fr: "Bibliothèque de clips", en: "Clip library" } },
      { src: "/projets/kairos-player.jpg", alt: { fr: "Lecteur de clip", en: "Clip player" } },
      { src: "/projets/kairos-games.jpg", alt: { fr: "Jeux détectés", en: "Detected games" } },
    ],
    links: [
      { label: { fr: "Voir sur GitHub", en: "View on GitHub" }, href: `${GITHUB}/kairos`, main: true },
      { label: { fr: "Télécharger la v1.1.3", en: "Download v1.1.3" }, href: `${GITHUB}/kairos/releases/latest` },
    ],
    keywords: "rust tauri react typescript windows jeu game clips replay",
  },
  {
    id: "spot",
    label: "Spot",
    kind: { fr: "Application mobile et serveur", en: "Mobile app and server" },
    date: "2026-11-19",
    palette: ["#8B5CF6", "#B6F23C", "#5B3FB0"],
    desc: {
      fr: "Suivi de musculation, de poids et de nutrition. Un coach Claude lit ta progression et propose des ajustements, que tu valides dans l'app.",
      en: "Workout, weight and nutrition tracking. A Claude coach reads your progress and suggests adjustments, which you approve in the app.",
    },
    points: {
      fr: ["Local-first : le téléphone est la source de vérité", "Synchronisation avec un serveur auto-hébergé", "Serveur MCP : Claude propose, tu décides"],
      en: ["Local-first: the phone is the source of truth", "Syncs with a self-hosted server", "MCP server: Claude suggests, you decide"],
    },
    stack: "TypeScript, Expo, React Native, Node",
    phones: true,
    private: true,
    shots: [
      { src: "/projets/spot-01-accueil.jpg", alt: { fr: "Accueil de Spot", en: "Spot home screen" } },
      { src: "/projets/spot-02-seance.jpg", alt: { fr: "Séance en cours", en: "Workout in progress" } },
      { src: "/projets/spot-04-coach.jpg", alt: { fr: "Le coach", en: "The coach" } },
    ],
    links: [],
    keywords: "typescript expo react native mcp claude sport muscu workout mobile node self-hosted",
  },
  {
    id: "trame",
    label: "Trame",
    kind: { fr: "Application web", en: "Web app" },
    date: "2026-09-30",
    palette: ["#6EA8FF", "#2F5DB0", "#F0B34A"],
    desc: {
      fr: "Un éditeur de schémas de bases de données : tu dessines tes tables et leurs relations, Trame écrit le code.",
      en: "A database schema editor: you draw your tables and their relations, Trame writes the code.",
    },
    points: {
      fr: ["Export SQL, Prisma, Laravel, Doctrine, DBML, image ou PDF", "Génération du schéma par IA à partir d'une description", "Canevas React Flow, annuler et refaire"],
      en: ["Export to SQL, Prisma, Laravel, Doctrine, DBML, image or PDF", "AI-generated schema from a project description", "React Flow canvas with undo and redo"],
    },
    stack: "React, TypeScript, React Flow, Node",
    shots: [
      { src: "/projets/trame-1.jpg", alt: { fr: "Un schéma de boutique dans Trame", en: "A shop schema in Trame" } },
      { src: "/projets/trame-2.jpg", alt: { fr: "Export du schéma en SQL", en: "Exporting the schema to SQL" } },
    ],
    links: [
      { label: { fr: "Ouvrir l'app", en: "Open the app" }, href: "https://trame.ibrahimko.fr", main: true },
      { label: { fr: "Voir sur GitHub", en: "View on GitHub" }, href: `${GITHUB}/Trame` },
    ],
    keywords: "react typescript sql database base de données prisma laravel doctrine schéma schema ia ai",
  },
  {
    id: "motif",
    label: "Motif",
    kind: { fr: "Application web", en: "Web app" },
    date: "2026-09-29",
    palette: ["#C8F04A", "#4A7A08", "#9AA0AB"],
    desc: {
      fr: "Un outil pour définir la direction artistique d'un projet, élément par élément, puis l'exporter en DESIGN.md pour Claude Code.",
      en: "A tool to define a project's art direction, element by element, then export it as a DESIGN.md for Claude Code.",
    },
    points: {
      fr: ["16 kits de départ, 249 variantes de composants", "Palettes générées avec contraste AA vérifié", "100 % statique, aucun serveur"],
      en: ["16 starter kits, 249 component variants", "Generated palettes with AA contrast checked", "Fully static, no server"],
    },
    stack: "React, TypeScript, Vite",
    shots: [
      { src: "/projets/motif-1.jpg", alt: { fr: "Les kits de départ de Motif", en: "Motif starter kits" } },
      { src: "/projets/motif-2.jpg", alt: { fr: "L'éditeur de palette", en: "The palette editor" } },
    ],
    links: [
      { label: { fr: "Ouvrir l'app", en: "Open the app" }, href: "https://motif.ibrahimko.fr", main: true },
      { label: { fr: "Voir sur GitHub", en: "View on GitHub" }, href: `${GITHUB}/Motif` },
    ],
    keywords: "react typescript design direction artistique art direction couleurs colors typo claude",
  },
];

// ---------- parcours (LinkedIn) ----------
export type Step = {
  id: string;
  lane: 0 | 1; // 0 : formation, 1 : expérience
  from: string; // AAAA-MM
  to: string | null; // null : en cours
  label: string;
  role: L;
  place: L;
  points: Record<Locale, string[]>;
  tech: string;
};

export const PATH: Step[] = [
  {
    id: "bts", lane: 0, from: "2022-09", to: "2024-06", label: "BTS SIO SLAM",
    role: { fr: "BTS SIO option SLAM, obtenu", en: "BTS SIO, software development track (graduated)" },
    place: { fr: "Lycée Robert Schuman", en: "Lycée Robert Schuman" },
    points: {
      fr: ["Spécialisation back-end\u00a0: architecture et logique applicative", "Projet SafePlace\u00a0: une plateforme qui relie hôpitaux et étudiants autour d'offres d'emploi et d'événements", "Base MySQL, développement complet et mise en production sur un serveur Apache sous Linux"],
      en: ["Back-end specialization: application architecture and logic", "SafePlace project: a platform connecting hospitals and students through job offers and events", "MySQL database, full development and deployment on an Apache server running Linux"],
    },
    tech: "PHP, Laravel, Java, MySQL, Git",
  },
  {
    id: "esgi", lane: 0, from: "2024-09", to: null, label: "ESGI",
    role: { fr: "Ingénierie du web, 5ᵉ année", en: "Web engineering, fifth year" },
    place: { fr: "Paris", en: "Paris" },
    points: {
      fr: ["Bachelor Ingénierie du web, poursuivi jusqu'en 5ᵉ année", "En alternance chez Si4you depuis janvier 2025"],
      en: ["Bachelor's in web engineering, continued to fifth year", "Work-study at Si4you since January 2025"],
    },
    tech: "Docker, PHP, JavaScript, SQLite, SEO",
  },
  {
    id: "computacenter", lane: 1, from: "2021-01", to: "2021-02", label: "Computacenter",
    role: { fr: "Technicien support, stage", en: "Support technician, internship" },
    place: { fr: "Roissy-en-France", en: "Roissy-en-France" },
    points: {
      fr: ["Support technique aux utilisateurs", "Gestion de l'inventaire du matériel"],
      en: ["Technical support for users", "Hardware inventory management"],
    },
    tech: "Support technique, inventaire",
  },
  {
    id: "cgt", lane: 1, from: "2022-01", to: "2022-02", label: "CGT de Pantin",
    role: { fr: "Développeur front-end, stage", en: "Front-end developer, internship" },
    place: { fr: "Pantin", en: "Pantin" },
    points: {
      fr: ["Maquette du site sur Figma", "Développement de la partie front-end du site"],
      en: ["Designed the website in Figma", "Built the website's front end"],
    },
    tech: "Figma, HTML, CSS",
  },
  {
    id: "ocean", lane: 1, from: "2023-04", to: "2023-06", label: "Ocean Export",
    role: { fr: "Développeur full stack, stage", en: "Full stack developer, internship" },
    place: { fr: "À distance", en: "Remote" },
    points: {
      fr: ["Site de gestion de points de fidélité pour les clients de restaurants, en Laravel", "Site de gestion d'envois de colis par bateau, avec calcul des coûts et générateur de factures interactif", "Analyse des besoins avec l'équipe et propositions de solutions techniques"],
      en: ["Loyalty points management site for restaurant customers, built with Laravel", "Sea freight parcel management site, with cost calculation and an interactive invoice generator", "Analyzed needs with the team and proposed technical solutions"],
    },
    tech: "Laravel, PHP, MySQL, HTML, CSS, Git",
  },
  {
    id: "lasalle", lane: 1, from: "2024-01", to: "2024-09", label: "Saint Joseph La Salle",
    role: { fr: "Technicien informatique, alternance", en: "IT technician, work-study" },
    place: { fr: "Pantin", en: "Pantin" },
    points: {
      fr: ["Gestion d'un parc de 1\u00a0000 tablettes", "Installation et configuration de postes informatiques", "Support technique aux équipes"],
      en: ["Managed a fleet of 1,000 tablets", "Installed and configured workstations", "Technical support for staff"],
    },
    tech: "Support technique, gestion d'inventaire",
  },
  {
    id: "si4you", lane: 1, from: "2025-01", to: null, label: "Si4you",
    role: { fr: "Développeur full stack, alternance", en: "Full stack developer, work-study" },
    place: { fr: "Villepinte", en: "Villepinte" },
    points: {
      fr: ["Développement d'applications web pour plusieurs clients", "Back-end et interfaces sur cofy, le framework PHP maison", "Maintenance et évolution des applications existantes"],
      en: ["Building web applications for several clients", "Back end and interfaces on cofy, the in-house PHP framework", "Maintaining and evolving existing applications"],
    },
    tech: "PHP, cofy",
  },
];
export const PATH_START = 2021;
export const PATH_END = 2026;

// ---------- textes de l'interface ----------
export const UI = {
  fr: {
    title: "Ibrahim Konaté · Full-stack dev",
    description: "Portfolio d'Ibrahim Konaté, développeur full stack : Kairos, Spot, Trame, Motif.",
    role: "Développeur full stack, ouvert aux offres",
    copyEmail: "Copier l'e-mail",
    copied: (e: string) => `Adresse copiée : ${e}`,
    otherLang: { href: "/en", label: "EN", aria: "Switch to English" },
    tabsLabel: "Sections",
    tabs: ["Projets", "Parcours", "À propos"],
    searchLabel: "Rechercher un projet, une techno ou une étape du parcours",
    searchPlaceholder: "Rechercher : Rust, React, ESGI…",
    projectsLabel: "Projets",
    allProjects: "Tous les projets",
    noResult: (q: string) => `Aucun projet pour « ${q} ».`,
    published: (d: string) => `Publié le ${d}`,
    privateRepo: "Dépôt privé, démo sur demande",
    enlarge: "Agrandir",
    enlargeShot: "Agrandir la capture",
    shotsLabel: "Captures",
    viewerLabel: "Capture d'écran",
    prev: "Image précédente",
    next: "Image suivante",
    close: "Fermer",
    of: (a: number, b: number) => `${a} sur ${b}`,
    pathLabel: (a: number) => `Frise du parcours, de ${a} à aujourd'hui`,
    lanes: ["Formation", "Expérience"],
    today: "aujourd'hui",
    techLabel: "Technos",
    since: (d: string) => `Depuis ${d}`,
    keys: { browse: "parcourir", open: "ouvrir", search: "rechercher", enter: "Entrée", esc: "Échap" },
    about: {
      intro: "Développeur full stack en alternance chez Si4you, en 5ᵉ année à l'ESGI.",
      introMore: "En dehors du travail, je code mes propres outils et je les héberge moi-même.",
      interestsTitle: "En dehors du code",
      interests: ["Anime et manga", "Cinéma et séries", "Jeux vidéo", "Self-hosting"],
      nowTitle: "En ce moment",
      nowLine: (d: string) => `Publiée le ${d} sur GitHub`,
      stackTitle: "Stack",
      githubTitle: "Sur GitHub",
      contributions: "Contributions",
      contributionsValue: "485 depuis 2023",
      profile: "Profil",
    },
  },
  en: {
    title: "Ibrahim Konaté · Full-stack dev",
    description: "Portfolio of Ibrahim Konaté, full stack developer: Kairos, Spot, Trame, Motif.",
    role: "Full stack developer, open to opportunities",
    copyEmail: "Copy email",
    copied: (e: string) => `Email copied: ${e}`,
    otherLang: { href: "/fr", label: "FR", aria: "Passer en français" },
    tabsLabel: "Sections",
    tabs: ["Projects", "Background", "About"],
    searchLabel: "Search a project, a technology or a step of my background",
    searchPlaceholder: "Search: Rust, React, ESGI…",
    projectsLabel: "Projects",
    allProjects: "All projects",
    noResult: (q: string) => `No project matches “${q}”.`,
    published: (d: string) => `Published ${d}`,
    privateRepo: "Private repository, demo on request",
    enlarge: "Enlarge",
    enlargeShot: "Enlarge the screenshot",
    shotsLabel: "Screenshots",
    viewerLabel: "Screenshot",
    prev: "Previous image",
    next: "Next image",
    close: "Close",
    of: (a: number, b: number) => `${a} of ${b}`,
    pathLabel: (a: number) => `Background timeline, from ${a} to today`,
    lanes: ["Education", "Experience"],
    today: "today",
    techLabel: "Tech",
    since: (d: string) => `Since ${d}`,
    keys: { browse: "browse", open: "open", search: "search", enter: "Enter", esc: "Esc" },
    about: {
      intro: "Full stack developer on a work-study contract at Si4you, in my fifth year at ESGI.",
      introMore: "Outside of work, I build my own tools and host them myself.",
      interestsTitle: "Outside of code",
      interests: ["Anime & manga", "Film & TV series", "Video games", "Self-hosting"],
      nowTitle: "Right now",
      nowLine: (d: string) => `Released ${d} on GitHub`,
      stackTitle: "Stack",
      githubTitle: "On GitHub",
      contributions: "Contributions",
      contributionsValue: "485 since 2023",
      profile: "Profile",
    },
  },
} as const;

export const STACK: { name: string; color: string }[] = [
  { name: "Next.js", color: "#F2F2F0" },
  { name: "React", color: "#F2F2F0" },
  { name: "TypeScript", color: "#F2F2F0" },
  { name: "Vue, Nuxt", color: "#F2F2F0" },
  { name: "Laravel", color: "#9AA0AB" },
  { name: "Symfony", color: "#9AA0AB" },
  { name: "PHP", color: "#9AA0AB" },
  { name: "Node.js", color: "#9AA0AB" },
  { name: "Rust, Tauri", color: "#FF8A4C" },
  { name: "Expo", color: "#8B5CF6" },
];

export function formatDate(iso: string, locale: Locale, withDay = true) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", withDay ? { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" } : { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(y, (m || 1) - 1, d || 1)));
}
