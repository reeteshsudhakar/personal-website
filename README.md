# [My Website](https://www.reeteshsudhakar.com)

This is my personal website! I built it using Next.js, Shadcn, and Tailwind CSS.

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for commit conventions, CI/release workflow, and push guardrails.

## Résumé

The [LaTeX source and editing guide](resume/README.md) cover local setup, preview and publishing. Local `npm run dev` and `npm run build` use TeX Live and latexmk to generate `public/resume.pdf`.

## CI/CD

This repo uses GitHub Actions + Vercel CLI for CI/CD:

- `CI` (`.github/workflows/ci.yml`): runs typecheck and lint, validates the résumé and uploads the PDF for review
- `Release` (`.github/workflows/release.yml`): runs on pushes to `master`, publishes semantic releases (`vX.Y.Z`) from Conventional Commits, and deploys production to Vercel when a new release is published
- `Vercel Preview` (`.github/workflows/vercel-preview.yml`): deploys preview environments for PRs and records deployment status in GitHub
- `Vercel Production` (`.github/workflows/vercel-production.yml`): manual fallback production deploy by release tag (`workflow_dispatch`)
- App version is injected at build time via `NEXT_PUBLIC_APP_VERSION` from Git metadata (PR/SHA for previews, release tag for production), not from `package.json`

Required GitHub Actions secrets for Vercel workflows:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

## Photography

[Panorama Chicago](https://commons.wikimedia.org/wiki/File:Panorama_Chicago.jpg) by Bladerunner2019 ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)) shows the skyline from Lake Michigan. It appears in the About section and social previews.

## Social previews

Export `const metadata` with a title in a static route’s page or same-directory layout. The page takes precedence. For client pages, put metadata in the server layout. The normal dev, build and typecheck commands generate Next.js image routes automatically. Restart the dev server after adding or moving a route.

The homepage uses the portrait. Other titled pages use the desk illustration unless their URL has a background override in `lib/social-preview.tsx`. For custom artwork, add an `opengraph-image.jpg` alongside the page. Generated `opengraph-image.tsx` files are ignored by Git. Dynamic segments and `generateMetadata` are outside this generator’s scope.
