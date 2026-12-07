#!/bin/sh
# Build Bakul 9 and A Wave into one static site and publish it on the
# repo's gh-pages branch (GitHub Pages):
#   <site>/          index of the apps
#   <site>/awave/    A Wave
#   <site>/bakul9/   Bakul 9
# SITE is the path the site is served from: /<repo> on <owner>.github.io.
# NO_PUSH=1 builds without publishing; OUT sets the build folder.
set -e
cd "$(dirname "$0")/.."
SITE=${SITE:-/djisamsoe}
OUT=${OUT:-$(mktemp -d)}
for app in awave bakul9; do
  BASE="$SITE/$app/" npm exec -w "apps/$app" -- vite build --outDir "$OUT/$app" --emptyOutDir
done
cp scripts/pages/index.html scripts/pages/404.html "$OUT/"
touch "$OUT/.nojekyll"
# NO_PUSH=1: build only (to check the site locally first).
if [ -n "$NO_PUSH" ]; then echo "Built in $OUT"; exit 0; fi
REMOTE=$(git remote get-url origin)
cd "$OUT"
git init -q -b gh-pages
git add -A
git -c user.name="$(git -C "$OLDPWD" config user.name)" -c user.email="$(git -C "$OLDPWD" config user.email)" commit -q -m "Publish Bakul 9 and A Wave"
git push -q -f "$REMOTE" gh-pages
echo "Published from $OUT"
