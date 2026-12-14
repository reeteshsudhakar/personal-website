#!/bin/sh
set -eu

if [ -n "${CI:-}" ] || [ -n "${VERCEL:-}" ] || [ ! -e .git ]; then
    exit 0
fi

# Migrate only the hook path set by this repository's previous Husky setup.
if [ "$(git config --local --get core.hooksPath)" = ".husky/_" ]; then
    git config --local --unset core.hooksPath
fi
if git config --get core.hooksPath >/dev/null; then
    echo "Custom core.hooksPath detected. Skipping prek installation."
    exit 0
fi
prek install --hook-command node_modules/.bin/prek
