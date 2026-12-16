# Contributing

## Local checks

Run `npm ci` to install [prek](https://prek.j178.dev/) and register the hooks. This replaces the old Husky path. If you manage a custom Git hooks directory, the installer leaves it alone.

- On commit, prek checks staged files for conflict markers, secrets and files over 4 MiB. It runs ESLint, Prettier, Stylelint, ShellCheck and actionlint on matching files. Review and stage any automatic fixes before retrying.
- Changes to résumé sources or build scripts run `npm run resume:check`. See [local TeX and Poppler setup](resume/README.md).
- Before pushing, prek checks the branch and runs `npm run typecheck`.

Run `npx prek run` to check staged files manually. The first run downloads hook tools.

### TypeScript compatibility

Use `npm run typecheck` to run TypeScript 7. Both compiler packages expose `tsc`, so this script selects the pinned `typescript-cli` alias explicitly. ESLint, Next.js and the social preview generator still use the TypeScript 6 compiler API. Remove the alias once those tools can use TypeScript 7 directly.

## Commit Messages

This repository uses [Conventional Commits](https://www.conventionalcommits.org/), validated by `commitlint` in a prek `commit-msg` hook.

Supported format:

- `type: subject`
- `type(scope): subject`

Examples:

- `fix: handle null payload in parser`
- `chore(tools): clean up shared hook usage`
- `refactor(tools/url): simplify query sync logic`

Common supported types include:

- `feat`, `fix`, `chore`, `refactor`, `docs`, `style`, `test`, `build`, `ci`, `perf`, `revert`

## Release Rules

Pushes to `master` run [semantic-release core](.github/release/) with the GitHub plugin. The release job installs its own locked dependencies on Node 26. The website and its checks use Node 24.

- `feat` -> minor version bump
- `fix` and `perf` -> patch version bump
- `feat!` or `BREAKING CHANGE:` -> major version bump
- `docs(resume)` -> patch version bump for [résumé updates](resume/README.md). Use this scope in the squash commit title.
- Other types are valid for commit clarity but usually do not trigger a release unless marked as breaking
- Releases are published as Git tags + GitHub Releases.

## CI and Merge Flow

`vercel.json` disables automatic Vercel Git deployments on `master` only. Other branches retain native previews. Production uses the tagged builds below so a merge without a release preserves the deployed version badge.

- `CI` workflow (`.github/workflows/ci.yml`) runs on pull requests.
- `Release` workflow (`.github/workflows/release.yml`) runs on pushes to `master`, publishes semantic releases, and deploys production to Vercel when a new release is published.
- `Vercel Preview` workflow (`.github/workflows/vercel-preview.yml`) deploys PR previews and records GitHub deployment status.
  - It runs for non-draft PRs from this repository and skips forks and Dependabot PRs because it requires Actions secrets. Dependabot still runs CI and the native Vercel integration.
- `Vercel Production` workflow (`.github/workflows/vercel-production.yml`) is a manual fallback deploy by release tag (`workflow_dispatch`).
- Both Vercel workflows also create GitHub Deployment records so deployments appear in the repository Deployments tab.
- Vercel workflows set `NEXT_PUBLIC_APP_VERSION` from Git metadata (PR/SHA for previews, release tag for production), so `package.json` version is not the deployment source of truth.

Required repository secrets for Vercel workflows:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

## Push Guardrails

A prek `pre-push` hook blocks direct pushes from the local `master` branch.
