# The website as a small container: built with Astro, served by Caddy on port
# 80, behind the HTTPS Caddy on the server (see docker-compose.yml).
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && node scripts/caddy-redirects.mjs public/_redirects > redirects.caddy

FROM caddy:2-alpine
COPY docker/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/redirects.caddy /etc/caddy/redirects.caddy
COPY --from=build /app/dist /srv
