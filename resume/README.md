# Editing the résumé

Edit contact details in [main.tex](main.tex), individual entries in [sections](sections/), and layout in [resume.cls](resume.cls). Both the source and the published PDF are public. Keep private notes out of the source.

## Local setup

Install TeX Live with pdfLaTeX and latexmk. Validation also uses Poppler for `pdfinfo` and `pdftotext`. On macOS, MacTeX includes the TeX dependencies. Install Poppler with `brew install poppler`. On Ubuntu, install `latexmk texlive-latex-extra cm-super poppler-utils`.

Run these commands from the repository root.

| Command | Result |
| --- | --- |
| `npm run resume:build` | Compile the PDF and copy it to `public/resume.pdf`. |
| `npm run resume:watch` | Rebuild and update the website copy on save. Stop with Ctrl+C. |
| `npm run resume:check` | Build and check for one US Letter page, extractable text and overfull boxes. |

To edit in VS Code, install the recommended LaTeX Workshop extension, open `resume/main.tex` and run **LaTeX Workshop: View LaTeX PDF file**. Saving a section updates the editor preview in `resume/build/`. Use the watch command for live website edits, or run the build command once after editing.

The website serves the file at `/resume.pdf` and embeds it at `/resume`. Starting the dev server or building locally refreshes the PDF. Only source files belong in Git.

## Publishing

The standalone CI job runs only for changes to LaTeX sources, résumé scripts or the shared build action. Deployments always prepare the PDF, even when the standalone job skips.

Use a PR title like `docs(resume): update work experience`. Review the **resume** artifact on the CI run, check line breaks and links, and keep the same conventional title when squashing. A merge to `master` with that title triggers a patch release and production deployment. Other documentation scopes retain the normal release rules.

Native Vercel Git builds compile with a checksum-pinned TinyTeX distribution on Linux x86-64 and reuse unchanged PDFs from the Next.js build cache.

The shared GitHub action restores the PDF and log using an exact key for the same TinyTeX release, LaTeX sources and build scripts. On a miss it compiles from the checked-out revision. Every run validates the output before deployment. Preview and production builds use the same action. Older release tags with a tracked PDF can still be deployed manually.
