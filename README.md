# sonomicro.com

Bilingual (Icelandic / English) website for SonoMicro, built with [Astro](https://astro.build) and edited through [Decap CMS](https://decapcms.org). Hosted on Netlify.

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

## Deploying on Netlify

1. Create a Netlify site from this GitHub repository. Build settings come from `netlify.toml`.
2. **Forms:** the contact form uses Netlify Forms. Enable form detection under *Site configuration > Forms* and add an email notification to receive submissions.
3. **CMS login:** in `public/admin/config.yml` set `backend.repo` to this repository (`owner/name`). Then in Netlify go to *Site configuration > Access & security > OAuth*, install the GitHub provider with a GitHub OAuth app (callback URL `https://api.netlify.com/auth/done`). Editors log in at `/admin/` with a GitHub account that has write access to the repository; each save is a commit, and Netlify rebuilds the site automatically.
4. Point the `sonomicro.com` DNS at Netlify. `public/_redirects` maps the old site's URLs to the new ones.
