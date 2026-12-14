#!/bin/sh
set -eu
status=0
missing() {
    printf 'Missing %s. %s\n' "$1" "$2"
    status=1
}

if [ "$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || true)" != 24 ]; then
    missing "Node 24" "Switch to Node 24 and rerun npm ci."
else
    echo "Node $(node -v)"
fi

for tool in git npm latexmk pdflatex pdfinfo pdftotext pdffonts; do
    case "$tool" in
        git|npm) hint="Install $tool." ;;
        latexmk|pdflatex) hint="Install TeX Live with latexmk. See resume/README.md." ;;
        *) hint="Install Poppler. See resume/README.md." ;;
    esac
    if path=$(command -v "$tool"); then
        printf '%s %s\n' "$tool" "$path"
    else
        missing "$tool" "$hint"
    fi
done

for tool in next prek just; do
    if [ -x "node_modules/.bin/$tool" ]; then
        echo "Local $tool installed"
    else
        missing "local $tool" "Run npm ci."
    fi
done
exit "$status"
