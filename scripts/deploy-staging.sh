#!/usr/bin/env bash
# Build the current `dev` branch and publish it to the `main` branch under /staging/,
# alongside (not replacing) the live site. GitHub Pages serves `main` at thefigcrew.com,
# so the result is reachable at https://thefigcrew.com/staging/ — not linked from
# anywhere on the live site, and blocked from crawling/indexing (robots.txt + a
# noindex meta tag stamped into every page below). It is a preview link, not a secret:
# anyone with the URL can open it.
#
# Usage: bash scripts/deploy-staging.sh
set -euo pipefail
cd "$(dirname "$0")/.."

SRC_SHA=$(git rev-parse --short HEAD)
SRC_BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ -n "$(git status --porcelain)" ]; then
  echo "Commit or stash your changes first." >&2
  exit 1
fi

rm -rf out && STAGING_BASE_PATH=/staging npm run build

# Force noindex,nofollow into every page of the staging build, belt-and-braces alongside
# robots.txt (which already disallows /staging/ for every listed crawler). The production
# build already emits a robots meta tag (normally "index, follow") — overwrite it rather
# than adding a second, conflicting one.
find out -name "*.html" -print0 | xargs -0 sed -i \
  -e 's#<meta name="robots" content="[^"]*"/\{0,1\}>#<meta name="robots" content="noindex, nofollow">#g'

WT=$(mktemp -d)
git fetch origin main
git worktree add --force "$WT" origin/main --detach
trap 'git worktree remove --force "$WT"' EXIT

# Replace ONLY the staging/ subfolder on main. Everything else (the live site) is untouched.
rm -rf "$WT/staging"
mkdir -p "$WT/staging"
cp -R out/. "$WT/staging/"

cd "$WT"
git add staging
if git diff --cached --quiet; then
  echo "Nothing to deploy: staging already matches this build."
  exit 0
fi
git commit -q -m "Deploy staging from $SRC_BRANCH@$SRC_SHA"
git push origin HEAD:main
echo "Deployed $SRC_BRANCH@$SRC_SHA to staging."
echo "Staging link: https://thefigcrew.com/staging/"
