#!/usr/bin/env bash
# Pull the latest main and rebuild the stack in place. Run on the server.
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/breath}"
cd "$APP_DIR"

echo "==> Fetching origin/main"
git fetch --prune origin
git reset --hard origin/main

echo "==> Building web image"
docker compose build web

echo "==> Starting stack"
docker compose up -d --remove-orphans

echo "==> Waiting for web to report healthy"
for _ in $(seq 1 30); do
  status="$(docker inspect -f '{{.State.Health.Status}}' breath-web-1 2>/dev/null || echo starting)"
  [ "$status" = "healthy" ] && break
  sleep 3
done
echo "web health: ${status:-unknown}"

echo "==> Pruning dangling images"
docker image prune -f >/dev/null

docker compose ps
