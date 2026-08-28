# Yann Edikeu Portfolio

A fully functional, bilingual (FR/EN) Next.js App Router portfolio for Yann Edikeu, featuring 3D integrations, custom interactions, and dual themes (Light/Dark).

## Getting Started (Local Run)

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Set up environment variables:
   Copy `.env.example` to `.env.local` and add your Web3Forms access key.
   ```bash
   cp .env.example .env.local
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Content & Translation Editing

- **Content**: Project data and portfolio information can be found and edited in the `src/data/` directory (to be implemented).
- **Translations**: This project uses `next-intl` for i18n. Translation dictionaries are located in the `messages/` or `src/i18n/` directory (to be implemented). Edit the respective JSON files (e.g., `fr.json`, `en.json`) to update text.

## Vercel Deployment Notes

- This project is optimized for deployment on Vercel.
- Push your code to a GitHub repository and import it into Vercel.
- Ensure that the environment variables (like `WEB3FORMS_ACCESS_KEY`) are correctly added in the Vercel dashboard.
- The build command is `npm run build` and output directory is `.next`.

## Tech Stack
- Next.js 15+ (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- React Three Fiber / Three.js
- next-intl
