#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

# The CLI deployment already has a validated PDF. Native Vercel builds
# start from a Git checkout and only have the Next.js build cache.
if [[ ${1:-} == site ]]; then
    if [[ ${GITHUB_ACTIONS:-} == true && -s ../public/resume.pdf ]]; then
        exit 0
    fi
    if [[ ${VERCEL:-} == 1 ]]; then
        key=$(find . -type f \( -name '*.tex' -o -name '*.cls' -o -name '*.sty' -o -name '*.sh' \) \
            -print0 | sort -z | xargs -0 sha256sum | sha256sum | cut -d' ' -f1)
        cache="../.next/cache/resume/$key.pdf"
        if [[ ! -s "$cache" ]]; then
            bash build-linux.sh
            mkdir -p ../.next/cache/resume
            cp build/main.pdf "$cache"
        fi
        cp "$cache" ../public/resume.pdf
        exit 0
    fi
fi

if ! command -v latexmk >/dev/null; then
    echo "Install TeX Live with latexmk or see resume/README.md for setup." >&2
    exit 1
fi

mkdir -p build
args=(-pdf -halt-on-error -interaction=nonstopmode -outdir=build)
if [[ ${1:-} == watch ]]; then
    # $success_cmd is a Perl variable evaluated by latexmk.
    # shellcheck disable=SC2016
    exec latexmk "${args[@]}" -pvc -view=none -e '$success_cmd = "cp build/main.pdf ../public/resume.pdf";' main.tex
fi

latexmk "${args[@]}" main.tex
cp build/main.pdf ../public/resume.pdf
