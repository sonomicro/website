// Turns public/_redirects (Netlify's format) into Caddy redirect rules for the
// website's container (docker/Caddyfile imports them), so the old addresses
// keep a single list:
//
//   node scripts/caddy-redirects.mjs public/_redirects > redirects.caddy
//
// Supports what the file uses: exact paths and "/prefix/*" with ":splat" in
// the target. Like Netlify, the first matching rule wins, and an exact path
// also matches with a trailing slash. Matching is case-sensitive.
import { readFileSync } from 'node:fs';

const file = process.argv[2] ?? 'public/_redirects';
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const out = [];
let n = 0;

for (const [index, raw] of readFileSync(file, 'utf8').split('\n').entries()) {
  const line = raw.trim();
  if (!line || line.startsWith('#')) continue;
  const [from, to, status = '301', ...rest] = line.split(/\s+/);
  if (!from?.startsWith('/') || !to || rest.length || !/^30[1278]$/.test(status)) {
    throw new Error(`${file}:${index + 1}: unsupported rule "${line}"`);
  }
  const name = `r${++n}`;
  if (from.endsWith('/*')) {
    out.push(`@${name} path_regexp ${name} ^${escape(from.slice(0, -2))}/(.*)$`);
    out.push(`redir @${name} ${to.replace(':splat', `{re.${name}.1}`)} ${status}`);
  } else {
    if (from.includes('*') || to.includes(':')) throw new Error(`${file}:${index + 1}: unsupported rule "${line}"`);
    // path_regexp, not path: Caddy's path matcher ignores case, and /FAQ
    // would then also match its own target /faq/.
    out.push(`@${name} path_regexp ^${escape(from.replace(/\/$/, ''))}/?$`);
    out.push(`redir @${name} ${to} ${status}`);
  }
}
process.stdout.write(`# Generated from ${file} by scripts/caddy-redirects.mjs\n${out.join('\n')}\n`);
