# AI Infrastructure Engineering — Daily Learning Hub

A Neo-Brutalist, GitHub Pages-ready learning portal built with **Angular 21**, **TypeScript**, **HTML**, and **Tailwind CSS** for publishing daily materials on **AI Infrastructure Engineering**.

## Features

- **Header Bar**: `Learning Path`, `Docs`, `Labs`, `Contribute`, `GitHub`, `Fork`, and `Light / Dark Mode` toggle.
- **Neo-Brutalist Bento UI**: Bold black borders, hard offset shadows, grid-paper backgrounds, lime/pink/purple accents, and full Light/Dark theme persistence.
- **Interactive Learning Path**: 30-day curriculum roadmap with local browser progress tracking.
- **Daily Docs & Labs**: Searchable topic filters, key engineering takeaways, and copy-ready GPU/K8s/vLLM/FSDP commands.
- **Daily Publishing Workflow**: Automatic GitHub Pages deployment via `.github/workflows/deploy.yml` and an interactive entry generator on `/contribute`.

## Quick Start

```bash
npm install
npm start
```

Open `http://localhost:4200/` in your browser.

## Publishing to GitHub Pages

1. Update your GitHub repository details in `src/app/data/site-config.ts`.
2. Push this repository to GitHub on the `main` branch.
3. In your GitHub repo settings, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Every push to `main` automatically builds and deploys the site.

## Adding Daily Learning Material

Add new daily notes or hands-on labs to `src/app/data/learning-content.ts` (or use the built-in generator on the **Contribute** page) and push to `main`.
