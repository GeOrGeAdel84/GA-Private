#!/usr/bin/env bash
# One kick, and only when there is something to kick for.
#
# Reads the render documents, and if any request is queued, pushes a single commit under
# devops/render-worker/ so the render workflow starts and claims it. If nothing is queued it exits
# without a commit, so running it on a timer is free and quiet.
#
#   GA_TOKEN_FILE=/path/to/token bash tools/kick-if-queued.sh
#
# The token needs contents: write on this repo. Nothing else is required: no clone, no checkout,
# no working directory - the script makes its own.
set -euo pipefail
exec python3 "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/kick-if-queued.py" "$@"
