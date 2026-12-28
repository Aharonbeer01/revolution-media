# Rebuilt pages (v2)

The rebuilt pages come from the approved mockup in `design/mockup.html`.
Pages being rebuilt live in `src/app/(v2)`; pages not yet rebuilt stay in
`src/app/(classic)` with the old design. Both groups have their own root
layout and share analytics, fonts and site schema through `src/lib/root-shell.tsx`.

## How a page is made

1. `capture.py` opens the mockup in headless Chrome, once per page, and saves
   the finished HTML of the header, the page and the footer.
2. `build.py` turns that into what the site serves:
   - `src/v2/fragments/*.ts`: the page HTML, rendered on the server
   - `src/v2/site.css`: the mockup styles (bundled and minified by Next)
   - `public/v2/site.js`: the mockup interactions, changed to use real URLs
   - `public/v2/arts.json`: article text for site search, loaded only when search opens
   - `src/v2/routes.json`: every mockup page key and its real URL
3. `src/app/(v2)/.../page.tsx` renders a fragment with `<View>` and its own
   metadata and schema.

## Updating after a mockup change

Run on a Mac with Google Chrome, from a folder outside the repo:

    python3 -I scripts/v2/capture.py design/mockup.html cap home packages
    python3 -I scripts/v2/build.py design/mockup.html cap design/rma-icon-gold.png .

Then `npm run build` and check the pages. Do not edit the generated files by hand.

## Changes from the mockup (from the build brief)

- No custom cursor ring, paper grain, live "paid since midnight" ticker or page curtain;
  pages open with a plain fade. The pinned guest journey is shorter.
- Links point at real URLs, never `#views`.
- WhatsApp buttons open WhatsApp; the "Refer a business" box was removed in December 2026.
- Edited by hand since the last build, and not in the mockup: the footer business details,
  the homepage location line, the contact address, the author view, the full article list on
  /blog, the hero film and the calculator platforms. Put these in the mockup and build.py
  before running build.py again, or they will be lost.
- Forms show a preview notice and send nothing until the inbox is confirmed.

## Hand-picked guides

`src/v2/guide-picks.json` chooses the homepage "From the blog" posts and the guides on each service page. The server fills them in from Sanity and site.js leaves them alone. Reading paths live in both `src/v2/blog-data.json` and `PATHS` in site.js; change them together.

`scripts/seo/phase-2-links.json` records the internal links added to post bodies on 28 December 2026, published to Sanity with `publish-phase-2-links.mjs`.

`retired` in `guide-picks.json` lists posts merged into another one: they are redirected in `next.config.ts` and left out of every list.
