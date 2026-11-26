# Aryan Satyendra Kumar - Portfolio

Aryan Satyendra Kumar's personal portfolio, presenting applied machine-learning work, software projects, experience, technical skills, credentials, and achievements.

## Tech Stack

- **Core & Routing:** [React 18](https://react.dev/) & [React Router v6](https://reactrouter.com/)
- **Build Tool:** [Vite 6](https://vite.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) with custom premium fonts (`Amiamie` & `Instrument Serif`)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) for fluid page transitions, interactive hover events, and layout entries
- **Analytics:** [@vercel/analytics](https://vercel.com/docs/analytics) for real-time web traffic insights
- **Icons:** [@iconify/react](https://iconify.design/) (official brand SVG assets) & [lucide-react](https://lucide.dev/)

## Features

- **Typographic & CRT Grid Design:** Sleek retro layout system using dashed alignment columns, custom serif layouts, scanline overlays, and grayscale images.
- **Personal Profile:** CV-backed biography, experience, skills, credentials, and achievements.
- **Search Command Palette (`⌘K` / `Ctrl+K`):** Dynamic keyboard-accessible command menu with shortcuts to jump directly to page sections, external socials, or toggle themes.
- **Interactive GitHub Contributions Matrix:** Asynchronous heatmap fetching live contribution levels directly from the GitHub API using a custom React hook, displayed in a responsive 7-row calendar grid.
- **Project Archive:** Searchable and filterable gallery for Aryan's machine-learning and full-stack projects.
- **Pixel Cat Cursor Follower:** Interactive classic `oneko.js` pixel cat that follows the user's cursor across the screen, complete with automatic cleanup and nested route loading support.
- **Konami Code Easter Egg:** Listening for Aryan's name or the classic Konami sequence to activate interactive falling confetti achievements.
- **Credentials:** A focused section for verified certifications, competition results, leadership, and responsibility.

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Visitor counter

The footer shows the site-wide visit total. A browser tab counts once within 24 hours, including when reloaded or used to navigate between pages. The total starts with the first recorded visit after setup.

Connect [Upstash Redis from the Vercel Marketplace](https://vercel.com/marketplace/upstash) to the portfolio project and redeploy. The API uses the integration's `KV_REST_API_URL` and `KV_REST_API_TOKEN`, or you can set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for an existing database. Run `vercel dev` with those variables configured to see the counter locally. The footer hides the count when the API is unavailable.

## Customization

Portfolio content is maintained in [`src/config/site.ts`](src/config/site.ts).

## Attribution

This portfolio was redesigned and personalized by Aryan Satyendra Kumar from the original design and codebase created by Anurag Jha. The original repository is available at [nodeanurag/my-portfolio](https://github.com/nodeanurag/my-portfolio).
