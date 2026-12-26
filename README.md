# AI Armour website

Website for AI Armour (secure AI and business automation) (ABN 61 201 206 674, Sydney). Plain HTML and CSS served by GitHub Pages, with no build step.

Live at https://aiarmour.com.au (custom domain set by the `CNAME` file; aiarmour.au and aiarmour.net.au forward to it at the registrar). Contact email: hello@aiarmour.com.au.

## Pages

- `index.html`: home page (hero with animated delivery pipeline, services, process, reviews, contact)
- `services.html`: six service cards with mini flow diagrams, engagement types and FAQ
- `projects.html`: featured AI business assistant diagram, client work and engineering background as cards with mini flow diagrams
- `about.html`: background, experience and publications
- `achievements.html`: redirects to `about.html` so old links keep working

Shared styles are in `styles.css`. `site.js` handles the mobile menu and scroll animations.

## Adding a client review

In `index.html`, find the `ADD NEW CLIENT REVIEWS HERE` comment inside the `#reviews` section. Copy the template card, remove the comment markers and fill in the quote, name and the work delivered. Only publish reviews the client has agreed to share.

New cards go in the right-hand column. To make a review the large highlight card, move the `featured` class onto it and place it first inside `<div class="reviews">` (use one at a time).

## Adding a case study

In `projects.html`, copy an existing card (see the `ADD A CASE STUDY HERE` comment) once a client is happy to be named. Each diagram is a `.mini-flow` row of `.mf-node` items joined by `<i class="mf-link"></i>`.

## Cache busting

`styles.css` and `site.js` are linked with a `?v=N` query string. Bump the number on every page when you change either file so visitors don't get a stale cached copy.

## Brand

- **Logo mark:** `assets/logo-mark.svg`, an AI core (white hexagon) protected by six gradient armour plates. It is inlined in the header and footer; each inline copy uses its own gradient id.
- **Favicon / app icon:** `favicon.svg` (mark on a dark rounded tile) and `assets/apple-touch-icon.png` (180×180).
- **Colours:** background `#07080c`, gradient royal blue `#2b59ff` → cyan `#22d3ee` → light green `#86efac` → green `#22c55e`, accent green `#4ade80`. The logo core is white.
- **Type:** Geist (headings and body) and Geist Mono (labels). In the wordmark, "AI" is set in Geist Mono with the gradient so the capital I has bars and never reads as "AL".
- **Voice:** the site speaks as AI Armour ("AI Armour", "we", "our"), never "I" or "my". Use Daniel's name only for the founder, his career history and in client quotes. Write for business owners: plain words, no technical acronyms.
- Keep AI wording vendor-neutral: say "AI agents", or list ChatGPT, Claude and Gemini together.
