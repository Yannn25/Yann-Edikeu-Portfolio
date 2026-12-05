export type Category = "web" | "data" | "game" | "tool";

export type Localized = { fr: string; en: string };

export type Project = {
  slug: string;
  name: string;
  category: Category;
  year: string;
  featured: boolean;
  order: number;
  description: Localized;
  technologies: string[];
  liveUrl?: string;
  repository?: string;
  repositoryVisibility?: "public" | "private";
  license?: string;
  confidential?: boolean;
  inProduction?: boolean;
  preview?: string;
  context?: Localized;
  metric?: Localized;
};

const TECHNOLOGY_ALIASES: Record<string, string> = {
  "Next.js 15": "Next.js",
  "Next.js 16": "Next.js",
  "Next.js": "Next.js",
  "React 19": "React",
  "React": "React",
  "Tailwind CSS 4": "Tailwind CSS",
  "Tailwind CSS": "Tailwind CSS",
  "Jupyter Notebook": "Jupyter",
  "Strapi 5 (CMS headless)": "Strapi",
  "Supabase (stockage des fichiers)": "Supabase",
  "Markdown (gray-matter, remark)": "Markdown",
  "FranceConnect (OAuth 2.0 / OpenID Connect)": "FranceConnect",
  "Tableau API": "Tableau",
};

export function canonicalTechnology(technology: string) {
  return TECHNOLOGY_ALIASES[technology] ?? technology;
}

export const projects: Project[] = [
  {
    "slug": "espace-candidat",
    "name": "Espace Candidat / Compte Candidat",
    "category": "web",
    "year": "2023 — 2026",
    "featured": true,
    "order": 1,
    "description": {
      "fr": "Contribution à la refonte du portail national de recrutement de la Gendarmerie nationale, participant à l'intégration de plus de 10 000 candidats par an.",
      "en": "Contribution to the redesign of the French Gendarmerie's national recruitment portal, supporting the onboarding of 10,000+ applicants per year."
    },
    "technologies": [
      "PHP",
      "Symfony",
      "Vue.js",
      "API Platform",
      "PostgreSQL",
      "Docker",
      "GitLab CI/CD",
      "FranceConnect (OAuth 2.0 / OpenID Connect)"
    ],
    "liveUrl": "https://espacecandidat.gendarmerie.interieur.gouv.fr/",
    "preview": "/images/previews/espace-candidat.jpg",
    "confidential": true,
    "inProduction": true,
    "context": {
      "fr": "Ministère de l’Intérieur — Gendarmerie nationale",
      "en": "French Ministry of the Interior — Gendarmerie nationale"
    },
    "metric": {
      "fr": "Un portail qui participe à l’intégration de plus de 10 000 candidats par an.",
      "en": "A portal contributing to the onboarding of 10,000+ applicants per year."
    }
  },
  {
    "slug": "etrangers-et-voyageurs",
    "name": "Étrangers et Voyageurs",
    "category": "web",
    "year": "2026",
    "featured": true,
    "order": 2,
    "description": {
      "fr": "Conception et développement du site vitrine de l'association, qui présente les différentes actions sociales menées par celle-ci. Un site clair et responsive, pensé pour faire connaître son engagement, valoriser ses actions et faciliter la prise de contact.",
      "en": "Design and development of the association's showcase website, which presents the various social actions it carries out. A clear, responsive site built to share its commitment, highlight its work and make it easy to get in touch."
    },
    "technologies": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Resend",
      "Vercel Analytics",
      "Font Awesome",
      "Lucide React",
      "Markdown (gray-matter, remark)"
    ],
    "liveUrl": "https://etrangersetvoyageurs.org/",
    "repository": "https://github.com/Yannn25/EtrangersEtVoyageurs",
    "repositoryVisibility": "private",
    "inProduction": true
  },
  {
    "slug": "centre-medical-de-yehoshoua",
    "name": "Centre Médical de Yéhosoua",
    "category": "web",
    "year": "2026",
    "featured": true,
    "order": 3,
    "description": {
      "fr": "Site web en production pour le Centre Médical de Yéhosoua : présenter le centre et orienter simplement ses visiteurs.",
      "en": "Production website for the Centre Médical de Yéhosoua: presenting the center and guiding its visitors simply."
    },
    "technologies": [
      "Next.js",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Resend",
      "Vercel Analytics",
      "Font Awesome",
      "Lucide React",
      "Markdown (gray-matter, remark)"
    ],
    "liveUrl": "https://www.centremedicaldeyehoshoua.org",
    "repository": "https://github.com/Yannn25/CentreMedicalDeYehoshoua",
    "repositoryVisibility": "private",
    "inProduction": true
  },
  {
    "slug": "cedmecatech",
    "name": "CedMecaTech",
    "category": "web",
    "year": "2026",
    "featured": true,
    "order": 4,
    "description": {
      "fr": "Site vitrine en production pour un professionnel de la mécanique automobile.",
      "en": "Production showcase website for an automotive repair professional."
    },
    "technologies": [
      "React 19",
      "TypeScript",
      "Vite",
      "React Router",
      "Tailwind CSS 4",
      "Axios",
      "Strapi 5 (CMS headless)",
      "PostgreSQL",
      "Supabase (stockage des fichiers)",
      "Resend"
    ],
    "liveUrl": "https://cedmecatech.com",
    "preview": "/images/previews/cedmecatech.jpg",
    "repository": "https://github.com/Yannn25/CedricGarageWebSite",
    "repositoryVisibility": "private",
    "inProduction": true
  },
  {
    "slug": "nextjs-calendly-landing-template",
    "name": "Next.js Calendly Landing Template",
    "category": "web",
    "year": "2026",
    "featured": true,
    "order": 5,
    "description": {
      "fr": "Template de landing page gratuit et personnalisable, configurable depuis un seul fichier.",
      "en": "Free, customizable landing page template, configurable from a single file."
    },
    "technologies": [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "Calendly"
    ],
    "repository": "https://github.com/Yannn25/Nextjs-Calendly-Landing-Template",
    "repositoryVisibility": "public",
    "license": "MIT",
    "preview": "/images/previews/calendly-template.svg"
  },
  {
    "slug": "15x15",
    "name": "15x15",
    "category": "tool",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [],
    "repository": "https://github.com/Yannn25/15x15"
  },
  {
    "slug": "auto-formation",
    "name": "Auto-Formation",
    "category": "data",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "Jupyter Notebook",
      "Python"
    ],
    "repository": "https://github.com/Yannn25/Auto-Formation"
  },
  {
    "slug": "bot-recommandation-film",
    "name": "Bot Recommandation Film",
    "category": "data",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "Jupyter Notebook",
      "Python"
    ],
    "repository": "https://github.com/Yannn25/Bot_Recommandation_Film"
  },
  {
    "slug": "coach-dashboard-api",
    "name": "Coach Dashboard API",
    "category": "data",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [],
    "repository": "https://github.com/Yannn25/Coach_DashBoard_API"
  },
  {
    "slug": "crypto-project",
    "name": "Crypto Project",
    "category": "data",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "Python"
    ],
    "repository": "https://github.com/Yannn25/Crypto_Project"
  },
  {
    "slug": "dactylogame",
    "name": "DactyloGame",
    "category": "game",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "Java"
    ],
    "repository": "https://github.com/Yannn25/DactyloGame"
  },
  {
    "slug": "e-commerce-website-ejs",
    "name": "E-Commerce Website (EJS)",
    "category": "web",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "EJS"
    ],
    "repository": "https://github.com/Yannn25/E-Commerce_Website"
  },
  {
    "slug": "e-commercewebsite",
    "name": "E-commerceWebsite",
    "category": "web",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [],
    "repository": "https://github.com/Yannn25/E-commerceWebsite"
  },
  {
    "slug": "efl-dataset",
    "name": "EFL DataSet",
    "category": "data",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "Jupyter Notebook",
      "Python"
    ],
    "repository": "https://github.com/Yannn25/EFL_DataSet"
  },
  {
    "slug": "evasiteweb",
    "name": "EvaSiteWeb",
    "category": "web",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "CSS"
    ],
    "repository": "https://github.com/Yannn25/EvaSiteWeb",
    "repositoryVisibility": "private"
  },
  {
    "slug": "footinator",
    "name": "Footinator",
    "category": "data",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "Python"
    ],
    "repository": "https://github.com/Yannn25/Footinator"
  },
  {
    "slug": "gestionnaire-hotel",
    "name": "Gestionnaire Hotel",
    "category": "tool",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "Java"
    ],
    "repository": "https://github.com/Yannn25/Gestionnaire_Hotel"
  },
  {
    "slug": "jeudelavie",
    "name": "JeuDeLaVie",
    "category": "game",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [],
    "repository": "https://github.com/Yannn25/JeuDeLaVie"
  },
  {
    "slug": "lazorgame",
    "name": "LazorGame",
    "category": "game",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "Java"
    ],
    "repository": "https://github.com/Yannn25/LazorGame"
  },
  {
    "slug": "mp1lo5",
    "name": "MP1LO5",
    "category": "tool",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "OCaml"
    ],
    "repository": "https://github.com/Yannn25/MP1LO5"
  },
  {
    "slug": "mp2lo5",
    "name": "MP2LO5",
    "category": "tool",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "OCaml"
    ],
    "repository": "https://github.com/Yannn25/MP2LO5"
  },
  {
    "slug": "megaphone",
    "name": "MegaPhone",
    "category": "tool",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "C"
    ],
    "repository": "https://github.com/Yannn25/MegaPhone"
  },
  {
    "slug": "nfl-performance-prediction",
    "name": "NFL Performance Prediction",
    "category": "data",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "Prédiction de performance de joueurs NFL : constitution d'un jeu de données par scraping, nettoyage, feature engineering, modèles de classification et de régression (78 % d'accuracy sur le jeu de test) et visualisation des résultats.",
      "en": "NFL player performance prediction: dataset built through scraping, data cleaning, feature engineering, classification and regression models (78% test accuracy) and results visualization."
    },
    "technologies": [
      "Python",
      "Jupyter Notebook",
      "pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn"
    ],
    "repository": "https://github.com/Yannn25/NFL-2023-TD-QB-PREDICTIVE",
    "repositoryVisibility": "public"
  },
  {
    "slug": "noisebook",
    "name": "NoiseBook",
    "category": "data",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [],
    "repository": "https://github.com/Yannn25/NoiseBook"
  },
  {
    "slug": "projetc-2023",
    "name": "ProjetC 2023",
    "category": "tool",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "C"
    ],
    "repository": "https://github.com/Yannn25/ProjetC_2023"
  },
  {
    "slug": "projetc-math-biblioth-que",
    "name": "ProjetC Math Bibliothèque",
    "category": "tool",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "C"
    ],
    "repository": "https://github.com/Yannn25/ProjetC_Math_Bibliotheque"
  },
  {
    "slug": "projetpoo3",
    "name": "ProjetPOO3",
    "category": "tool",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "Java"
    ],
    "repository": "https://github.com/Yannn25/ProjetPOO3",
    "repositoryVisibility": "private"
  },
  {
    "slug": "qcm-online",
    "name": "QCM Online",
    "category": "web",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [],
    "repository": "https://github.com/Yannn25/QCM_Online",
    "repositoryVisibility": "private"
  },
  {
    "slug": "slash",
    "name": "Slash",
    "category": "tool",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "C"
    ],
    "repository": "https://github.com/Yannn25/Slash"
  },
  {
    "slug": "slides-mission-technique",
    "name": "Slides Mission Technique",
    "category": "tool",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "CSS"
    ],
    "repository": "https://github.com/Yannn25/SlidesMissionTechnique"
  },
  {
    "slug": "soutenance-m-moire",
    "name": "Soutenance Mémoire",
    "category": "tool",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "HTML"
    ],
    "repository": "https://github.com/Yannn25/Soutenance_M-moire"
  },
  {
    "slug": "synced-lyrics-generator-tool",
    "name": "Synced Lyrics Generator Tool",
    "category": "tool",
    "year": "2023",
    "featured": true,
    "order": 6,
    "description": {
      "fr": "Outil web permettant d'importer un fichier audio, de saisir des paroles et de générer des paroles synchronisées, exportables en JSON ou .lrc.",
      "en": "Web tool to upload an audio file, enter lyrics and generate time-synced lyrics, exportable as JSON or .lrc."
    },
    "technologies": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "shadcn/ui",
      "Radix UI",
      "Framer Motion",
      "Vitest",
      "Testing Library"
    ],
    "repository": "https://github.com/Yannn25/Synced_Lyrics_Generator_Tool",
    "repositoryVisibility": "public",
    "preview": "/images/previews/synced-lyrics.svg"
  },
  {
    "slug": "tableau-api-template",
    "name": "Tableau API Template",
    "category": "data",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "Tableau API"
    ],
    "repository": "https://github.com/Yannn25/Tableau_API_Template"
  },
  {
    "slug": "visulog",
    "name": "Visulog",
    "category": "tool",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [],
    "repository": "https://github.com/Yannn25/Visulog"
  },
  {
    "slug": "webprogrammingproject",
    "name": "WebProgrammingProject",
    "category": "web",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "Vue.js"
    ],
    "repository": "https://github.com/Yannn25/WebProgrammingProject",
    "repositoryVisibility": "private"
  },
  {
    "slug": "xpatsolver",
    "name": "XpatSolver",
    "category": "game",
    "year": "2023",
    "featured": false,
    "order": 99,
    "description": {
      "fr": "",
      "en": ""
    },
    "technologies": [
      "OCaml"
    ],
    "repository": "https://github.com/Yannn25/XpatSolver"
  }
];

export const featuredProjects = projects.filter((project) => project.featured);

export const archiveProjects = projects.filter((project) => !project.featured);

export const technologyOptions = (() => {
  const counts = new Map<string, number>();
  for (const project of projects) {
    for (const technology of project.technologies) {
      const key = canonicalTechnology(technology);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name]) => name);
})();

export const projectTechnologies = (project: Project) =>
  [...new Set(project.technologies.map(canonicalTechnology))];

export const hasTechnology = (project: Project, technology: string) =>
  technology === "all" ||
  project.technologies.some((item) => canonicalTechnology(item) === technology);

export function getProject(slug: string) {
  return featuredProjects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = featuredProjects.findIndex((project) => project.slug === slug);
  if (index === -1) return undefined;
  return featuredProjects[(index + 1) % featuredProjects.length];
}

export const projectIndex = (slug: string) =>
  featuredProjects.findIndex((project) => project.slug === slug);

export const siteLinks = {
  github: "https://github.com/Yannn25",
  linkedin: "https://www.linkedin.com/in/yann-edikeu-a548b9270/",
  email: "yann.edikeu@outlook.com",
} as const;
