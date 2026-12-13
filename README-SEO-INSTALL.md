# Naviget: 70 interconnected SEO pages (50 original + 20 new)

Use this ZIP instead of the previous 50-page ZIP. It includes all 70 route files, the shared SEO page component, the complete content data, 70 replaceable images, a shared layout/sitemap patch, and a page inventory. Your existing homepage, founding-50, BYD page and other existing pages are not replaced. No publishing has been performed.

## Install in your actual Naviget website folder

1. Download the ZIP to Downloads, open Terminal in the directory containing package.json, src, public and .git.
2. Check your current branch and local edits:
   git status
   git branch --show-current
   git pull --ff-only origin main

   Back up any changes you made to the first 50 SEO pages before overwriting the shared content file. Do not stage unrelated changes.
3. Enable Git LFS (public/** is tracked with Git LFS):
   git lfs install
4. Extract the package at the ROOT of your site repository (not inside src/pages).

   If you have not replaced the previous placeholder images:
   unzip -o ~/Downloads/Naviget-70-SEO-Pages.zip -d .

   If you already replaced any images from the first 50, preserve existing files:
   unzip -o ~/Downloads/Naviget-70-SEO-Pages.zip -d . -x 'public/images/seo/*'
   unzip -n ~/Downloads/Naviget-70-SEO-Pages.zip -d . 'public/images/seo/*'

   You may also use your file manager to merge src and public into the website root, preserving any custom images. If you changed image alt/caption/dimensions or page content, reapply your edits in src/data/seo-pages.ts after extraction.
5. If you did NOT apply the shared-layout patch from the previous 50-page ZIP, run:
   git apply --check naviget-seo-shared-layout.patch && git apply naviget-seo-shared-layout.patch

   If it was already applied, skip step 5. If the check fails, inspect the existing layout/config rather than forcing the patch.
   The patch uses the existing header/footer, corrects per-page metadata and sitemap domain, and links the four SEO hubs and BYD page from the shared footer.
6. Preview:
   npm run dev
   Open http://localhost:4321/places-to-visit-within-5-hours-from-delhi/
   Open http://localhost:4321/weekend-getaways-from-hyderabad/
   Open http://localhost:4321/premium-chauffeur-ev-cab-delhi/
   Open http://localhost:4321/travel-guides/
   Press Ctrl+C to stop.
7. Build:
   npm run build
   Expected: 80 pages (original 10 + 70 SEO pages, unless you have since added pages).

## Publish only if satisfied

   git add src/pages src/components/seo src/data/seo-pages.ts public/images/seo astro.config.mjs src/layouts/default.astro src/layouts/header.astro
   git diff --cached --stat
   git commit -m "Add 70 interlinked Naviget service and editorial travel pages"
   git push origin main

Review the staged files before committing. Do not include unrelated edits, dependency files or these installation docs. Check GitHub Actions before opening the live routes. Use the sitemap after deployment: https://naviget.in/sitemap-index.xml

## Content and images
- Edit the content, metadata, questions, internal links, road trip comparison tables and image information in src/data/seo-pages.ts.
- The independent WebP files in public/images/seo/ are placeholders based on existing Naviget brand illustrations, not destination photos. Replace them with your own accurate images, preserving the path or updating image.src. Update the alt text, caption and dimensions to match the real photograph.
- Distances and journey times are approximate non-live planning ranges from the general departure city. Confirm current routes, access, rules and operating hours. Confirm the actual fleet, fare, operating terms and coverage before publication. Do not promise fixed trip times or specific vehicle availability.
- The 20 editorial additions focus on trip ideas and chauffeur services: 5 weekend city guides, 5 short road-trip lists, 5 city chauffeur landing pages and 5 individual destination guides. These interlink with the existing route, airport, EV and itinerary pages. The comparison tables link to detailed sections and relevant booking pages.
- PAGE-INVENTORY.csv lists the URL, metadata, image path, alt and batch for all pages.

## SEO validation
All 70 SEO routes built successfully on the repo baseline (commit 32950c2). Verified unique titles, meta descriptions, canonicals, Open Graph metadata, one H1, valid images and descriptive alt text, sitemap inclusion, valid JSON-LD, 1,411 internal links in page content, working internal anchors, 233 FAQ items, 10 destination comparison tables, and hub reachability for all pages. This is not a guarantee of rankings or indexing. Publishing useful original photos, verifying distances, and reviewing service offerings can improve the pages further.
