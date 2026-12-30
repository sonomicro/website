# sonomicro.com

Bilingual (Icelandic / English) website for SonoMicro, built with [Astro](https://astro.build) and edited through [Decap CMS](https://decapcms.org). Hosted on the company's Linode server, next to the meter portal.

## Run locally

Requires Node 22.12+.

```sh
npm install
npm run dev          # site at http://localhost:4321
```

To edit content through the CMS locally (no login, writes directly to the files in this folder), run in a second terminal:

```sh
npm run cms          # local CMS proxy on :8081
```

then open http://localhost:4321/admin/ and click **Login**.

```sh
npm run build        # static site -> dist/
npm run preview      # serve dist/ locally
```

## Where content lives

| What | Where | CMS collection |
| --- | --- | --- |
| News posts (one file per post, `lang: is` or `en`) | `src/content/news/` | News |
| Page texts (home, about, FAQ, contact, policies...) | `src/content/pages/{is,en}/` | Síður / Pages |
| Services | `src/content/services/{is,en}/` | Þjónusta / Services |
| Team members | `src/content/team/{is,en}/` | Teymið / Team |
| Company contact details | `src/content/settings/site.json` | Settings |
| Menu and button labels | `src/i18n/ui.ts` | (code only) |
| Images uploaded via CMS | `public/images/uploads/` | Media |

Icelandic is served at `/`, English at `/en/`. A service or team member must use the same file name in both language folders for the language switcher to link them. News posts are listed on both language versions; posts in the other language get a small language badge.

## Hosting

The site runs as a small container (`Dockerfile`: Astro build, served by
Caddy) on the Linode server that also runs the meter portal
(`mypage.sonomicro.com`). The portal's Caddy owns ports 80/443, gets the
certificates and forwards `www.sonomicro.com` (and `sonomicro.com`, redirected
to www) to this container over the shared `sonomicro-web` network. The server
setup is in the portal repository, `deploy/README.md`, "The company website".

- **Deploys:** every push to `main`, including the CMS's commits, runs
  `.github/workflows/deploy.yml`, which runs `deploy.sh` on the server over
  SSH: pull and rebuild. A failed build leaves the running site as it is. By
  hand: `/opt/sonomicro-website/deploy.sh` on the server.
- **Contact form:** posts to `/api/contact`, which the portal's API sends as
  email to `contact@sonomicro.com` (SMTP settings in the portal's
  `deploy/.env`), then opens `/thanks/`, or `/contact/?error=1` if sending
  failed.
- **CMS login:** `/admin/` signs editors in with GitHub through
  `/api/cms/auth` on the portal's API (a GitHub OAuth app, callback URL
  `https://www.sonomicro.com/api/cms/callback`). Editors need write access to
  this repository; each save is a commit, which deploys the site.
- **Old addresses:** `public/_redirects` maps the old site's URLs to the new
  ones; `scripts/caddy-redirects.mjs` turns it into Caddy rules at build time.
- **Try the container locally:** `docker network create sonomicro-web`, then
  `docker compose up -d --build`; it is reachable only through a Caddy on that
  network (the portal's).
