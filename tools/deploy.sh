#!/bin/sh
# Build and publish dist/ to the gh-pages branch (GitHub Pages: Settings > Pages > Deploy from branch > gh-pages).
set -e
npm run build
tmp=$(mktemp -d)
cp -r dist/. "$tmp"/
cd "$tmp"
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
git push -f "$(cd - >/dev/null && git remote get-url origin)" gh-pages
