NAVIGET HOMEPAGE V5 — ASTRO UPDATE

This ZIP is an update for the existing Naviget Astro repository (V3/V4 homepage assets already installed).
It contains ONLY the updated src/pages/index.astro and 3 new WebP vehicle images.
The original shared DefaultLayout, HeaderLayout, footer, site configuration, analytics, Search Console verification, robots route, sitemap and existing SEO pages are intentionally untouched.
Existing homepage images in public/images/homepage-concierge/ are NOT overwritten.

Install locally:
1. Open your website repository folder (the one containing package.json and src/pages).
2. Confirm with: pwd; ls package.json src/pages/index.astro
3. Extract: unzip -o ~/Downloads/Naviget-Homepage-V5.zip -d .
4. Start locally: npm run dev
5. Open the Local URL shown by Astro (normally http://localhost:4321/).

If the 14 original homepage images are not yet installed, extract the previous homepage package first, then this V5 update.
New images are illustrative placeholders. For the concierge image, replace public/images/homepage-concierge/whatsapp-concierge.webp; use artwork trimmed at its bottom edge. The CSS anchors its image box flush to the black section bottom. Update alt text and dimensions if the replacement's subject or aspect ratio changes.
Review changes with git status; npm run build before deciding to publish.

Tested in the existing Astro repo: 80 pages built successfully; one H1, unchanged title/description/canonical; sitemap identical; 17 homepage images have descriptive alt text and correct dimensions; all previous internal and external links retained; no missing local links or anchors. Browser visual testing not performed in this environment.
