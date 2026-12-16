# [My Website](https://www.reeteshsudhakar.com)

This is my personal website! I built it using Next.js, Shadcn, and Tailwind CSS.

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for commit conventions, CI/release workflow, and push guardrails.

[Changelog](https://github.com/reeteshsudhakar/personal-website/releases)

## Quickstart

Use Node 24 and npm. The dev server and production build also compile the résumé, so [install TeX Live with latexmk](resume/README.md) first. Poppler is needed for PDF validation.

```sh
npm ci
npm run doctor
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run doctor` even before installation to find missing tools. It reports missing PDF tools too, so you can still run `npm run check` for site code on a machine without TeX.

### Project commands

`npm ci` installs the locked versions of just and prek and registers the Git hooks. No global just installation is required. List recipes with `npm run just` or run one with `npm run just -- check`.

| Task | With just | With npm |
| --- | --- | --- |
| Install dependencies and hooks | `just setup` if just is already available | `npm ci` |
| Diagnose setup | `just doctor` | `npm run doctor` |
| Start development | `just dev` | `npm run dev` |
| Typecheck and lint | `just check` | `npm run check` |
| Format TypeScript | `just format` | `npm run prettier:write` |
| Build the site | `just build` | `npm run build` |
| Build and validate the PDF | `just resume` | `npm run resume:check` |
| Watch LaTeX edits | `just resume-watch` | `npm run resume:watch` |

### Optional shell integration

With [direnv configured for your shell](https://direnv.net/docs/hook.html), review [`.envrc`](.envrc) and run `direnv allow` once from the repository root. Entering the directory puts the project's `just` and `prek` on your path. Leaving restores your previous path. The file does not install packages or load secrets.

### Coding agents

[AGENTS.md](AGENTS.md) is the shared guide for Codex and Claude Code. Codex discovers [skills](.agents/skills) directly. Claude Code uses relative symlinks for `CLAUDE.md` and each skill. Use a checkout that preserves symlinks.

- [site-resume](.agents/skills/site-resume/SKILL.md) covers editing, validating and previewing the résumé.
- [social-previews](.agents/skills/social-previews/SKILL.md) covers route metadata and generated link cards.

Both clients register the same [SessionStart check](.agents/hooks/session-start.sh). When project hooks are trusted and enabled, it reports missing dependencies without changing the checkout. Agents can run the npm commands directly without direnv.

## Résumé

The [LaTeX source and editing guide](resume/README.md) cover local setup, preview and publishing. Local `npm run dev` and `npm run build` use TeX Live and latexmk to generate `public/resume.pdf`.

## CI/CD

This repo uses GitHub Actions + Vercel CLI for CI/CD:

- `CI` (`.github/workflows/ci.yml`): runs typecheck, lint and repository checks. Changes to résumé inputs also trigger PDF validation and artifact upload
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
