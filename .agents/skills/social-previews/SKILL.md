---
name: social-previews
description: Add or debug social preview images and metadata for website routes, including link previews in messages.
---

Inspect `scripts/social-previews.mjs` for route eligibility and `lib/social-preview.tsx` for artwork and defaults. Give a static page a metadata title. For a client page use its server layout. A page title takes precedence over its layout.

Run `npm run typecheck` to regenerate routes. Restart the dev server after adding or moving a route. Read the rendered page's og:image URL and verify that it returns an image with the intended title and artwork. Check a neighboring route when changing shared defaults.

Generated `opengraph-image.tsx` files are ignored and can be replaced on the next build. Use a route-local `opengraph-image.jpg` for custom artwork. Dynamic paths and generateMetadata need separate handling.
