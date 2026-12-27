// Chụp các bức kính SVG của kinhve.py thành PNG 1200x1600.
import { chromium } from '@playwright/test';
const D = new URL('./out/kv/', import.meta.url).pathname, b = await chromium.launch({ channel: 'chrome' }), p = await b.newPage({ viewport: { width: 600, height: 800 }, deviceScaleFactor: 2 });
for (const k of process.argv.slice(2)) { await p.goto('file://' + D + k + '.svg'); await p.screenshot({ path: D + k + '.png' }); } await b.close();
