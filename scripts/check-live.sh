#!/usr/bin/env bash
# Checks that production answers: scripts/check-live.sh website|quran
set -euo pipefail
expect() { # status, URL, curl options
  local want=$1 url=$2 got
  shift 2
  for _ in 1 2 3 4 5; do
    got=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 "$@" "$url" || true)
    if [ "$got" = "$want" ]; then echo "$got $url"; return; fi
    sleep 5
  done
  echo "$url answered $got, not $want"
  exit 1
}
case ${1:-} in
  website)
    for path in en/ ar/ en/contact/ ar/contact/; do expect 200 "https://wird-project.com/$path"; done
    ;;
  quran)
    expect 200 https://api.wird-project.com/v1/attest/challenge -X POST
    expect 401 "https://api.wird-project.com/v1/quran/en?format=1" # no proof of a genuine device
    ;;
  *)
    echo "usage: $0 website|quran"
    exit 2
    ;;
esac
