/**
 * Draws the site icon, a small computer with a B on its screen, on a 16x16 grid so
 * it lands on whole pixels in a browser tab. Writes src/app/icon.svg, favicon.ico
 * and apple-icon.png.
 *
 *   node scripts/render-icon.mjs
 */
import { writeFileSync } from "node:fs";
import sharp from "sharp";

// g: case, s: lit screen, i: letter, d: disk slot, .: see-through
const PIXELS = `
..gggggggggggg..
.gggggggggggggg.
.ggssssssssssgg.
.ggssiiiiisssgg.
.ggssiissiissgg.
.ggssiissiissgg.
.ggssiiiiisssgg.
.ggssiissiissgg.
.ggssiissiissgg.
.ggssiiiiisssgg.
.ggssssssssssgg.
.gggggggggggggg.
.gggggggdddddgg.
.gggggggggggggg.
..gggggggggggg..
..gggggggggggg..
`.trim().split("\n");

const COLORS = { g: "#1D5A52", s: "#E9F1EC", i: "#14231F", d: "#10302B" };

const rects = PIXELS.flatMap((row, y) =>
  [...row.matchAll(/([a-z])\1*/g)].map(
    ({ 0: run, 1: key, index: x }) => `<rect x="${x}" y="${y}" width="${run.length}" height="1" fill="${COLORS[key]}"/>`,
  ),
).join("");
const svg = (box, back = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" shape-rendering="crispEdges">${back}${rects}</svg>\n`;

const icon = svg("0 0 16 16");
writeFileSync("src/app/icon.svg", icon);

const png = (source, size) =>
  sharp(Buffer.from(source), { density: 72 * (size / 16) }).resize(size, size, { kernel: "nearest" }).ensureAlpha().png().toBuffer();

const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((size) => png(icon, size)));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((size, n) => {
  const at = 6 + 16 * n;
  head.writeUInt8(size, at);
  head.writeUInt8(size, at + 1);
  head.writeUInt16LE(1, at + 4);
  head.writeUInt16LE(32, at + 6);
  head.writeUInt32LE(images[n].length, at + 8);
  head.writeUInt32LE(offset, at + 12);
  offset += images[n].length;
});
writeFileSync("src/app/favicon.ico", Buffer.concat([head, ...images]));

// iOS fills see-through parts with black and rounds the corners, so this one gets a
// background and room around the computer. 20 units make 9 pixels each at 180.
writeFileSync(
  "src/app/apple-icon.png",
  await png(svg("-2 -2 20 20", '<rect x="-2" y="-2" width="20" height="20" fill="#D3E5E0"/>'), 180),
);
