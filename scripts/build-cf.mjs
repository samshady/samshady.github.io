import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const distDir = path.join(root, 'dist');
const cfDir = path.join(root, 'dist-cf');

fs.rmSync(cfDir, { recursive: true, force: true });
fs.cpSync(distDir, cfDir, { recursive: true });

// Promote hub.html to index.html on samshady.dev while keeping dist/index.html as samrana.de redirect on GitHub Pages
fs.copyFileSync(path.join(cfDir, 'hub.html'), path.join(cfDir, 'index.html'));
fs.rmSync(path.join(cfDir, 'hub.html'), { force: true });

const headers = `/*
  X-Robots-Tag: noindex, nofollow
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: no-referrer
  Permissions-Policy: interest-cohort=(), camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: https:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
  Cache-Control: public, max-age=300, stale-while-revalidate=86400

/assets/*
  Cache-Control: public, max-age=31536000, immutable
`;

fs.writeFileSync(path.join(cfDir, '_headers'), headers, 'utf8');
fs.writeFileSync(path.join(cfDir, 'robots.txt'), 'User-agent: *\nDisallow: /\n', 'utf8');

console.log('SUCCESS: Built samshady.dev Hub bundle in dist-cf/');
