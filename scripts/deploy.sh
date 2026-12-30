#!/usr/bin/env bash
# Build the static site and publish it to the `main` branch, which GitHub Pages serves
# (Settings → Pages → Deploy from a branch: main, / root). Source code lives on `dev`.
set -euo pipefail
cd "$(dirname "$0")/.."

SRC_SHA=$(git rev-parse --short HEAD)
SRC_BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ -n "$(git status --porcelain)" ]; then
  echo "Commit or stash your changes first." >&2
  exit 1
fi

rm -rf out && npm run build

WT=$(mktemp -d)
git fetch origin main
git worktree add --force "$WT" origin/main --detach
trap 'git worktree remove --force "$WT"' EXIT

# Replace everything on main with the fresh build, except staging/ (that's the
# unlisted preview build published separately by deploy-staging.sh).
find "$WT" -mindepth 1 -maxdepth 1 ! -name .git ! -name staging -exec rm -rf {} +
cp -R out/. "$WT"/

cd "$WT"
git add -A
if git diff --cached --quiet; then
  echo "Nothing to deploy: main already matches this build."
  exit 0
fi
git commit -q -m "Deploy site from $SRC_BRANCH@$SRC_SHA"
git push origin HEAD:main
echo "Deployed $SRC_BRANCH@$SRC_SHA to main."
