export type Category = "web" | "data" | "game" | "tool";

export type FeaturedProject = {
  slug: string;
  category: Category;
  year: string;
  href: string;
  hrefType: "site" | "github";
  preview: string;
  inProduction?: boolean;
  confidential?: boolean;
};

export type ArchiveProject = {
  key: string;
  name: string;
  category: Category;
  year: string;
  href: string;
};

export const siteLinks = {
  "github": "https://github.com/Yannn25",
  "linkedin": "https://www.linkedin.com/in/yann-edikeu-a548b9270/",
  "email": "yann.edikeu@outlook.com"
} as const;

export const featuredProjects: FeaturedProject[] = [
  {
    "slug": "espace-candidat",
    "category": "web",
    "year": "2023 — 2026",
    "href": "https://espacecandidat.gendarmerie.interieur.gouv.fr/",
    "hrefType": "site",
    "preview": "/images/previews/espace-candidat.jpg",
    "inProduction": true,
    "confidential": true
  },
  {
    "slug": "centre-medical",
    "category": "web",
    "year": "2026",
    "href": "https://www.centremedicaldeyehoshoua.org",
    "hrefType": "site",
    "preview": "/images/previews/centre-medical.jpg",
    "inProduction": true
  },
  {
    "slug": "cedmecatech",
    "category": "web",
    "year": "2026",
    "href": "https://cedmecatech.com",
    "hrefType": "site",
    "preview": "/images/previews/cedmecatech.jpg",
    "inProduction": true
  },
  {
    "slug": "synced-lyrics",
    "category": "tool",
    "year": "2026",
    "href": "https://github.com/Yannn25/Synced_Lyrics_Generator_Tool",
    "hrefType": "github",
    "preview": "/images/previews/synced-lyrics.svg"
  },
  {
    "slug": "calendly-template",
    "category": "web",
    "year": "2026",
    "href": "https://github.com/Yannn25/Nextjs-Calendly-Landing-Template",
    "hrefType": "github",
    "preview": "/images/previews/calendly-template.svg"
  }
];

export const archiveProjects: ArchiveProject[] = [
  {
    "key": "15x15",
    "name": "15x15",
    "category": "tool",
    "year": "2024",
    "href": "https://github.com/Yannn25/15x15"
  },
  {
    "key": "e-commerce-website",
    "name": "E-Commerce Website",
    "category": "web",
    "year": "2023",
    "href": "https://github.com/Yannn25/E-Commerce_Website"
  },
  {
    "key": "gestionnaire-hotel",
    "name": "Gestionnaire Hôtel",
    "category": "tool",
    "year": "2023",
    "href": "https://github.com/Yannn25/Gestionnaire_Hotel"
  },
  {
    "key": "footinator",
    "name": "Footinator",
    "category": "data",
    "year": "2023",
    "href": "https://github.com/Yannn25/Footinator"
  },
  {
    "key": "bot-recommandation-film",
    "name": "Bot Recommandation Film",
    "category": "data",
    "year": "2023",
    "href": "https://github.com/Yannn25/Bot_Recommandation_Film"
  },
  {
    "key": "crypto-project",
    "name": "Crypto Project",
    "category": "data",
    "year": "2023",
    "href": "https://github.com/Yannn25/Crypto_Project"
  },
  {
    "key": "tableau-api-template",
    "name": "Tableau API Template",
    "category": "data",
    "year": "2023",
    "href": "https://github.com/Yannn25/Tableau_API_Template"
  },
  {
    "key": "slides-mission-technique",
    "name": "Slides Mission Technique",
    "category": "tool",
    "year": "2025",
    "href": "https://github.com/Yannn25/SlidesMissionTechnique"
  },
  {
    "key": "soutenance-memoire",
    "name": "Soutenance Mémoire",
    "category": "tool",
    "year": "2026",
    "href": "https://github.com/Yannn25/Soutenance_M-moire"
  },
  {
    "key": "dactylogame",
    "name": "DactyloGame",
    "category": "game",
    "year": "2023",
    "href": "https://github.com/Yannn25/DactyloGame"
  },
  {
    "key": "lazorgame",
    "name": "LazorGame",
    "category": "game",
    "year": "2023",
    "href": "https://github.com/Yannn25/LazorGame"
  },
  {
    "key": "xpatsolver",
    "name": "XpatSolver",
    "category": "tool",
    "year": "2023",
    "href": "https://github.com/Yannn25/XpatSolver"
  },
  {
    "key": "noisebook",
    "name": "NoiseBook",
    "category": "data",
    "year": "2023",
    "href": "https://github.com/Yannn25/NoiseBook"
  },
  {
    "key": "visulog",
    "name": "Visulog",
    "category": "tool",
    "year": "2023",
    "href": "https://github.com/Yannn25/Visulog"
  },
  {
    "key": "jeu-de-la-vie",
    "name": "JeuDeLaVie",
    "category": "game",
    "year": "2023",
    "href": "https://github.com/Yannn25/JeuDeLaVie"
  },
  {
    "key": "slash",
    "name": "Slash",
    "category": "tool",
    "year": "2023",
    "href": "https://github.com/Yannn25/Slash"
  },
  {
    "key": "megaphone",
    "name": "MegaPhone",
    "category": "tool",
    "year": "2023",
    "href": "https://github.com/Yannn25/MegaPhone"
  },
  {
    "key": "auto-formation",
    "name": "Auto-Formation",
    "category": "data",
    "year": "2025",
    "href": "https://github.com/Yannn25/Auto-Formation"
  }
];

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
