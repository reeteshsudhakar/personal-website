---
name: site-resume
description: Edit, verify or troubleshoot this site's LaTeX résumé, generated PDF and responsive preview.
---

Start with `resume/README.md`. Contact details live in `resume/main.tex`, entries in `resume/sections/` and layout in `resume/resume.cls`. Keep personal notes out of these public sources.

Run `npm run resume:check` after edits. If it fails, inspect `resume/build/main.log` for layout overflow or missing fonts. Preserve one US Letter page with selectable text. Inspect the resulting PDF for line breaks and working links.

For viewer changes, resize the same open `/resume` page from desktop to 402px and back. Verify the full width stays visible, links align with text, and Open PDF and Download use `/resume.pdf`.

For publishing issues, distinguish the optional CI review artifact from the PDF staged by each deployment. A content-only squash title using `docs(resume)` triggers a patch release.
