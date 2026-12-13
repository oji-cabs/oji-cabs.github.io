NAVIGET LUXURY CHAUFFEUR PAGES — 21 STATIC ASTRO ROUTES
=====================================================

Install in the root of your existing Naviget repository (the folder containing package.json):
  unzip -o ~/Downloads/Naviget-Luxury-21-Pages.zip -d .
  npm run dev -- --port 4325

Open http://localhost:4325/luxury-car-rental/
Click the vehicle and city links to preview all pages. The existing homepage is NOT replaced.
The shared src/layouts/default.astro is included with exactly one additive Company footer link to Luxury Car Rental; original header, footer entries and scripts are retained. If Yash has changed that layout since the V5 homepage deployment, compare the diff before publishing so you keep his newer changes.

Before publishing, stop with Ctrl+C and run:
  npm run build
  git add src/pages/*-rental*.astro src/pages/blacklane-alternative-india.astro src/components/luxury/ src/data/luxury.ts src/data/luxury-images.json public/images/luxury/ src/layouts/default.astro
  git diff --cached --stat
  git commit -m "Add luxury chauffeur fleet and city landing pages"
  git push origin main

Wait for the GitHub Actions deployment to finish. The sitemap automatically includes the new routes.
Google Search Console: inspect /luxury-car-rental/, /toyota-innova-hycross-rental/, /blacklane-alternative-india/ and the city pages; submit the sitemap index if needed. Ranking cannot be guaranteed.

IMAGES
All new photos are illustrative placeholders, including representative interiors. Each car has its own exterior and -interior.webp file in public/images/luxury/. Replace them separately with real photos; the Hycross city pages deliberately share the Hycross photos. Keep same filenames; use WebP around 1200px wide, preferably same aspect ratio. For changed dimensions, update src/data/luxury-images.json; update alt text in src/data/luxury.ts when the photo's contents change. Placard photo is separately replaceable at placard-pickup.webp. Images are illustrative and captions clearly say so; confirm actual vehicle trim, seats and luggage capacity before guest bookings.
Image generation: built-in image generation used for contemporary Mercedes E-Class, S-Class, Maybach, V-Class, BMW 7 Series, Kia Carnival and MG M9, using the following common prompt: "Photorealistic editorial automotive catalog photograph, [model], full car centered in a front three-quarter view facing left, wheels fully visible, generous margins, pale warm-grey seamless architectural studio backdrop, landscape 16:9, soft natural daylight, no text overlay, no watermark, no people, no readable license plate." Interiors: representative executive sedan black leather rear seats, flagship sedan cream reclining-style seats, luxury MPV individual cream captain seats, Hycross-style dark brown second-row seats, in realistic editorial natural light. Placard: professionally dressed Indian chauffeur in white safari-style uniform, burgundy accents, airport arrivals hall, holding sign "GUEST NAME". Reused earlier approved illustrative C-Class, BMW 5 Series and Hycross images. All images encoded as WebP.

SEO / VALIDATION
101 total pages successfully built (80 prior, 21 new). Every new page has unique title/description, one H1, canonical, OG and Twitter metadata, valid JSON-LD syntax for Service, WebPage, WebSite, Organization and BreadcrumbList, meaningful internal links and verified image dimensions/alt text. All image paths resolve, lazy loading except hero, no additional production JS. No URL changes, no existing homepage or other SEO page replacements. No fictitious prices/reviews. Blacklane mention is descriptive, independent, and not an affiliation or guarantee of ranking.
Browser visual validation not available in this environment; local preview recommended.

ROUTES
/luxury-car-rental/ — Luxury Car Rental with Chauffeur in India | Naviget
/toyota-innova-hycross-rental/ — Toyota Innova Hycross Rental with Chauffeur | Naviget
/mercedes-maybach-rental/ — Mercedes-Maybach Rental with Chauffeur | Naviget
/mercedes-c-class-rental/ — Mercedes C-Class Rental with Chauffeur | Naviget
/mercedes-e-class-rental/ — Mercedes E-Class Rental with Chauffeur | Naviget
/mercedes-s-class-rental/ — Mercedes S-Class Rental with Chauffeur | Naviget
/bmw-5-series-rental/ — BMW 5 Series Rental with Chauffeur | Naviget
/bmw-7-series-rental/ — BMW 7 Series Rental with Chauffeur | Naviget
/kia-carnival-rental/ — Kia Carnival Rental with Chauffeur | Naviget
/mercedes-v-class-rental/ — Mercedes V-Class Rental with Chauffeur | Naviget
/mg-m9-rental/ — MG M9 Electric Luxury Car Rental with Chauffeur | Naviget
/luxury-car-rental-delhi/ — Luxury Car Rental in Delhi NCR with Driver | Naviget
/luxury-car-rental-mumbai/ — Luxury Car Rental in Mumbai with Driver | Naviget
/luxury-car-rental-bangalore/ — Luxury Car Rental in Bengaluru with Driver | Naviget
/luxury-car-rental-jaipur/ — Luxury Car Rental in Jaipur with Driver | Naviget
/luxury-car-rental-jodhpur/ — Luxury Car Rental in Jodhpur with Driver | Naviget
/innova-hycross-rental-delhi/ — Innova Hycross Rental in Delhi NCR with Driver | Naviget
/innova-hycross-rental-mumbai/ — Innova Hycross Rental in Mumbai with Driver | Naviget
/innova-hycross-rental-bangalore/ — Innova Hycross Rental in Bengaluru with Driver | Naviget
/innova-hycross-rental-hyderabad/ — Innova Hycross Rental in Hyderabad with Driver | Naviget
/blacklane-alternative-india/ — Blacklane Alternative in India | Luxury Chauffeur | Naviget
