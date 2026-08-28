export type LocalizedString = {
  fr: string;
  en: string;
};

export type Project = {
  slug: string;
  title: string;
  shortDescription: LocalizedString;
  description: LocalizedString;
  image?: string;
  tags: string[];
  link?: string;
  github?: string;
  context?: LocalizedString;
  metrics?: LocalizedString;
  isFeatured: boolean;
  featuredOrder?: number;
};

export const projects: Project[] = [
  {
    slug: 'espace-candidat',
    title: 'Espace Candidat / Compte Candidat',
    shortDescription: {
      fr: 'Portail de candidature à l’échelle nationale.',
      en: 'National scale candidate portal.'
    },
    description: {
      fr: 'Portail participant à l’intégration de plus de 10 000 candidats par an.',
      en: 'Portal participating in the integration of over 10,000 candidates per year.'
    },
    context: {
      fr: 'Ministère de l’Intérieur / Gendarmerie nationale',
      en: 'Ministry of the Interior / National Gendarmerie'
    },
    metrics: {
      fr: 'Plus de 10 000 candidats par an',
      en: 'Over 10,000 candidates per year'
    },
    tags: ['Web', 'Public Service'],
    isFeatured: true,
    featuredOrder: 1,
  },
  {
    slug: 'centre-medical-yehoshoua',
    title: 'Centre Médical de Yehoshoua',
    shortDescription: {
      fr: 'Projet web en production pour un centre médical.',
      en: 'Web project in production for a medical center.'
    },
    description: {
      fr: 'Site web en production présentant les services et facilitant le contact pour le Centre Médical de Yehoshoua.',
      en: 'Production website presenting services and facilitating contact for the Yehoshoua Medical Center.'
    },
    tags: ['Web', 'Production', 'Healthcare'],
    isFeatured: true,
    featuredOrder: 2,
  },
  {
    slug: 'cedmecatech',
    title: 'CedMecaTech',
    shortDescription: {
      fr: 'Projet web en production.',
      en: 'Web project in production.'
    },
    description: {
      fr: 'Site vitrine et plateforme web en production pour CedMecaTech.',
      en: 'Showcase website and web platform in production for CedMecaTech.'
    },
    tags: ['Web', 'Production'],
    isFeatured: true,
    featuredOrder: 3,
  },
  {
    slug: 'synced-lyrics-generator',
    title: 'Synced Lyrics Generator Tool',
    shortDescription: {
      fr: 'Générateur de paroles synchronisées.',
      en: 'Synchronized lyrics generator.'
    },
    description: {
      fr: 'Outil web permettant d’importer un fichier audio, saisir des paroles, générer des paroles synchronisées et exporter le résultat en JSON ou .lrc.',
      en: 'Web tool allowing to import an audio file, input lyrics, generate synchronized lyrics, and export the result as JSON or .lrc.'
    },
    tags: ['Web Tool', 'Audio', 'JSON'],
    github: 'https://github.com/Yannn25/Synced_Lyrics_Generator_Tool',
    isFeatured: true,
    featuredOrder: 4,
  },
  {
    slug: 'nextjs-calendly-landing',
    title: 'Next.js Calendly Landing Template',
    shortDescription: {
      fr: 'Template de landing page avec Calendly.',
      en: 'Landing page template with Calendly.'
    },
    description: {
      fr: 'Template de landing page personnalisable basé sur Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion et Calendly.',
      en: 'Customizable landing page template based on Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, and Calendly.'
    },
    tags: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/Yannn25/Nextjs-Calendly-Landing-Template',
    isFeatured: true,
    featuredOrder: 5,
  },
  // Archive Projects
  {
    slug: '15x15',
    title: '15x15',
    shortDescription: {
      fr: 'Projet d\'archive 15x15.',
      en: '15x15 archive project.'
    },
    description: {
      fr: 'Projet 15x15.',
      en: '15x15 project.'
    },
    tags: ['Archive'],
    isFeatured: false,
  },
  {
    slug: 'e-commerce-website',
    title: 'E-Commerce Website',
    shortDescription: {
      fr: 'Site E-commerce.',
      en: 'E-commerce website.'
    },
    description: {
      fr: 'Projet de création d\'un site e-commerce.',
      en: 'E-commerce website creation project.'
    },
    tags: ['Web', 'E-commerce'],
    isFeatured: false,
  },
  {
    slug: 'slides-mission-technique',
    title: 'Slides Mission Technique',
    shortDescription: {
      fr: 'Présentation de mission technique.',
      en: 'Technical mission presentation.'
    },
    description: {
      fr: 'Supports de présentation pour une mission technique.',
      en: 'Presentation materials for a technical mission.'
    },
    tags: ['Presentation'],
    isFeatured: false,
  },
  {
    slug: 'soutenance-memoire',
    title: 'Soutenance Mémoire',
    shortDescription: {
      fr: 'Présentation de soutenance de mémoire.',
      en: 'Thesis defense presentation.'
    },
    description: {
      fr: 'Supports pour la soutenance de mémoire.',
      en: 'Materials for the thesis defense.'
    },
    tags: ['Presentation', 'Academic'],
    isFeatured: false,
  }
];

export const getFeaturedProjects = () => {
  return projects
    .filter(p => p.isFeatured && p.featuredOrder !== undefined)
    .sort((a, b) => (a.featuredOrder || 0) - (b.featuredOrder || 0));
};

export const getArchiveProjects = () => {
  return projects.filter(p => !p.isFeatured);
};

export const getAllProjects = () => {
  return projects;
};
