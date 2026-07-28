# Deployment (Hetzner + Docker)

The site runs on a Hetzner VPS at **168.119.56.81**, not Vercel.

## Stack

| Service | Image                | Exposure                        |
| ------- | -------------------- | ------------------------------- |
| `caddy` | `caddy:2-alpine`     | host ports 80 / 443             |
| `web`   | built from `Dockerfile` | internal only, port 3000     |
| `db`    | `postgres:17-alpine` | internal only, port 5432        |

`web` is a Next.js standalone build (`output: "standalone"` in `next.config.ts`).
Only Caddy is reachable from the internet; `web` and `db` sit behind it on Docker
networks. The `internal` network has no route out to the internet at all.

Postgres is provisioned and healthy but **the app does not use it yet** — the site
is currently static. `DATABASE_URL` is already wired into the `web` container, so
adding an ORM later needs no infra change.

## Layout on the server

```
/opt/breath          # git clone of origin/main, working directory for compose
/opt/breath/.env     # secrets, NOT in git
```

## Deploying a change

```bash
git push origin main                      # from your machine
ssh root@168.119.56.81 /opt/breath/deploy.sh
```

`deploy.sh` resets to `origin/main`, rebuilds the `web` image, restarts the stack,
waits for the health check, and prunes dangling images.

## Adding a domain and HTTPS

1. Point an `A` record at `168.119.56.81` and wait for it to resolve.
2. On the server, edit `/opt/breath/.env`:
   ```
   SITE_ADDRESS=yourdomain.com
   ```
3. `cd /opt/breath && docker compose up -d caddy`

Caddy requests and renews the Let's Encrypt certificate automatically. Certificates
persist in the `caddy_data` volume across restarts and rebuilds.

## Operations

```bash
cd /opt/breath
docker compose ps                    # status
docker compose logs -f web           # app logs
docker compose logs -f caddy         # access logs / TLS events
docker compose restart web           # restart just the app
docker compose exec db psql -U breath -d breath   # database shell
```

### Database backup

```bash
docker compose exec -T db pg_dump -U breath breath | gzip > breath-$(date +%F).sql.gz
```

Restore:

```bash
gunzip -c breath-2026-07-28.sql.gz | docker compose exec -T db psql -U breath -d breath
```

## Firewall

`ufw` allows 22, 80, 443 only. Docker publishes ports via iptables directly, which
bypasses ufw's `INPUT` chain — this is why `db` is deliberately not published to the
host. Do not add a `ports:` mapping to `db` without also adding a bind address
(`127.0.0.1:5432:5432`).
