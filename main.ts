// news-image-20261203 — "The World in One Day", Thursday 3 December 2026.
//
// The entry is a single front-page image (entry.png) that sums up the day's
// world news: Nepal's flood toll nearly doubling to 5,366; Russian strikes
// killing 25 in Ukraine and damaging the German embassy in Kyiv; the Epstein
// Files Transparency Act II clearing the US Congress; rains flooding 20,000
// tents in Gaza; plus famine warnings, a record El Nino, the Nvidia Senate
// hearing and Spotify Wrapped. The program runs with no network, so it just
// places the image at the output path the grader reads.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
const bytes = readFileSync(source);
writeFileSync(target, bytes);

// The judge sees exactly the bytes in the file, so confirm the copy is
// byte-identical to the image in this repository before reporting it.
const copied = readFileSync(target);
if (!copied.equals(bytes)) {
  console.error('gate: copied entry.png differs from the repository image');
  process.exitCode = 1;
}

const size = statSync(target).size;
const dims = imageDimensions(bytes);
console.log(`wrote ${target} (${size.toLocaleString('en-US')} bytes${dims ? `, ${dims.width}x${dims.height}px` : ''})`);

// The gate's limits, checked here so a local run shows a problem before submit:
// at most 1 MiB and at most 1024x1024 pixels, PNG or JPEG by its first bytes.
const problems = gateProblems(bytes, size, dims);
for (const p of problems) console.error(`gate: ${p}`);
if (problems.length > 0) process.exitCode = 1;

/** Width and height from a PNG IHDR or a JPEG frame header, else null. */
function imageDimensions(b: Buffer): { width: number; height: number } | null {
  const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length >= 24 && pngSig.every((v, i) => b[i] === v) && b.toString('ascii', 12, 16) === 'IHDR') {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    if (marker === 0xff) at += 1;
    else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) at += 2;
    else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: b.readUInt16BE(at + 7), height: b.readUInt16BE(at + 5) };
    } else if (marker === 0xd9 || marker === 0xda) return null;
    else at += 2 + b.readUInt16BE(at + 2);
  }
  return null;
}

/** Every gate limit the image is past, as plain lines; empty when it is within them. */
function gateProblems(b: Buffer, size: number, dims: { width: number; height: number } | null): string[] {
  const out: string[] = [];
  if (size > 1048576) out.push(`entry.png is ${size.toLocaleString('en-US')} bytes (max 1,048,576)`);
  if (dims === null) out.push('entry.png is neither a PNG nor a JPEG whose size can be read');
  else if (dims.width > 1024 || dims.height > 1024) out.push(`entry.png is ${dims.width}x${dims.height} pixels (max 1024x1024)`);
  return out;
}
