#!/usr/bin/env bash
# Fails if production lacks a migration from drizzle/. `wrangler d1 migrations list` would need write access:
# it creates its table first.
set -euo pipefail
applied=$(bunx wrangler d1 execute site --remote --json --command "select name from d1_migrations")
waiting=0
for file in drizzle/*/migration.sql; do
  name=${file#drizzle/}
  if ! grep -qF "\"$name\"" <<<"$applied"; then
    echo "Waiting: $name"
    waiting=1
  fi
done
if [ "$waiting" = 1 ]; then
  echo "Apply it first: bunx wrangler d1 migrations apply site --remote"
  exit 1
fi
echo "No migration is waiting."
