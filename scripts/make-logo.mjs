/**
 * Mengolah logo JPEG berlatar putih menjadi PNG transparan,
 * lalu membuat ikon aplikasi.
 *
 * Jalankan sekali: node scripts/make-logo.mjs
 */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const SRC = "public/images/logo-asli.jpeg";
const OUT = "public/images/logo.png";
const ICON = "src/app/icon.png";
const APPLE_ICON = "src/app/apple-icon.png";

const THRESHOLD = 232;
const PAD = 10;
const TARGET_WIDTH = 900;

async function main() {
  const { data, info } = await sharp(SRC)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const width = info.width;
  const height = info.height;
  const channels = info.channels; // RGBA

  const isNearWhite = (offset) => {
    const r = data[offset];
    const g = data[offset + 1];
    const b = data[offset + 2];
    return (
      r >= THRESHOLD &&
      g >= THRESHOLD &&
      b >= THRESHOLD &&
      Math.abs(r - g) < 20 &&
      Math.abs(g - b) < 20
    );
  };

  const visited = new Uint8Array(width * height);
  const stack = [];

  const seed = (x, y) => {
    const idx = y * width + x;
    if (visited[idx]) return;
    visited[idx] = 1;
    if (isNearWhite(idx * channels)) stack.push(idx);
  };

  for (let x = 0; x < width; x += 1) {
    seed(x, 0);
    seed(x, height - 1);
  }
  for (let y = 0; y < height; y += 1) {
    seed(0, y);
    seed(width - 1, y);
  }

  while (stack.length > 0) {
    const idx = stack.pop();
    const x = idx % width;
    const y = (idx - x) / width;
    data[idx * channels + 3] = 0;

    if (x > 0) seed(x - 1, y);
    if (x < width - 1) seed(x + 1, y);
    if (y > 0) seed(x, y - 1);
    if (y < height - 1) seed(x, y + 1);
  }

  // Haluskan sisa piksel putih yang menempel di tepi area transparan.
  for (let y = 1; y < height - 1; y += 1) {
    for (let x = 1; x < width - 1; x += 1) {
      const offset = (y * width + x) * channels;
      const alpha = data[offset + 3];
      if (alpha === 0) continue;

      const r = data[offset];
      const g = data[offset + 1];
      const b = data[offset + 2];
      const brightness = (r + g + b) / 3;
      const lowSaturation = Math.max(r, g, b) - Math.min(r, g, b) < 26;
      if (brightness < 200 || !lowSaturation) continue;

      const touchesTransparent =
        data[offset - channels + 3] === 0 ||
        data[offset + channels + 3] === 0 ||
        data[offset - width * channels + 3] === 0 ||
        data[offset + width * channels + 3] === 0;

      if (touchesTransparent) {
        const fade = Math.max(0, Math.min(255, Math.round((255 - brightness) * 17)));
        data[offset + 3] = Math.min(alpha, fade);
      }
    }
  }

  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (data[(y * width + x) * channels + 3] > 12) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const left = Math.max(0, minX - PAD);
  const top = Math.max(0, minY - PAD);
  const cropWidth = Math.min(width - left, maxX - minX + 1 + PAD * 2);
  const cropHeight = Math.min(height - top, maxY - minY + 1 + PAD * 2);

  await sharp(data, { raw: { width, height, channels } })
    .extract({ left, top, width: cropWidth, height: cropHeight })
    .resize({ width: TARGET_WIDTH, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(OUT);

  const logoMeta = await sharp(OUT).metadata();
  console.log(
    `logo.png dibuat: ${logoMeta.width}x${logoMeta.height} (crop ${cropWidth}x${cropHeight})`,
  );

  await mkdir("src/app", { recursive: true });

  const sizes = [
    { output: ICON, size: 512 },
    { output: APPLE_ICON, size: 180 },
  ];

  for (const { output, size } of sizes) {
    const inner = Math.round(size * 0.84);
    const logoBuffer = await sharp(OUT)
      .resize({ width: inner, height: inner, fit: "inside" })
      .toBuffer();
    const meta = await sharp(logoBuffer).metadata();
    const logoLeft = Math.round((size - meta.width) / 2);
    const logoTop = Math.round((size - meta.height) / 2);

    await sharp({
      create: {
        width: size,
        height: size,
        channels: 4,
        background: { r: 11, g: 11, b: 15, alpha: 1 },
      },
    })
      .composite([{ input: logoBuffer, left: logoLeft, top: logoTop }])
      .png()
      .toFile(output);

    console.log(`${output} dibuat: ${size}x${size}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
