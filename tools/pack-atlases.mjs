#!/usr/bin/env node
/**
 * Pillar 2 — Offline WebP/KTX2 Sprite Atlas & 1-Bit Alpha Hitmask Baker (`tools/pack-atlases.mjs`)
 *
 * - Strictly READ-ONLY on `public/sprites/*.webp` (never modifies artist files!).
 * - Delegates WebP decoding, shelf-packing, 1-bit `hitmasks.bin`, and optional `toktx` KTX2
 *   transcoding to `tools/bake-atlases.py`.
 *
 * Usage:
 *   node tools/pack-atlases.mjs --dry-run
 *   node tools/pack-atlases.mjs --out public/atlases
 *   node tools/pack-atlases.mjs --out public/atlases --ktx2
 */

import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pyScript = path.join(__dirname, 'bake-atlases.py');

try {
  execFileSync('python3', [pyScript, ...process.argv.slice(2)], {
    stdio: 'inherit',
  });
} catch (err) {
  process.exit(typeof err?.status === 'number' ? err.status : 1);
}
