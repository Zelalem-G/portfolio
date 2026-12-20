// Turns a screenshot into every image size a project needs.
//
//   npm run project-image -- "<path to screenshot>" <name>
//
// Writes to app/assets/projects/:
//   <name>.jpg, <name>-large.jpg     case-study image (original aspect ratio)
//   <name>-texture(-large).jpg       16:10 crop for the 3D laptop screen
//   <name>-placeholder.jpg           tiny blurred preview shown while loading
// and records the sizes in manifest.json. Then use <name> in app/data/projects.js.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const [input, name] = process.argv.slice(2);

if (!input || !name || !/^[a-z0-9-]+$/.test(name)) {
  console.error('Usage: npm run project-image -- "<path to screenshot>" <name>');
  console.error('<name> must be lowercase letters, numbers and dashes, e.g. sportz-1');
  process.exit(1);
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'app/assets/projects');
const manifestPath = path.join(outDir, 'manifest.json');
fs.mkdirSync(outDir, { recursive: true });

const source = sharp(input).rotate();
const { width: sourceWidth } = await source.metadata();
const jpeg = { quality: 84, mozjpeg: true };
const out = suffix => path.join(outDir, `${name}${suffix}.jpg`);

const width = Math.min(1280, sourceWidth);
const largeWidth = Math.min(2560, sourceWidth);
const small = await source.clone().resize({ width }).jpeg(jpeg).toFile(out(''));
await source.clone().resize({ width: largeWidth }).jpeg(jpeg).toFile(out('-large'));

const textureLargeWidth = Math.max(1280, Math.min(2560, sourceWidth));
const texture = (w, suffix) =>
  source
    .clone()
    .resize({ width: w, height: Math.round((w * 10) / 16), fit: 'cover', position: 'top' })
    .jpeg(jpeg)
    .toFile(out(suffix));
await texture(1280, '-texture');
await texture(textureLargeWidth, '-texture-large');

await source.clone().resize({ width: 24 }).blur(0.5).jpeg({ quality: 60 }).toFile(out('-placeholder'));

const manifest = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  : {};
manifest[name] = { width: small.width, height: small.height, largeWidth, textureLargeWidth };
const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(manifestPath, `${JSON.stringify(sorted, null, 2)}\n`);

console.info(`✓ ${name}: ${small.width}x${small.height} (+ large, texture, placeholder)`);
