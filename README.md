# dalmouiee.github.io

Website for Daniel Al Mouiee, AI & Business Automation Engineer. Plain HTML and CSS served by GitHub Pages, with no build step.

## Pages

- `index.html`: home page (hero with animated workflow, services, process, reviews, contact)
- `services.html`: detailed services, engagement types and FAQ
- `projects.html`: selected client work, engineering background and open source
- `about.html`: background, experience and publications
- `achievements.html`: redirects to `about.html` so old links keep working

Shared styles are in `styles.css`. `site.js` handles the mobile menu and scroll animations.

## Adding a client review

In `index.html`, find the `ADD NEW CLIENT REVIEWS HERE` comment inside the `#reviews` section. Copy the template card, remove the comment markers and fill in the quote, name and the work delivered. Only publish reviews the client has agreed to share.

New cards go in the right-hand column. To make a review the large highlight card, move the `featured` class onto it and place it first inside `<div class="reviews">` (use one at a time).

## Adding a case study

In `projects.html`, use the `ADD A CASE STUDY HERE` template once a client is happy to be named.

## Cache busting

`styles.css` and `site.js` are linked with a `?v=N` query string. Bump the number on every page when you change either file so visitors don't get a stale cached copy.
