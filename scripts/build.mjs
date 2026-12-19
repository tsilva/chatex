import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
const backend = process.env.PUBLIC_CHATEX_API_URL || process.env.CHATEX_API_URL || 'http://127.0.0.1:8787';
const url = new URL(backend);
if (url.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(url.hostname)) throw new Error('CHATEX_API_URL must use HTTPS');
await mkdir('dist', { recursive: true });
await cp('web', 'dist', { recursive: true });
const qr = await readFile('node_modules/qrcode-generator/dist/qrcode.mjs');
const version = createHash('sha256').update(qr).digest('hex');
await writeFile('dist/qr.mjs', qr);
const app = await readFile('dist/app.js', 'utf8');
// Production instrumentation may change the import's quote style.
const qrImport = /\bfrom\s*(["'])\.\/qr\.mjs\1/g;
if ([...app.matchAll(qrImport)].length !== 1) throw new Error('Expected one QR module import');
await writeFile('dist/app.js', app.replace(qrImport, match => match.replace('./qr.mjs', `./qr.mjs?v=${version}`)));
await writeFile('dist/config.js', `window.CHATEX_CONFIG = ${JSON.stringify({ api: url.origin })};\n`);
console.log(`Frontend built for ${url.origin}`);
