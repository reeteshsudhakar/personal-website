#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export LC_ALL=C

fail() { echo "$1" >&2; exit 1; }

[[ -s build/main.log && -s build/main.pdf ]] || fail "Missing LaTeX output."
if grep -E 'Overfull \\[hv]box' build/main.log; then
    fail "Résumé content overflows the layout."
fi

command -v pdfinfo >/dev/null && command -v pdftotext >/dev/null && command -v pdffonts >/dev/null || fail "Install Poppler (brew install poppler on macOS)."
info=$(pdfinfo build/main.pdf)
grep -Eq '^Pages: +1$' <<<"$info" || fail "Expected exactly one page."
grep -Eq '^Page size: +612 x 792 pts' <<<"$info" || fail "Expected US Letter (612 x 792 pt)."
# A bitmap fallback may look fine while copying as control characters.
fonts=$(pdffonts build/main.pdf)
if grep -Eq ' no +[0-9]+ +[0-9]+ *$' <<<"$fonts"; then
    fail "Missing Unicode font mapping. Check the TeX font packages."
fi
text=$(pdftotext build/main.pdf - | tr -d '[:space:]')
[[ -n "$text" ]] || fail "The PDF has no extractable text."
echo "Verified one US Letter page with extractable text and no overfull boxes."
