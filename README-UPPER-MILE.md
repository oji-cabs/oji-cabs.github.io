# Upper Mile by Naviget — Astro landing page
Route: https://naviget.in/upper-mile/

This is an additive update for the existing Naviget Astro project, after installation of Naviget-Luxury-21-Pages.zip. It uses the same DefaultLayout (original header/footer, existing meta/analytics integration). The only layout edit is an additional Upper Mile footer link next to Luxury Car Rental. It does not change index.astro, routing configuration, the 21 luxury pages, or any previously added images. CSS is scoped to the Upper Mile page.

## Preview on your computer
Download Upper-Mile-Astro.zip to Downloads. From a terminal:
```bash
cd ~/oji-cabs.github.io
unzip -o ~/Downloads/Upper-Mile-Astro.zip -d .
npm run dev -- --port 4330
```
Open http://localhost:4330/upper-mile/ in your browser. Leave the terminal open (Ctrl+C stops it). If Astro selects a different port, use the one it prints.

You can also open Upper-Mile-Preview.html by double-clicking it. This self-contained preview includes the earlier available luxury images, not any newer local edits. All vehicle and city detail links go to the Naviget website.

## File inventory
- src/pages/upper-mile.astro
- src/styles/upper-mile.css
- src/layouts/default.astro (only a footer link added vs. the last luxury ZIP; inspect diff if someone edited it after that release)
- public/images/upper-mile/hero.webp
- public/images/upper-mile/arrival.webp
- public/images/upper-mile/events.webp
- README-UPPER-MILE.md

This page imports the existing src/data/luxury.ts and src/data/luxury-images.json and uses the existing luxury images. It intentionally does not overwrite these. If those files are missing, install the previously created luxury page bundle first.

## Photo replacement
Keep the same filenames, format and aspect ratio when replacing photos (or update image dimensions and alt text to match the new photograph). All newly added photography is AI-generated/illustrative and should be replaced with verified photographs of your actual service and fleet when available.
- hero.webp (1536 × 1024) — black flagship sedan, uniformed chauffeur and a sandstone hotel entrance.
- arrival.webp (1200 × 800) — open passenger door with cognac leather seats, editorial crop.
- events.webp (1200 × 800) — executive sedan arriving at a heritage palace/luxury wedding venue, warm lanterns and understated flowers.
The existing airport placard and ten car pictures are referenced under public/images/luxury/ and stay untouched.

## Technical QA / SEO
Astro build completed (102 pages in the working repository). The page is included in the existing sitemap. One H1, distinct title and 155-character description, self-referencing canonical, existing OG/Twitter metadata, structured data (WebPage, Service, Brand, Organization, WebSite and BreadcrumbList), descriptive alt text, explicit image dimensions, lazy loading except hero, and internal links to existing fleet/service/city pages. All Upper Mile links and asset references checked against the local build; tab selection and keyboard navigation handlers checked. Actual browser layout and live deployment have not been tested in this environment. City, model, and service availability should be confirmed before reservations. Search rankings are not guaranteed.

## Publish only after preview and approval
```bash
# Stop the dev server with Ctrl+C first
npm run build
git diff -- src/layouts/default.astro
git status --short
git add src/pages/upper-mile.astro src/styles/upper-mile.css src/layouts/default.astro public/images/upper-mile/
git commit -m "Add Upper Mile luxury chauffeur landing page"
git push origin main
```
This scopes staging to Upper Mile, so other changed images remain untouched unless intentionally staged separately. Existing staged files (if any) should be reviewed before committing. Check GitHub Actions deployment then open the live route and request indexing in Google Search Console.
