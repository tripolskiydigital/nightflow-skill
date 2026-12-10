#!/bin/sh
# Собирает каждый <ниша>/<slug>/site с basePath /<slug> и кладёт рядом его аудит.
set -eu
OUT="$1"
ROOT="$(pwd)"
mkdir -p "$OUT"
cp deploy/index.html "$OUT/index.html"

for pkg in */*/site/package.json; do
  [ -f "$pkg" ] || continue
  case "$pkg" in shared/*) continue ;; esac
  site_dir="$(dirname "$pkg")"
  lead_dir="$(dirname "$site_dir")"
  slug="$(basename "$lead_dir")"
  echo "=== $slug ==="
  cd "$ROOT/$site_dir"
  pnpm install --frozen-lockfile
  NEXT_PUBLIC_BASE_PATH="/$slug" pnpm build
  cp -r out "$OUT/$slug"
  cd "$ROOT"
  if [ -f "$lead_dir/audit/index.html" ]; then
    cp -r "$lead_dir/audit" "$OUT/$slug/audit"
  fi
done
