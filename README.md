# Portfolio (2025)

Personal portfolio site: project case studies, lightweight 3D and shader demos, bilingual copy (English and German).

Built with **Vue 3**, **TypeScript**, and **Vite**. Motion via **GSAP** and **Lenis**, 3D via **three.js**, audio via **Howler**. GLSL is compiled through **vite-plugin-glsl**.

## Scripts

| Command        | Description                          |
| -------------- | ------------------------------------ |
| `npm run dev`   | Dev server on port **3000** (`strictPort`) |
| `npm run build` | `vue-tsc` then production bundle to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Typecheck only (`vue-tsc -b`) |

## Run locally

This project uses Vue, TypeScript, and Vite, so `index.html` is an application entry point and cannot be opened directly with Chrome using a `file://` URL. From PowerShell in the project folder, run `npm.cmd ci` once, then `npm.cmd run dev` and open **http://localhost:3000** in Chrome. If you open `index.html` directly, it shows these instructions instead of a browser module-loading error.

## Deploy on GitHub Pages

Create a public GitHub repository named `bhargav-portfolio` and push the project to its `main` branch. In the repository settings, go to **Pages** and select **GitHub Actions** as the deployment source. The workflow at `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

The workflow configures Vite's base path from the repository name, so the project site is published at `https://bhargav2545.github.io/bhargav-portfolio/`.

## Content

- **Projects**: `src/content/projects/{en,de}/<slug>.ts` — copy, tags, media, links. Slugs must align with `projectIds` in `src/content/projects/index.ts`.
- **Previews / listing**: `src/content/projects/previews/`.
- **Tags**: variants and labels live in `src/components/tagVariants.ts` (used by `Tag.vue` and content types).

## Stack (high level)

- Vue 3 (`<script setup>`), SCSS with shared mixins (`src/assets/styles/`)
- i18n helpers under `src/i18n/`
- WebGL / GLSL under `src/three/` where applicable

## Credits & Attribution

This project was created and designed by David Heckhoff.

If you use this project or substantial parts of its source code as a base for your own portfolio or work, attribution must be preserved.

Please keep:

- existing credit comments in the source code
- this attribution section in the README
- a visible reference to the original project/repository in derivative works

Original portfolio:
-> https://david-hckh.com

Commercial reuse or redistribution of substantial portions of this project without permission is prohibited.
