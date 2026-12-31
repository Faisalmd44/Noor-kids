#!/usr/bin/env node
/**
 * Renders the brand artwork (resources/art.mjs) into Android launcher icons, the favicon and store icon.
 * Needs a Chromium + playwright-core (dev machine only; the PNGs are committed so CI does not need this):
 *   PLAYWRIGHT_CORE=/path/to/playwright-core CHROME=/path/to/chrome node scripts/render-icons.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as art from '../resources/art.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pwPath = process.env.PLAYWRIGHT_CORE ?? 'playwright-core';
const { chromium } = await import(pwPath.startsWith('/') ? pathToFileURL(join(pwPath, 'index.mjs')).href : pwPath);
const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--no-sandbox'] });
const page = await browser.newPage();

async function render(svg, size, out) {
  await page.setViewportSize({ width: size, height: size });
  const sized = svg.replace('width="1024" height="1024"', `width="${size}" height="${size}"`);
  await page.setContent(`<html><body style="margin:0;background:transparent">${sized}</body></html>`);
  mkdirSync(dirname(out), { recursive: true });
  await page.screenshot({ path: out, omitBackground: true });
}

const res = join(root, 'resources/android/res');
const densities = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
for (const [d, k] of Object.entries(densities)) {
  await render(art.iconFull(), Math.round(48 * k), join(res, `mipmap-${d}/ic_launcher.png`));
  await render(art.iconRound(), Math.round(48 * k), join(res, `mipmap-${d}/ic_launcher_round.png`));
  await render(art.iconForeground(), Math.round(108 * k), join(res, `mipmap-${d}/ic_launcher_foreground.png`));
}
await render(art.iconFull(false), 512, join(root, 'resources/play-store-icon-512.png'));
await render(art.logoWithText(), 512, join(root, 'resources/logo-512.png'));
writeFileSync(join(root, 'public/icon.svg'), art.iconFull());
writeFileSync(join(root, 'resources/icon.svg'), art.iconFull());
writeFileSync(join(root, 'resources/logo.svg'), art.logoWithText());
await browser.close();
console.log('Icons rendered.');
