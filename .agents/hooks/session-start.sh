#!/bin/sh
# Keep healthy sessions quiet. SessionStart reads JSON on stdout.
set -eu
cd "$(git rev-parse --show-toplevel)"
if [ ! -x node_modules/.bin/next ] || [ ! -x node_modules/.bin/just ]; then
    echo '{"hookSpecificOutput":{"hookEventName":"SessionStart","additionalContext":"Local dependencies are incomplete. Use Node 24 and npm ci before running site commands. Run npm run doctor to check prerequisites."}}'
fi
