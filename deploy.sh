#!/usr/bin/env bash
# Updates the website on the server: pulls the branch the server's checkout
# is on and rebuilds the container. The old container keeps serving until the
# new one is built, so a failed build changes nothing.
#
# Run by the GitHub Action (.github/workflows/deploy.yml) over SSH, with a
# key that may run nothing else, or by hand: /opt/sonomicro-website/deploy.sh
set -euo pipefail
cd "$(dirname "$0")"
echo "$(date -Is) deploying $(git rev-parse --abbrev-ref HEAD)"
git pull --ff-only --quiet
docker compose up -d --build
docker image prune -f > /dev/null
echo "$(date -Is) deployed $(git log --oneline -1)"
