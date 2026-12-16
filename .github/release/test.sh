#!/usr/bin/env bash
# Exercise the deployment handoff against a disposable Git remote without credentials.
set -euo pipefail
cd "$(dirname "$0")"
tools=$PWD
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
git init -q --bare -b master "$tmp/origin.git"
git init -q -b master "$tmp/site"
cd "$tmp/site"
git config user.name "Release Test"
git config user.email "test@example.org"
git remote add origin "file://$tmp/origin.git"
mkdir -p .github/release
cp "$tools/release.mjs" .github/release/
ln -s "$tools/node_modules" .github/release/node_modules
# Retain the real analyzer and notes generator. No GitHub publishing in this fixture.
jq 'del(.plugins[] | select(. == "@semantic-release/github"))' "$tools/.releaserc.json" > .github/release/.releaserc.json
git commit -qm 'chore: baseline' --allow-empty
git tag v1.0.0

check_release() {
    local message=$1 tag=$2
    git commit -qm "$message" --allow-empty
    git push -q origin master --tags
    : > "$tmp/output"
    (
        cd .github/release
        env -i PATH="$PATH" HOME="$tmp" GITHUB_ACTIONS=true GITHUB_EVENT_NAME=push \
            GITHUB_REF=refs/heads/master GITHUB_SHA="$(git rev-parse HEAD)" \
            GITHUB_OUTPUT="$tmp/output" node release.mjs
    )
    grep -Fx "new_release_git_tag=$tag" "$tmp/output"
    if [[ -n "$tag" ]]; then
        grep -Fx 'new_release_published=true' "$tmp/output"
        git ls-remote --exit-code origin "refs/tags/$tag"
    else
        grep -Fx 'new_release_published=false' "$tmp/output"
    fi
}

check_release 'chore: no release' ''
check_release 'fix: patch site' v1.0.1
check_release 'docs(resume): update résumé' v1.0.2
check_release 'feat: new page' v1.1.0
check_release 'feat!: incompatible update' v2.0.0
