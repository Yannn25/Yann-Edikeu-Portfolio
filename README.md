# Yann Edikeu — Portfolio

Portfolio personnel bilingue (FR/EN) de Yann Edikeu, construit comme une véritable application **Next.js 15 (App Router)**.

## Stack

- **Next.js 15.5** / **React 19** / **TypeScript**
- **Tailwind CSS 4** (design tokens dans `src/app/globals.css`)
- **framer-motion** pour les animations et transitions
- **next-themes** pour les thèmes clair / sombre
- **three.js + @react-three/fiber** pour la couronne 3D (chargeur et page À propos)
- Polices **Dongle** et **Caveat** auto-hébergées dans `public/fonts`
- Formulaire de contact côté navigateur via [Web3Forms](https://web3forms.com)

## Démarrage

Prérequis : **Node.js ≥ 18.18**.

```bash
npm install        # ou : pnpm install
cp .env.example .env.local # renseigner NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
npm run dev
```

Le site est disponible sur [http://localhost:3000](http://localhost:3000).
La clé Web3Forms est publique et est intégrée au JavaScript du navigateur. Ajoutez
`http://localhost:3000` aux domaines autorisés dans Web3Forms si une restriction
d’origine est activée.

### Scripts

| Commande | Description |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Serveur de production (après build) |
| `npm run lint` | ESLint |

## Structure

```
src/
  app/
    layout.tsx            # Providers, header, footer, métadonnées
    template.tsx          # Transition de page
    page.tsx              # Accueil
    projects/page.tsx     # Projets + filtres
    projects/[slug]/      # Fiches projets (SSG)
    about/page.tsx
    contact/page.tsx
    not-found.tsx
    globals.css           # Tokens du design system
    fonts.css             # @font-face auto-hébergés
  components/
    3d/                   # Couronne R3F, canvas, loader et fallback
    layout/               # Header (barque animée), footer, loader
    ui/                   # Curseur personnalisé, révélation au scroll, icônes
    home/, projects/, contact/
  data/projects.ts        # Projets sélectionnés + archive
  i18n/messages.ts        # Dictionnaires FR/EN complets
  i18n/I18nProvider.tsx   # Contexte client + cookie `ye-lang`
public/
  fonts/                  # Sous-ensembles WOFF2
  images/                 # Visuels, aperçus, crown-fallback.png
```

## Contenu

- Les textes FR/EN sont centralisés dans `src/i18n/messages.ts`.
- Les projets (5 sélectionnés + 18 archives) sont dans `src/data/projects.ts`.
- La langue est mémorisée dans le cookie `ye-lang` (lue côté serveur pour le rendu initial et les métadonnées).
- Le thème clair/sombre est géré par `next-themes` (classe `dark` sur `<html>`).

## Couronne

La couronne d’épines et de laurier apparaît dans le **chargeur** et sur la page **À propos**. Elle est générée avec React Three Fiber : branches en `TubeGeometry`, épines et feuilles en `InstancedMesh`, matériaux bleus accordés aux deux thèmes.

- **Scroll** : la rotation et l’inclinaison évoluent doucement avec la position de page (pas de scroll-jacking).
- **Chargement différé** : canvas monté uniquement à l’entrée dans le viewport (`IntersectionObserver`), puis démonté hors écran.
- **Fallback** : `public/images/crown-fallback.png` (masque alpha, coloré par `--accent`) s’affiche si WebGL est absent, si l’appareil est peu performant, sur pointeur tactile ou si `prefers-reduced-motion` est actif.
- **Accessibilité** : l’objet est décoratif (`aria-hidden`) et aucune information du site n’en dépend.
- `?nofx=1` dans l’URL masque le loader d’introduction (utile pour les captures).

## Interactions

- Révélation des blocs au scroll (`Reveal`) et animation typographique du hero.
- Barque du header animée selon le curseur sur desktop, désactivée sur mobile.
- Transition de page en fondu (`template.tsx`).
- Cartes projets avec prévisualisation au survol et indicateur de redirection.
- Curseur personnalisé (anneau + point) sur pointeurs fins uniquement, désactivé sur tactile et avec `prefers-reduced-motion`.
- Loader court (≈ 1,6 s), ignorable par clic ou touche `Échap` / `Entrée` / `Espace`.

## Formulaire de contact

`src/components/contact/ContactForm.tsx` valide les champs puis envoie directement
la demande à l’API Web3Forms depuis le navigateur. Les journaux de diagnostic
n’incluent ni les coordonnées ni le contenu du message. Sans
`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`, le formulaire affiche une erreur et propose
l’adresse e-mail directe.

## Remarques

- `trailingSlash: true` conserve les URLs de l’export d’origine (`/projects/`, `/about/`…).
- Les images sont servies non optimisées (`images.unoptimized`) pour rester identiques à l’export et éviter une dépendance à `sharp`.
- Le projet contient `package-lock.json` (npm) et `pnpm-lock.yaml` (pnpm) : les deux gestionnaires fonctionnent.

## Déploiement

Le projet se déploie sur Vercel (ou tout hôte Node.js) : `npm run build` puis
`npm run start`. Ajouter `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` et
`NEXT_PUBLIC_SITE_URL` aux variables d’environnement de Vercel, puis redéployer.
