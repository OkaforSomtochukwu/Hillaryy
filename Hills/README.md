# Portfolio site (vanilla HTML/CSS/JS)

## Structure
- index.html, archive.html, about.html, contact.html: the four public pages. admin.html: upload page for the film owner (not linked in the menu; share its URL privately).
- css/styles.css: all styling. Colours are the variables at the top (--acc is the accent).
- js/config.js: ALL text, links, images and film data. Edit this file for 95% of changes.
- js/common.js: header, footer, film loading, video popup. js/home|archive|about|contact|admin.js: one per page.
- assets/images/: put every image here. assets/videos/: optional local .mp4 files.
- supabase/setup.sql: database and storage setup for the upload page.

## Where to change images (all in js/config.js, files live in assets/images/)
| File | Used on |
|---|---|
| portrait.jpg | Home hero portrait (SITE.hero.portrait.image) |
| still-1..4.jpg | Home "Featured stills" (SITE.stills.items) |
| dossier-1..4.jpg | Home "Technical dossier" tabs (SITE.dossier.items) |
| film-1..9.jpg | Archive grid + Home works (FILMS) |
| bench-1..3.jpg | Archive "Frame benchmarks" (ARCHIVE.benchmarks.items) |
| director.jpg | About page portrait (ABOUT.image) |
| studio.jpg | Contact page studio photo (CONTACT.studio.image) |
Links: every `href` in config.js (socials, SITE.email, watch links). Videos: set `video` on a film to a YouTube/Vimeo link or an .mp4 path.

## Making the upload page work (one-time, about 10 minutes)
1. Create a free project at supabase.com.
2. SQL Editor: paste supabase/setup.sql and run it.
3. Authentication > Users > Add user (email + password). This is the owner's login. Then Authentication > Providers > Email: turn OFF "Allow new users to sign up".
4. Project Settings > API: copy the Project URL and the anon public key into SITE.supabase in js/config.js.
5. Deploy the folder (Netlify Drop, Cloudflare Pages, GitHub Pages). Open /admin.html, sign in, upload.
Free plan limit is 50 MB per file, so for full-length films paste a YouTube or Vimeo link instead.
Once real films are uploaded, set `const FILMS = [];` in config.js to remove the sample entries.
