#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

# Vercel receives the PDF from the composite action, including on cache hits.
if [[ ${1:-} == site && -s ../public/resume.pdf ]] && [[ ${GITHUB_ACTIONS:-} == true ]]; then
    exit 0
fi

if ! command -v latexmk >/dev/null; then
    echo "Install TeX Live with latexmk or see resume/README.md for setup." >&2
    exit 1
fi

mkdir -p build
args=(-pdf -halt-on-error -interaction=nonstopmode -outdir=build)
if [[ ${1:-} == watch ]]; then
    exec latexmk "${args[@]}" -pvc -view=none -e '$success_cmd = "cp build/main.pdf ../public/resume.pdf";' main.tex
fi

latexmk "${args[@]}" main.tex
cp build/main.pdf ../public/resume.pdf
