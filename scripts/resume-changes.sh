#!/bin/sh
set -eu

# Manual runs and unavailable push bases should validate conservatively.
if [ -n "${BASE_SHA:-}" ] && git rev-parse --verify --quiet "$BASE_SHA^{commit}" >/dev/null &&
    git diff --quiet "$BASE_SHA" HEAD -- 'resume/*.tex' 'resume/*.cls' 'resume/*.sty' 'resume/*.sh' '.github/actions/build-resume/'; then
    echo "resume=false"
else
    echo "resume=true"
fi
