import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'C:/Users/Admin/.gemini/antigravity/brain/61acbc18-d156-40ae-b279-d838640453ca/.user_uploaded/media_1796987391706_d98df7a3.jpg';
const OUT_DIR = path.resolve('public/images');

function isStudioBg(r, g, b, y, H) {
  // Reference background shifts slightly from top-left [247,221,198] to bottom-center [253,234,217]
  // Studio backdrop is very bright, warm-neutral peach-cream: R > G > B, (R - B) <= 46, min(R,G,B) >= 188
  // Near the floor (y > H * 0.88), cast shadow is slightly darker warm peach-taupe: R > G > B, R >= 195, G >= 145, B >= 110, (R - B) <= 95, and not saturated orange/gold
  const maxC = Math.max(r, g, b);
  const minC = Math.min(r, g, b);
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  const sat = maxC === 0 ? 0 : (maxC - minC) / maxC;

  // Pure backdrop check
  const distToCream = Math.hypot(r - 251, g - 230, b - 211);
  if (distToCream < 34 && lum > 205 && sat < 0.24) return true;

  // Floor shadow zone (y >= 505 on 576px height)
  if (y >= Math.floor(H * 0.875)) {
    // Floor shadow is warm brownish-peach but low saturation compared to yellow toes/gold trim, and lighter than dark brown sandal soles
    if (lum > 135 && r >= g && g >= b && sat < 0.48 && (r - b) < 108) {
      return true;
    }
  }
  return false;
}

async function run() {
  const { data, info } = await sharp(SRC)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const W = info.width;
  const H = info.height;
  const total = W * H;
  const isBg = new Uint8Array(total);
  const visited = new Uint8Array(total);

  // BFS flood fill from all 4 borders
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const tryPush = (x, y) => {
    if (x < 0 || x >= W || y < 0 || y >= H) return;
    const idx = y * W + x;
    if (visited[idx]) return;
    visited[idx] = 1;
    const p = idx * 4;
    if (isStudioBg(data[p], data[p + 1], data[p + 2], y, H)) {
      isBg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < W; x++) {
    tryPush(x, 0);
    tryPush(x, H - 1);
  }
  for (let y = 0; y < H; y++) {
    tryPush(0, y);
    tryPush(W - 1, y);
  }

  // Also seed known interior gap between sage's ankles & under shawl & between owl's feet
  tryPush(315, 505);
  tryPush(315, 515);
  tryPush(315, 535);
  tryPush(690, 545);

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % W;
    const y = (idx - x) / W;
    tryPush(x + 1, y);
    tryPush(x - 1, y);
    tryPush(x, y + 1);
    tryPush(x, y - 1);
  }

  // Remove any tiny isolated foreground islands (< 150px) left by shadow specks
  const fgVis = new Uint8Array(total);
  const compQueue = new Int32Array(total);
  for (let i = 0; i < total; i++) {
    if (isBg[i] || fgVis[i]) continue;
    let ch = 0, ct = 0;
    compQueue[ct++] = i;
    fgVis[i] = 1;
    while (ch < ct) {
      const cur = compQueue[ch++];
      const cx = cur % W;
      const cy = (cur - cx) / W;
      const nbrs = [
        cx + 1 < W ? cur + 1 : -1,
        cx - 1 >= 0 ? cur - 1 : -1,
        cy + 1 < H ? cur + W : -1,
        cy - 1 >= 0 ? cur - W : -1
      ];
      for (const n of nbrs) {
        if (n >= 0 && !isBg[n] && !fgVis[n]) {
          fgVis[n] = 1;
          compQueue[ct++] = n;
        }
      }
    }
    if (ct < 150) {
      for (let k = 0; k < ct; k++) isBg[compQueue[k]] = 1;
    }
  }

  // Build soft alpha mask:
  // 1) Any bg pixel gets alpha 0.
  // 2) Any foreground pixel adjacent to a bg pixel gets smooth edge alpha & color decontamination
  const alpha = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    alpha[i] = isBg[i] ? 0 : 1;
  }

  // Smooth 1-2px transition along boundary
  const out = Buffer.from(data);
  const bgR = 251, bgG = 230, bgB = 211;

  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const idx = y * W + x;
      if (isBg[idx]) {
        out[idx * 4 + 3] = 0;
        continue;
      }

      // Count 8-connected bg neighbors
      let bgNeighbors = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue;
          if (isBg[(y + dy) * W + (x + dx)]) bgNeighbors++;
        }
      }

      if (bgNeighbors > 0) {
        const p = idx * 4;
        const r = data[p], g = data[p + 1], b = data[p + 2];
        const dist = Math.hypot(r - bgR, g - bgG, b - bgB);
        // If pixel is very close to cream backdrop along boundary, feather & decontaminate
        if (dist < 75) {
          const a = Math.max(0.08, Math.min(1, (dist - 18) / 57));
          // Decontaminate: remove (1-a)*bg
          const nr = Math.max(0, Math.min(255, Math.round((r - (1 - a) * bgR) / a)));
          const ng = Math.max(0, Math.min(255, Math.round((g - (1 - a) * bgG) / a)));
          const nb = Math.max(0, Math.min(255, Math.round((b - (1 - a) * bgB) / a)));
          out[p] = nr;
          out[p + 1] = ng;
          out[p + 2] = nb;
          out[p + 3] = Math.round(a * 255);
        } else if (bgNeighbors >= 3) {
          out[p + 3] = 225;
        }
      }
    }
  }

  // Clear border 1px just in case
  for (let x = 0; x < W; x++) {
    out[x * 4 + 3] = 0;
    out[((H - 1) * W + x) * 4 + 3] = 0;
  }
  for (let y = 0; y < H; y++) {
    out[(y * W) * 4 + 3] = 0;
    out[(y * W + W - 1) * 4 + 3] = 0;
  }

  const fullBuf = await sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .png()
    .toBuffer();

  // 1. Save mascots-duo.png (trimmed)
  await sharp(fullBuf)
    .trim({ threshold: 8 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, 'mascots-duo.png'));

  // 2. Save mascot-sage.png (x: 0..496)
  const sageCrop = await sharp(fullBuf)
    .extract({ left: 0, top: 0, width: 496, height: H })
    .toBuffer();
  await sharp(sageCrop)
    .trim({ threshold: 8 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, 'mascot-sage.png'));

  // 3. Save mascot-owl.png (x: 496..W)
  const owlCrop = await sharp(fullBuf)
    .extract({ left: 496, top: 0, width: W - 496, height: H })
    .toBuffer();
  await sharp(owlCrop)
    .trim({ threshold: 8 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_DIR, 'mascot-owl.png'));

  // 4. Create a verification composite on dark navy (#0d2b53) in scratch/
  const duoBuf = await fs.promises.readFile(path.join(OUT_DIR, 'mascots-duo.png'));
  const duoMeta = await sharp(duoBuf).metadata();
  await sharp({
    create: {
      width: duoMeta.width + 60,
      height: duoMeta.height + 60,
      channels: 4,
      background: { r: 13, g: 43, b: 83, alpha: 1 }
    }
  })
    .composite([{ input: duoBuf, top: 30, left: 30 }])
    .png()
    .toFile(path.resolve('scratch/preview-dark.png'));

  console.log('Generated cutouts:', {
    duo: duoMeta.width + 'x' + duoMeta.height,
    sage: await sharp(path.join(OUT_DIR, 'mascot-sage.png')).metadata().then(m => m.width + 'x' + m.height),
    owl: await sharp(path.join(OUT_DIR, 'mascot-owl.png')).metadata().then(m => m.width + 'x' + m.height),
  });
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
