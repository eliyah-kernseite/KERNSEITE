#!/usr/bin/env node
/**
 * Erzeugt die Bilder der Beispiel-Websites für /branchen/handwerk/.
 *
 * Quelle: assets-source/beispiel-handwerk/ (frei erfundene Schreinerei,
 * Fotos von Unsplash, Schriften OFL). Ausgabe: public/assets/beispiel/*.webp.
 * Nur nötig, wenn sich die Beispielseiten ändern:
 *   node scripts/build-beispiel.mjs
 */
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'assets-source/beispiel-handwerk');
const out = join(root, 'public/assets/beispiel');
const tmp = mkdtempSync(join(tmpdir(), 'beispiel-'));
mkdirSync(out, { recursive: true });
const url = (f) => pathToFileURL(join(src, f)).href;

const browser = await chromium.launch(
  process.env.PW_EXECUTABLE_PATH ? { executablePath: process.env.PW_EXECUTABLE_PATH } : {},
);
const shots = [];
async function page(width, height) {
  return browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
}
async function shot(p, name, opts = {}) {
  const file = join(tmp, `${name}.png`);
  await p.screenshot({ path: file, ...opts });
  shots.push(name);
}

// Desktop: alt und neu für den Vergleich.
for (const name of ['alt', 'neu']) {
  const p = await page(1440, 900);
  await p.goto(url(`${name}.html`));
  await p.waitForTimeout(300);
  await shot(p, `${name}-desktop`);
  await p.close();
}

// Handy: ganze neue Seite (für das Handy im Seitenkopf) und Ausschnitte.
{
  const p = await page(390, 844);
  await p.goto(url('neu.html'));
  await p.waitForTimeout(300);
  await shot(p, 'neu-handy', { fullPage: true, clip: { x: 0, y: 0, width: 390, height: 3000 } });
  await shot(p, 'neu-handy-start', { clip: { x: 0, y: 0, width: 390, height: 640 } });
  const el = async (sel, name, pad = 0) => {
    const b = await p.locator(sel).first().boundingBox();
    await shot(p, name, {
      fullPage: true,
      clip: { x: 0, y: Math.max(0, b.y - pad), width: 390, height: b.height + pad * 2 },
    });
  };
  await el('#bewertungen', 'neu-handy-bewertungen');
  await el('#leistungen', 'neu-handy-leistungen');
  await el('#form', 'neu-handy-anfrage', 16);
  await el('.area', 'neu-handy-gebiet');
  await shot(p, 'neu-handy-kopf', { clip: { x: 0, y: 0, width: 390, height: 64 } });
  await p.close();
}
for (const name of ['suche', 'sperrbildschirm']) {
  const p = await page(390, 620);
  await p.goto(url(`${name}.html`));
  await p.waitForTimeout(300);
  await shot(p, name, { fullPage: true });
  await p.close();
}
await browser.close();

// WebP in passenden Breiten (Python/Pillow wie scripts/build-images.py).
const widths = {
  'alt-desktop': [960, 1440],
  'neu-desktop': [960, 1440],
  'neu-handy': [600],
  default: [600],
};
const py = `
import sys
from PIL import Image
src, dst, w = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = Image.open(src).convert('RGB')
h = round(im.height * w / im.width)
im.resize((w, h), Image.LANCZOS).save(dst, 'WEBP', quality=74, method=6)
print(dst, w, h)
`;
for (const name of shots) {
  for (const w of widths[name] ?? widths.default) {
    execFileSync(
      'python3',
      ['-c', py, join(tmp, `${name}.png`), join(out, `${name}-${w}.webp`), String(w)],
      {
        stdio: 'inherit',
      },
    );
  }
}

// Fotos für die Gewerke-Reiter (4:3, 640 und 960 breit).
const pyCrop = `
import sys, glob, os
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
for f in sorted(glob.glob(os.path.join(src, '*.jpg'))):
    im = Image.open(f).convert('RGB'); w, h = im.size; t = 3 / 4
    if h / w > t:
        nh = int(w * t); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    else:
        nw = int(h / t); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    name = os.path.basename(f)[:-4]
    for W in (640, 960):
        im.resize((W, int(W * t)), Image.LANCZOS).save(os.path.join(out, f'gewerk-{name}-{W}.webp'), 'WEBP', quality=72, method=6)
`;
execFileSync('python3', ['-c', pyCrop, join(src, 'gewerke'), out], { stdio: 'inherit' });
