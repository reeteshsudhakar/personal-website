#!/usr/bin/env bash
# Run from resume/ on GitHub-hosted Linux and native Vercel builds.
set -euo pipefail

version=v2026.12.04
checksum=4623bb08cc7f7e591005d057f926d88b037bc8693222eb577140122a5a6058ea
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
archive="$work/tex.tar.xz"
curl --fail --silent --show-error --location --retry 3 \
    "https://github.com/rstudio/tinytex-releases/releases/download/$version/TinyTeX-linux-x86_64-$version.tar.xz" \
    -o "$archive"
echo "$checksum  $archive" | sha256sum --check
tar -xJf "$archive" -C "$work"
export PATH="$work/.TinyTeX/bin/x86_64-linux:$PATH"

mkdir -p build
# Resolve PDF links and bookmarks on the second pass.
for pass in 1 2; do
    pdflatex -no-shell-escape -interaction=nonstopmode -halt-on-error -output-directory=build main.tex
done
