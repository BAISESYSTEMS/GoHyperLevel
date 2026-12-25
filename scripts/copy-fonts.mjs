#!/usr/bin/env node
/**
 * Copies the fonts of the PDF writer (server/assets/fonts with their licenses) to where the compiled server reads them:
 * dist-server/server/assets/fonts. The last step of `npm run build`; stops when a font differs from SHA256SUMS.
 *
 *   node scripts/copy-fonts.mjs [dist-server]
 */
import { createHash } from 'node:crypto';
import { cpSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const from = join(root, 'server/assets/fonts');
const to = join(resolve(process.argv[2] ?? join(root, 'dist-server')), 'server/assets/fonts');

let bytes = 0;
const list = readFileSync(join(from, 'SHA256SUMS'), 'utf8').trim().split(/\r?\n/).map((l) => l.split(/\s+/));
for (const [sum, name] of list) {
  const data = readFileSync(join(from, name));
  if (createHash('sha256').update(data).digest('hex') !== sum) {
    console.error(`copy-fonts: ${name} differs from SHA256SUMS`);
    process.exit(1);
  }
  bytes += data.length;
}
cpSync(from, to, { recursive: true });
console.log(`copy-fonts: ${list.length} fonts (${(bytes / 1e6).toFixed(1)} MB) → ${to}`);
