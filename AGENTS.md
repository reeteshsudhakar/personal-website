# Personal website

- Use Node 24 and npm. Run `npm ci` for a fresh checkout and `npm run doctor` to diagnose missing tools. Use `npm run just -- --list` for recipes without an interactive shell.
- Read [CONTRIBUTING.md](CONTRIBUTING.md) for commit scopes, checks and release behavior. Look for an existing tracking issue before opening a new one. Link PRs with `Closes #N` for completed work or `Refs #N` for partial work.
- Routes live in `app/`, reusable UI in `components/` and shared utilities in `lib/`. Keep generated Open Graph routes and `public/resume.pdf` out of Git.
- Run `npm run check` for site code. For UI changes, exercise the affected routes at desktop and phone widths. For LaTeX changes, run `npm run resume:check` and inspect the rendered page.
- Maintain skills and shared hook scripts in `.agents/`. Claude Code reads the same guidance through relative symlinks. When adding a skill, link its directory under `.claude/skills/`.
