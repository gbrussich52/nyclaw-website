#!/usr/bin/env bash
# classification: PUBLIC
# Start the built site and run every browser gate against it. CI and `npm run verify` both call this, so they cannot drift apart.
# All form POSTs are mocked in the browser. Needs a build (.next) and Chrome.
set -euo pipefail
cd "$(dirname "$0")/.."

if [[ -z "${CHROME_PATH:-}" ]]; then
  CHROME_PATH="$(command -v google-chrome || command -v chromium || true)"
  [[ -n "$CHROME_PATH" ]] || CHROME_PATH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
fi
export CHROME_PATH
[[ -x "$CHROME_PATH" ]] || { echo "Chrome not found. Set CHROME_PATH." >&2; exit 1; }
PORT="${UAT_PORT:-3112}"
export UAT_BASE_URL="http://127.0.0.1:$PORT"
OUT="${UAT_OUTPUT:-$(mktemp -d)}"

# A server left over from an earlier build answers with the old pages and makes every result meaningless.
if curl --silent --max-time 2 -o /dev/null "$UAT_BASE_URL/"; then echo "Something is already running on port $PORT. Stop it, or set UAT_PORT." >&2; exit 1; fi
node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port "$PORT" > "$OUT.server.log" 2>&1 &
server_pid=$!
trap 'kill "$server_pid" 2>/dev/null || true' EXIT
for attempt in {1..30}; do
  if curl --fail --silent --max-time 2 "$UAT_BASE_URL/ai-workflows" > /dev/null; then break; fi
  kill -0 "$server_pid" || { cat "$OUT.server.log" >&2; exit 1; }
  [[ "$attempt" != 30 ]] || { echo 'The site did not start in time.' >&2; exit 1; }
  sleep 1
done

# Each gate has a hard limit. In CI a failure is also raised as an annotation, so it can be read without downloading logs.
limit() { if command -v timeout > /dev/null; then timeout --kill-after=5s 120s "$@"; else "$@"; fi; }
failed=0
for gate in pages-uat early-submit-uat workflow-kits-uat customer-path-uat workflow-fit-uat; do
  dir="$OUT/$gate"; mkdir -p "$dir"; status=0
  UAT_OUTPUT="$dir" limit node "scripts/$gate.mjs" > "$dir/summary.json" 2> "$dir/stderr.log" || status=$?
  if [[ "$status" == 0 ]]; then echo "PASS  $gate  $(head -c 60 "$dir/summary.json")"; continue; fi
  failed=1
  echo "FAIL  $gate (exit $status)"; tail -c 2500 "$dir/stderr.log"
  if [[ -n "${GITHUB_ACTIONS:-}" ]]; then echo "::error title=$gate failed (exit $status)::$(tail -c 1500 "$dir/stderr.log" | sed 's/%/%25/g' | tr '\r\n' '  ')"; fi
done
exit "$failed"
