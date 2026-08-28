# Spécification de réalisation — Portfolio de Yann Edikeu

## 1. Mission de l’agent

Concevoir et développer un portfolio personnel très soigné, immersif mais professionnel, pour **Yann Edikeu**.

Le site doit fonctionner comme une vitrine personnelle créative, démontrer une sensibilité produit, design et front-end, présenter des réalisations techniques concrètes, et faciliter une prise de contact pour des opportunités de collaboration ou de freelance.

Le positionnement ne doit pas être celui d’un CV statique : le portfolio doit être une expérience web élégante, avec une narration visuelle, des animations fluides et une identité reconnaissable. L’inspiration générale est le niveau d’ambition visuelle et d’animation d’un portfolio créatif contemporain, sans reproduire directement un site, sa structure, ses effets ou son contenu.

---

## 2. Identité et positionnement

### Informations principales

- **Nom affiché :** Yann Edikeu
- **Accroche principale, exactement :** « Ingénieur d’un numérique nouveau »
- **Positionnement complémentaire :** ingénieur orienté Data Engineering, Software Engineering puis Data Analysis.
- **Proposition de valeur, à reformuler élégamment sans en dénaturer le sens :** « Fiabilisation de la donnée et présentation de celle-ci, le tout en la sécurisant. »
- **Localisation :** Paris, France.
- **Langues du site :** français et anglais.

### Ton éditorial

Le ton doit être :

- Créatif, sûr de lui, humain et précis.
- Professionnel, sans jargon marketing creux.
- Curieux et tourné vers la création d’expériences numériques utiles.
- Axé sur la donnée fiable, les systèmes sécurisés, les produits réellement déployés et la présentation claire de l’information.
- Légèrement personnel dans la section « À propos », tout en restant sobre et adapté à des recruteurs et clients.

Ne pas annoncer explicitement une disponibilité, une recherche de poste ou une recherche de mission freelance dans le hero.

---

## 3. Inspirations visuelles

### Direction artistique

Créer une identité combinant :

- Un univers **futuriste orienté data**.
- Une mise en page **éditoriale, élégante et chaleureuse**.
- Des compositions aérées, expressives et assumées.
- Une grande attention aux transitions, aux rythmes du scroll, au hover et aux détails d’interaction.

Le site doit rester lisible et suffisamment direct pour une personne découvrant le profil en moins d’une minute.

### Couleurs

Utiliser **exclusivement une famille de bleus**, déclinée de manière riche entre les modes clair et sombre.

- Aucun accent rouge, vert, jaune, orange, violet ou rose.
- Les neutres sont autorisés uniquement pour la lisibilité : blanc, noir, gris bleuté et transparences dérivées du bleu.
- Le bleu doit servir à la fois de signature graphique, de lien avec la donnée et de fil conducteur visuel.
- Prévoir des contrastes conformes à l’accessibilité dans les deux thèmes.

Exemples d’intentions chromatiques : bleu nuit profond, bleu océan, bleu ardoise, bleu électrique maîtrisé, bleu glacier, bleu très pâle dans le thème light.

### Typographies

Utiliser exclusivement ces deux familles Google Fonts :

- **Dongle** : police principale pour les grands titres, mots-clés, navigation expressive et éléments à fort impact visuel.
- **Caveat** : police d’accent manuscrite, réservée à de courtes annotations, labels, notes éditoriales, micro-copies ou détails d’interface.

Ne pas abuser de Caveat : elle doit créer de la personnalité sans nuire au caractère professionnel ni à la lisibilité.

Prévoir une configuration typographique responsive soignée, avec une excellente lisibilité sur mobile.

### Visuel fourni

Une illustration est fournie en pièce jointe : `garcon-ramant-un-bateau-dans-la-mer-de-la-nuit-etoilee-concept-fantastique-illustration-peinture-ia.jpg`.

- Utiliser cette illustration dans le **header / hero**.
- La traiter comme une scène contemplative et poétique : mer nocturne, ciel étoilé, embarcation, lumière et solitude créative.
- L’image peut être recadrée ou intégrée dans un cadre éditorial, mais elle ne doit pas être déformée.
- Créer un mouvement de parallaxe subtil au curseur lorsque cela est disponible, avec un comportement tactile cohérent sur mobile.
- Ne pas appliquer de grain, de blur décoratif ni d’effets lumineux bleus envahissants.
- Veiller à ce que les textes restent lisibles sur l’image grâce à la composition, aux zones de respiration ou à un overlay très discret bleu nuit si nécessaire.

---

## 4. Architecture du site

### Navigation principale

La navigation doit contenir uniquement :

1. Accueil
2. Projets
3. À propos
4. Contact

Ajouter de façon discrète mais accessible :

- Un sélecteur de langue FR / EN.
- Un bouton de changement de thème clair / sombre.
- Le nom « Yann Edikeu », qui renvoie à l’accueil.

La navigation doit être utilisable au clavier, avec des états focus visibles et cohérents dans les deux thèmes.

### Pages et parcours

Construire les routes ou vues suivantes :

- `/` : accueil, landing page immersive avec un résumé et des projets sélectionnés.
- `/projects` : archive complète des projets.
- `/projects/[slug]` : pages de détail légères pour les projets qui disposent d’assez de contenu, ou modal/page de présentation si le format retenu est plus cohérent.
- `/about` : présentation professionnelle et personnelle courte.
- `/contact` : formulaire de contact et liens externes.
- `/404` : page introuvable créative, librement imaginée par l’agent mais alignée avec l’univers du site.

Une approche en single-page avec ancres est acceptable pour la navigation principale à condition de conserver une archive projets réellement accessible et une page 404 créative. Préférer toutefois de vraies routes si cela permet des transitions de page plus qualitatives et un meilleur partage des liens.

---

## 5. Contenu des pages

### Accueil

L’accueil doit se lire comme un récit court : identité → intention → réalisations → approche → contact.

Inclure, dans cet ordre de préférence :

1. **Hero immersif**
   - Illustration fournie dans le header.
   - Nom : Yann Edikeu.
   - Accroche : « Ingénieur d’un numérique nouveau ».
   - Texte d’introduction bref, original et bilingue, qui traduit l’idée suivante : transformer, fiabiliser, sécuriser et présenter la donnée à travers des produits numériques.
   - Appels à l’action vers les projets et le contact.
   - Animation de révélation typographique au chargement.

2. **Introduction / manifeste bref**
   - Une transition éditoriale entre le hero et les projets.
   - Mettre en avant la rencontre entre ingénierie logicielle, données, sécurité, expérience utilisateur et production.
   - Conserver un ton simple, sans inventer de résultats ni de compétences non confirmées.

3. **Projets sélectionnés**
   - Afficher les projets dans l’ordre strict suivant :
     1. Espace Candidat / Compte Candidat
     2. Centre Médical de Yehoshoua
     3. CedMecaTech
     4. Synced Lyrics Generator Tool
     5. Next.js Calendly Landing Template
   - Chaque projet doit être très visuel et comporter au minimum son nom.
   - Au survol, la carte doit se transformer en une prévisualisation / overlay indiquant clairement que l’élément mène vers plus d’informations ou vers une destination externe.
   - L’interaction doit comporter une indication de redirection élégante : flèche animée, libellé « Découvrir », « Voir le projet », « Visit project » ou équivalent localisé.
   - Sur mobile, remplacer le hover par une interaction tactile explicite et accessible : aperçu permanent partiel, CTA visible ou ouverture au tap.

4. **Lien vers l’archive**
   - Ajouter une transition forte et un appel à l’action vers l’archive complète des projets.

5. **Aperçu À propos**
   - Présenter Yann comme ingénieur en Data Science & IA, avec une expérience full-stack dans un contexte applicatif national et une appétence pour les systèmes de données fiables et sécurisés.
   - Faire ressortir la créativité technique, la rigueur de production et le goût pour la clarté.
   - Ajouter une touche personnelle sans transformer la section en biographie intime.

6. **CTA contact final**
   - Invitation simple à contacter Yann pour échanger autour d’un projet, d’une collaboration ou d’une opportunité.

### Projets

Créer une archive claire, filtrable si cela apporte une vraie valeur, sans surcharger l’interface.

#### Projets sélectionnés

1. **Espace Candidat / Compte Candidat**
   - Contexte affichable : Ministère de l’Intérieur / Gendarmerie nationale.
   - Métrique affichable : portail participant à l’intégration de plus de 10 000 candidats par an.
   - Ne pas afficher de stack technique.
   - Ne pas révéler de détails métier, données sensibles, captures internes, schémas d’architecture, détails de sécurité ou informations confidentielles.
   - La description doit rester générale et valoriser la contribution à une application publique à l’échelle nationale.

2. **Centre Médical de Yehoshoua**
   - Projet web en production.
   - Prévoir un lien vers le site public lorsqu’il est confirmé et fourni dans la configuration de contenu.
   - Mettre en scène le projet avec une prévisualisation élégante et un CTA de redirection.

3. **CedMecaTech**
   - Projet web en production.
   - Prévoir un lien vers le site public lorsqu’il est confirmé et fourni dans la configuration de contenu.
   - Mettre en scène le projet avec une prévisualisation élégante et un CTA de redirection.

4. **Synced Lyrics Generator Tool**
   - Outil web permettant d’importer un fichier audio, saisir des paroles, générer des paroles synchronisées et exporter le résultat en JSON ou `.lrc`.
   - Dépôt GitHub : `https://github.com/Yannn25/Synced_Lyrics_Generator_Tool`.

5. **Next.js Calendly Landing Template**
   - Template de landing page personnalisable basé sur Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion et Calendly.
   - Dépôt GitHub : `https://github.com/Yannn25/Nextjs-Calendly-Landing-Template`.

#### Archive complète

Inclure l’ensemble des projets pertinents de Yann, à l’exception de **NFL Performance Prediction**, qui ne doit pas apparaître dans le portfolio.

Les projets d’archive peuvent inclure, sous réserve d’une vérification du contenu et de la pertinence :

- Centre Médical de Yehoshoua
- Espace Candidat / Compte Candidat
- CedMecaTech
- Synced Lyrics Generator Tool
- Next.js Calendly Landing Template
- 15x15
- E-Commerce Website / E-commerceWebsite
- Gestionnaire Hotel
- Footinator
- Bot Recommandation Film
- Crypto Project
- Tableau API Template
- Coach Dashboard API
- Slides Mission Technique
- Soutenance Mémoire
- Les autres projets publics qui sont présentables et ne comportent aucune information sensible

Ne pas transformer l’archive en inventaire brut de dépôts. Pour chaque élément, produire une courte description véridique à partir de son README, de son code ou des informations fournies. Si les informations ne sont pas suffisantes, afficher une fiche minimale et honnête plutôt que d’inventer des fonctionnalités.

### À propos

La page doit être professionnelle, personnelle avec retenue, et sans photo.

Éléments factuels utilisables :

- Yann Edikeu est ingénieur formé en Data Science et Intelligence Artificielle.
- Il a eu une expérience de développement full-stack en alternance au sein du Ministère de l’Intérieur / Gendarmerie nationale, sur une application de recrutement publique utilisée à l’échelle nationale.
- Ses domaines sont notamment : conception d’applications web, APIs REST, données SQL/PostgreSQL, Python, intégration, environnements Docker, CI/CD et fiabilisation applicative.
- Il s’intéresse à la création de systèmes utiles, fiables, sécurisés et agréables à consulter.

Prévoir des blocs ou une timeline visuelle concise pour :

- Formation : diplôme d’ingénieur Data Science & IA à l’ESIEA, 2026 ; licence informatique à l’Université Paris Cité, 2023.
- Expérience : Développeur Full-Stack en alternance, Ministère de l’Intérieur / Gendarmerie nationale, 2023–2026.
- Domaines de pratique : Software Engineering, Data Engineering, Data Analysis.

Ne pas créer de jauges de compétences en pourcentage. Présenter les compétences sous forme de domaines de pratique ou de systèmes : logiciels et web, APIs et sécurité, données, déploiement et fiabilité.

### Contact

Créer un formulaire de contact classique et minimaliste, avec les champs :

- Nom
- E-mail
- Message

Le formulaire doit avoir un objet générique unique, implicite ou prérempli, et ne doit pas demander de champ entreprise, de type de demande ou de numéro de téléphone.

Ajouter uniquement ces liens externes :

- GitHub : `https://github.com/Yannn25`
- LinkedIn : `https://www.linkedin.com/in/yann-edikeu-a548b9270/`
- E-mail : `yann.edikeu@outlook.com`

Aucun autre réseau social, calendrier de prise de rendez-vous, CV à télécharger ou lien externe non demandé.

Le formulaire doit prévoir une protection anti-spam compatible avec l’hébergement choisi, des messages de succès/erreur localisés, et une gestion propre des états de chargement.

---

## 6. Couronne d’épines 3D

### Intention

Intégrer une couronne d’épines comme symbole personnel et chrétien assumé, mais **sans jamais l’expliquer textuellement** sur le site.

L’objet doit rester une présence artistique et contemplative, non un élément religieux descriptif ou démonstratif.

### Emplacements

La couronne doit apparaître :

1. Dans l’écran de chargement.
2. Dans la section ou page « À propos ».

### Comportement

- Réaliser l’objet avec React Three Fiber / Three.js.
- Animer l’objet en réponse au scroll : rotation, orientation et/ou mouvement progressif discret.
- Ne pas créer une interaction de type jeu ni une manipulation libre trop intrusive.
- Privilégier un mouvement organique, lent et élégant.
- Éviter les lumières spectaculaires, les halos colorés, le grain et les effets de blur décoratifs.
- Faire en sorte que l’objet reste harmonieux en dark mode comme en light mode, toujours dans la palette bleue et les neutres autorisés.

### Accessibilité et performance

- Respecter `prefers-reduced-motion` : désactiver ou simplifier nettement le mouvement.
- Prévoir un fallback visuel statique si WebGL n’est pas supporté, si l’appareil est peu performant, si le réseau est contraint ou si l’utilisateur a réduit les animations.
- Charger l’objet de manière différée lorsque cela est possible, sans bloquer le rendu du contenu principal.
- Ne jamais faire dépendre une information essentielle de l’objet 3D.

---

## 7. Animations et interactions

Les animations et transitions sont une exigence centrale du projet. Elles doivent être fluides, utiles, adaptatives et respectueuses de l’accessibilité.

### Interactions indispensables

- Révélation des textes et blocs au scroll.
- Animation typographique maîtrisée dans le hero.
- Animation légère de l’illustration du header selon le curseur, avec adaptation mobile.
- Transitions de page fluides.
- Cartes projets interactives, avec prévisualisation au hover et indication de redirection.
- Sections qui peuvent s’épingler au scroll ou introduire un défilement horizontal seulement si cela améliore la narration et ne dégrade pas l’ergonomie mobile.
- Curseur personnalisé sur desktop, discret, non bloquant et automatiquement désactivé sur les interfaces tactiles ou avec préférence de mouvement réduit.
- Loader immersif intégrant la couronne d’épines 3D.

### À éviter

- Aucun grain décoratif.
- Aucun blur décoratif massif.
- Aucun effet lumineux bleu gratuit ou agressif.
- Aucun scroll-jacking : le scroll naturel doit rester fiable.
- Aucune animation qui bloque l’accès à la navigation, au contenu ou au formulaire.
- Aucune animation excessivement longue.

### Principes

- Les mouvements doivent donner une impression de précision, de fluidité et de réflexion.
- Utiliser Framer Motion et/ou GSAP de manière raisonnée.
- Prévoir une version statique ou réduite de chaque interaction essentielle.
- Tester le comportement sur desktop, tablette et mobile.

---

## 8. Internationalisation et thèmes

### Français et anglais

- Le site doit être intégralement disponible en français et en anglais.
- Utiliser une URL unique : ne pas imposer de préfixes `/fr` et `/en`.
- La langue choisie doit être mémorisée localement.
- Au premier accès, utiliser de préférence la langue du navigateur comme suggestion initiale, avec le français comme fallback si nécessaire.
- Un changement de langue peut recharger la page complète ; conserver exactement la section ouverte n’est pas obligatoire.
- Traduire tous les contenus visibles : navigation, boutons, messages système, formulaires, erreurs, page 404, metadata et contenu projet.
- Ne pas mélanger français et anglais au sein d’une même langue sélectionnée.

### Mode clair et sombre

- Respecter le réglage système lors de la première visite.
- Fournir un toggle manuel clair/sombre, accessible et visible.
- Mémoriser le choix de l’utilisateur.
- Concevoir deux véritables palettes, pas seulement une inversion automatique.
- La couronne 3D, les cartes, l’illustration, les focus states et les textes doivent être cohérents et accessibles dans les deux thèmes.

---

## 9. Stack et qualité technique

### Stack imposée

Utiliser :

- Next.js récent avec App Router.
- TypeScript strict.
- Tailwind CSS.
- Framer Motion et/ou GSAP pour les animations.
- React Three Fiber / Three.js pour la couronne d’épines 3D.
- `next-intl` ou une solution i18n équivalente robuste pour les contenus français/anglais.
- Hébergement cible : Vercel.

### Architecture souhaitée

- Séparer clairement contenus, composants, traductions et logique de présentation.
- Placer les textes et données projets dans une source de contenu facilement maintenable, par exemple objets TypeScript typés, JSON/MDX ou CMS léger si réellement justifié.
- Prévoir une structure simple pour ajouter, masquer ou modifier un projet sans réécrire des composants.
- Ne pas introduire de backend complexe si le besoin se limite au formulaire de contact.

### Formulaire de contact

- Utiliser une solution adaptée à Vercel pour l’envoi ou le traitement du formulaire.
- Valider les données côté client et côté serveur.
- Prévenir le spam : honeypot, limitation raisonnable et vérification légère si nécessaire.
- Ne jamais exposer de clé API dans le navigateur.
- Afficher des états de soumission, succès et erreur accessibles dans les deux langues.

### Performance

- Priorité au chargement rapide du contenu du hero et au bon score Core Web Vitals.
- Optimiser l’illustration fournie avec `next/image` et un format moderne si possible.
- Charger les animations lourdes et Three.js de manière différée.
- Réduire le JavaScript client non indispensable.
- Ne pas sacrifier la fluidité mobile pour des effets desktop.

### Accessibilité

Respecter au minimum les principes WCAG 2.2 AA :

- Navigation complète au clavier.
- Focus visibles.
- Contrastes suffisants.
- HTML sémantique : titres hiérarchisés, landmarks, boutons et liens appropriés.
- Textes alternatifs pertinents pour l’illustration fournie.
- Labels explicites pour tous les champs du formulaire.
- Respect de `prefers-reduced-motion`.
- Aucun contenu essentiel uniquement révélé au hover.
- Curseur personnalisé sans empêcher le curseur standard ou les interactions clavier.

---

## 10. Page 404

Créer une page 404 originale, cohérente avec l’univers bleu, l’éditorial et le mouvement du site.

Contraintes :

- L’agent peut choisir librement le concept créatif.
- Ne pas dépendre d’un effet 3D lourd.
- Inclure un message bilingue clair indiquant que la page est introuvable.
- Inclure un CTA de retour à l’accueil.
- Conserver l’accessibilité et la performance.

---

## 11. Contenus factuels de référence

Ne pas inventer d’expériences, de métriques, de diplômes, de clients, de technologies ou de résultats.

Éléments confirmés à utiliser avec précision :

- Yann est ingénieur spécialisé en Data Science & IA.
- Expérience de développeur full-stack en alternance, 2023–2026, au Ministère de l’Intérieur / Gendarmerie nationale.
- Contribution à la refonte du portail national de recrutement « Compte Candidat ».
- L’application contribue à l’intégration de plus de 10 000 candidats par an.
- Diplôme d’ingénieur Data Science & IA : ESIEA, Paris, 2026.
- Licence informatique : Université Paris Cité, 2023.
- Compétences à présenter avec nuance : Python, SQL/PostgreSQL, PHP/Symfony, JavaScript, Vue.js, React, APIs REST, API Platform, Docker, Git/GitLab CI/CD, Linux, traitement et visualisation de données.

Ne pas faire figurer le projet **NFL Performance Prediction**.

---

## 12. Critères d’acceptation

Le résultat est considéré comme conforme lorsque :

- Le site est publiable sur Vercel sans erreur de build.
- Le site est pleinement disponible en français et en anglais.
- La langue choisie est mémorisée avec une URL unique.
- Le thème système est respecté au premier chargement, puis le choix manuel est mémorisé.
- La navigation comporte uniquement Accueil, Projets, À propos et Contact, ainsi que les contrôles langue et thème.
- Le hero affiche Yann Edikeu, l’accroche exacte « Ingénieur d’un numérique nouveau » et l’illustration fournie.
- L’illustration du hero possède une animation subtile au curseur sur desktop, sans gêner la lecture ni les usages mobiles.
- Les cinq projets sélectionnés sont affichés dans l’ordre demandé.
- Chaque carte projet possède une expérience hover/tap qui fournit une prévisualisation et une indication explicite de redirection.
- Une archive projets est disponible et exclut NFL Performance Prediction.
- Le projet Espace Candidat / Compte Candidat reste volontairement général et ne montre ni stack, ni information confidentielle.
- La page À propos ne contient pas de photo personnelle et présente un contenu personnel mesuré et professionnel.
- Une couronne d’épines 3D apparaît au loader et dans À propos, réagit avec subtilité au scroll et dispose d’un fallback statique.
- Les animations demandées sont présentes, sans grain, blur massif ni glow bleu décoratif.
- Le formulaire contient uniquement nom, e-mail et message, avec validation et protection anti-spam raisonnable.
- GitHub, LinkedIn et l’e-mail sont les seuls liens de contact externes.
- Une page 404 créative existe.
- Le site reste fonctionnel, performant, responsive et navigable au clavier, y compris lorsque les animations sont réduites.

---

## 13. Livrables attendus de l’agent

1. Code source complet et propre du portfolio.
2. Instructions de lancement local dans un `README.md`.
3. Fichier `.env.example` sans secret réel si le formulaire en nécessite un.
4. Documentation concise pour modifier les contenus des projets et les traductions.
5. Indications de déploiement sur Vercel.
6. Aucun secret, token, identifiant sensible ou donnée interne ne doit être inclus dans le dépôt.
