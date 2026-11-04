#!/usr/bin/env bash
# Start System Design Canvas (API + web UI) on one port.
#   ./start.sh                      -> http://127.0.0.1:8787
#   PORT=9000 ./start.sh            -> custom port
#   ANTHROPIC_API_KEY=... ./start.sh  -> rubric-based Claude grading (otherwise keyword grading)
#   INTERVIEWER_TOKEN=... ./start.sh  -> stable key for the interviewer/agent API
set -euo pipefail
cd "$(dirname "$0")"
if [ -x .tools/node/bin/node ]; then export PATH="$PWD/.tools/node/bin:$PATH"; fi
command -v node >/dev/null || { echo "Node 22+ is required (not found). See README." >&2; exit 1; }
[ -d node_modules ] || npm install
[ -f apps/web/dist/index.html ] || npm run build
exec npm run start -w @sdc/api
