# Naviget — Concierge Homepage Update

This replacement homepage uses the supplied concierge-centered design with the existing Astro DefaultLayout (shared header, footer and SEO head). Tested against commit 6454b0d (70 SEO landing pages and travel guides). The build generated 80 pages.

## Install locally
Open a terminal at the website repository root (the folder containing package.json, src and public). Back up any uncommitted edits to src/pages/index.astro first.

```bash
git pull --ff-only origin main
unzip -o ~/Downloads/Naviget-Concierge-Homepage-Update.zip -d .
npm run dev
```

Open http://localhost:4321/ (or the URL shown by Astro). If dependencies are absent, run npm install first. Stop the preview with Ctrl+C.

## Publish when satisfied
The repository uses Git LFS for public assets. Use the existing repository's Git LFS setup (install Git LFS if `git lfs version` fails).

```bash
git lfs install
npm run build
git add src/pages/index.astro public/images/homepage-concierge/
git commit -m "Update Naviget concierge homepage"
git push origin main
```

The existing deployment workflow handles publication. Do not use git add .; it may stage other local edits.

## Contents
- src/pages/index.astro: updated homepage; shared layout files unchanged.
- public/images/homepage-concierge/: 14 optimized WebP images from the supplied reference and an existing Windsor vehicle image.
- Existing SEO landing pages, site navigation, footer, and other assets are not replaced.

Photos inherited from the supplied design are illustrative. Replace them with actual Naviget fleet and chauffeur imagery when available, preserving filenames and updating alt text and dimensions if necessary. Kolkata's chauffeur link opens WhatsApp because there is no standalone Kolkata chauffeur page in the inspected repository.
