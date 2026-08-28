---
sessionId: session-260828-142550-5rgd
---

# Requirements

- **Goal**: Build a fully functional, bilingual (FR/EN) Next.js App Router portfolio for Yann Edikeu from an empty repository, based on the provided specifications.
- **Scope**:
  - In scope: Bootstrapping Next.js 15+, Tailwind, Framer Motion, Three.js/R3F, i18n (single URL), dark/light themes. Typography setup (Dongle/Caveat). Custom interactive cursor. Home page (6 sections), `/projects`, `/projects/[slug]`, `/about`, `/contact`, `/404`. Server-side Web3Forms contact form with honeypot, deferred 3D crown loader. Full documentation deliverables.
  - Out of scope: Backend database (using Web3Forms for contact), NFL Performance Prediction project, user authentication.
- **Done when**: All pages render correctly in both themes and languages, 3D loader works with a fallback, typography is correct, custom cursor works on desktop, Web3Forms submissions succeed with anti-spam, and tests/linting pass.

# Technical Design

- **Bootstrapping Approach**: Initialize a Next.js App Router project in the root. The provided illustration `garçon-ramant-...` MUST be renamed to a normalized ASCII name (e.g., `hero-illustration.jpg`) and moved to `public/images/`.
- **Typography (Strict Constraint)**: Use `next/font/google` for exclusively two fonts: **Dongle** (for headings/primary typography) and **Caveat** (for accents/handwriting touches).
- **i18n (Single URL) & Metadata**: The spec requires no `/fr` or `/en` in the URL. On first visit, detect browser language with fallback to French, and persist in a cookie (e.g., `NEXT_LOCALE`). Use this for rendering and generate translated localized metadata dynamically (title, description).
- **Themes**: Use `next-themes`. Define two distinct blue-based palettes (light/dark) in `tailwind.config.ts`, avoiding plain inversion. System default on first load.
- **Custom Cursor**: Implement a custom non-blocking desktop cursor. It must automatically disable on touch devices and when `prefers-reduced-motion` is active.
- **3D Crown Integration**: Use `@react-three/fiber` and `three`. Lazy load with `next/dynamic` to prevent blocking the initial paint. Include a CSS-only static visual fallback for environments where WebGL is unsupported or `prefers-reduced-motion` is active.
- **Home Content Sections & Image Optimization**: The home page must contain 6 sections in strict order: Hero, Brief Manifesto/Intro, Selected Projects (5 specific projects), Strong Archive-transition CTA, About Preview, Final Contact CTA. The Hero illustration must be optimized via `next/image` ensuring a responsive crop without distortion.
- **Content Data Model**: The typed project data model must anticipate the full archive out-of-the-box (including all other allowed projects), not just the 5 selected for the homepage. "NFL Performance Prediction" MUST be explicitly excluded.
- **Contact Form**: Web3Forms integration must be server-side to hide the API key. Use a Next.js Server Action to handle the POST request. Include a honeypot field.
- **Documentation**: Provide a detailed `README.md` covering local run instructions, content/translation editing guide, and Vercel deployment notes, alongside an `.env.example`.

# Testing

- Verify Next.js build passes without type or linting errors.
- Verify typography (Dongle and Caveat) correctly loads and applies.
- Verify first-visit browser language detection, URL path remains stable without language prefixes, and metadata is translated.
- Verify theme toggle correctly switches the blue palette and persists the choice.
- Verify custom cursor disappears on touch interfaces.
- Check that the 3D crown component loads without blocking the main thread and displays the fallback when 3D is unavailable.
- Test the contact form submission using dummy data and check that honeypot blocks submission when filled.

# Delivery Steps

### ✓ Step 1: Next.js Bootstrap, Typography & Core Documentation
Goal: Initialize the project with Next.js, Tailwind, mandatory typography, and full repo documentation.
Scope: Project root, `package.json`, `tailwind.config.ts`, `src/app/layout.tsx`, `README.md`, `.env.example`.
Acceptance Criteria:
- [ ] Initialize Next.js app in the current directory (TypeScript, App Router, Tailwind).
- [ ] Install dependencies: `framer-motion`, `three`, `@react-three/fiber`, `next-intl`, `next-themes`, `lucide-react`.
- [ ] Configure `next/font/google` for **Dongle** and **Caveat** in `layout.tsx`.
- [ ] Normalize the name of the provided illustration and move it to `public/images/hero-illustration.jpg`.
- [ ] Create detailed `README.md` (local run, content/translation editing, Vercel deploy notes) and `.env.example`.
Verification: `npm run build && npm run lint` → green; manually verify README has all 4 required sections and fonts load.

### ✓ Step 2: i18n Detection, Metadata & Theming Setup
Goal: Implement first-visit browser locale detection, translated metadata, and persistent themes.
Scope: `src/app/layout.tsx`, `src/i18n/`, `src/components/providers/`, `tailwind.config.ts`.
Acceptance Criteria:
- [ ] Configure `next-themes` with custom blue palettes for light and dark modes in Tailwind (respecting system default on first load).
- [ ] Configure i18n to detect browser language on first visit (fallback `fr`), persist via cookie, and generate translated metadata dynamically.
- [ ] Create globally accessible Theme Toggle and Language Selector components.
Verification: `npm run dev` → check browser language detected, metadata translates correctly, manual language switch updates cookie without URL change, theme persists across reloads.

### ✓ Step 3: Global Layout, Custom Cursor & 3D Loader
Goal: Implement the deferred 3D crown loader, custom non-blocking cursor, and global navigation.
Scope: `src/components/3d/`, `src/components/layout/`, `src/components/ui/`.
Acceptance Criteria:
- [ ] Create a 3D Crown component using `@react-three/fiber` and `next/dynamic` for lazy loading, with a static visual fallback.
- [ ] Implement custom non-blocking desktop cursor (auto-disabled on touch and `prefers-reduced-motion`).
- [ ] Implement the global Navigation (Home, Projects, About, Contact, Yann Edikeu logo).
- [ ] Integrate the loader into the initial app rendering phase.
Verification: `npm run dev` → verify 3D fallback renders when WebGL disabled; verify custom cursor disables on touch simulation; navigation links work.

### ✓ Step 4: Home Page Blocks & Full Project Content Model
Goal: Build the immersive home page with all 6 required sections and the full data model.
Scope: `src/app/page.tsx`, `src/data/`, `src/components/home/`.
Acceptance Criteria:
- [ ] Create typed bilingual data structures anticipating the *full* archive (excluding NFL Performance Prediction).
- [ ] Build the Home page with strict 6 sections: Hero, Brief Manifesto, Selected Projects (5), Archive CTA, About Preview, Contact CTA.
- [ ] Optimize the Hero illustration using `next/image` with responsive crop.
- [ ] Implement hover/tap interactions on the 5 selected projects.
Verification: `npm run dev` → verify all 6 home sections appear in order; inspect hero image for `next/image` optimization and correct aspect ratio.

### ✓ Step 5: Archive & About Pages
Goal: Build the `/projects`, `/projects/[slug]`, and `/about` pages.
Scope: `src/app/projects/`, `src/app/about/`.
Acceptance Criteria:
- [ ] Build `/projects` listing all allowed projects from the data model.
- [ ] Build `/projects/[slug]` detail views or modals.
- [ ] Build `/about` featuring the timeline (ESIEA, Ministère de l'Intérieur) and integrating the 3D crown component.
- [ ] Ensure content constraints (no personal photo, specific factual timeline).
Verification: `npm run dev` → verify `/projects` shows full archive; `/about` displays timeline and 3D crown.

### * Step 6: Contact Form & Creative 404 Page
Goal: Implement the server-side Web3Forms contact page and creative 404.
Scope: `src/app/contact/`, `src/app/not-found.tsx`, `src/actions/`.
Acceptance Criteria:
- [ ] Build the Contact form (Name, Email, Message only) with a hidden honeypot field.
- [ ] Implement client-side validation and a Next.js Server Action to submit securely to Web3Forms API.
- [ ] Ensure external contact links are limited to GitHub, LinkedIn, and Email.
- [ ] Build a creative, bilingual `/404` page matching the theme.
Verification: `npm run dev` → submit with dummy data succeeds; filling honeypot is rejected; `/404` is fully localized.