export const ui = {
  fr: {
    skip: "Aller au contenu",
    mainNav: "Navigation principale",
    externalLinks: "Liens externes",
    contactClose: "Fermer",
    contactDialog: "Formulaire de contact",
    technologies: "Technologies",
    allTechnologies: "Toutes",
    previewUnavailable: "Aperçu indisponible",
    footerLocation: "Paris, Couronne Parisienne",
    footerTime: "Heure locale",
    crownLabel: "Couronne",
    crownInteraction:
      "X clics...",
    crownClose: "Fermer",
    verse:
      "Je viens bientôt. Retiens ce que tu as, afin que personne ne prenne ta couronne.",
    parisTitle: "La Couronne Parisienne",
    parisLead:
      "Douze millions de trajectoires, une même couronne. Paris et ses départements veillent ensemble.",
    paris94: "Val-de-Marne · 94",
    paris94Note: "Le cœur bat un peu plus fort ici.",
    parisHint: "Un secret veille au centre.",
    year: "Année",
    repository: "Dépôt",
    liveSite: "Site en production",
    viewRepository: "Voir le dépôt",
    visitSite: "Visiter le site",
    noPreview: "Aperçu indisponible",
    license: "Licence",
  },
  en: {
    skip: "Skip to content",
    mainNav: "Main navigation",
    externalLinks: "External links",
    contactClose: "Close",
    contactDialog: "Contact form",
    technologies: "Technologies",
    allTechnologies: "All",
    previewUnavailable: "Preview unavailable",
    footerLocation: "Paris, Parisian Crown",
    footerTime: "Local time",
    crownLabel: "Crown",
    crownInteraction: "Three quick clicks or press and hold for 7 seconds",
    crownClose: "Close",
    verse:
      "I am coming soon. Hold fast to what you have, so that no one may take your crown.",
    parisTitle: "The Parisian Crown",
    parisLead:
      "Twelve million paths, one crown. Paris and its departments keep watch together.",
    paris94: "Val-de-Marne · 94",
    paris94Note: "The heart beats a little louder here.",
    parisHint: "A secret is watching from the centre.",
    year: "Year",
    repository: "Repository",
    liveSite: "Live site",
    viewRepository: "View repository",
    visitSite: "Visit site",
    noPreview: "Preview unavailable",
    license: "License",
  },
} as const;

export type UiText = (typeof ui)["fr"];

export function uiFor(lang: "fr" | "en"): UiText {
  return ui[lang] as UiText;
}
