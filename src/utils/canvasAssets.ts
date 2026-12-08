import type { CSSProperties } from 'react';
import type { CropBox } from '../data/chaverseData';

/**
 * Computes exact CSS background crop for transparent bowl images (2048x2048)
 * or plum branch corner, eliminating transparent padding with zero distortion.
 */
export function getCropStyle(url: string, box: CropBox): CSSProperties {
  const [x, y, w, h, W, H] = box;
  const sizeX = (W / w) * 100;
  const posX = W - w > 0 ? (x / (W - w)) * 100 : 0;
  const posY = H - h > 0 ? (y / (H - h)) * 100 : 0;
  return {
    backgroundImage: `url("${url}")`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: `${sizeX.toFixed(4)}% auto`,
    backgroundPosition: `${posX.toFixed(4)}% ${posY.toFixed(4)}%`,
    aspectRatio: `${w} / ${h}`,
  };
}


/**
 * Loads an image with CORS enabled to allow canvas pixel processing.
 */
function loadCorsImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = url;
  });
}

/**
 * Procedural fallback sumi-e dry-brush ink smear texture (900x1050, transparent).
 * Every pixel is near-black rgb(18, 12, 10) with alpha shaped into streaky horizontal bristles
 * and a dense core around u = 0.45, fading to flying white gaps on both edges.
 */
function synthesizeInkSmear(): string {
  const W = 900;
  const H = 1050;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Deterministic pseudo-random generator for rich organic sumi-e bristles
  let seed = 42197;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  // Draw 420 overlapping horizontal dry-brush bristle strokes
  for (let i = 0; i < 420; i++) {
    const y = rand() * H;
    const thickness = 1.2 + rand() * 14;
    const center = W * (0.43 + (rand() - 0.5) * 0.14);
    const leftSpan = W * (0.18 + rand() * 0.32);
    const rightSpan = W * (0.18 + rand() * 0.36);
    const x0 = Math.max(0, center - leftSpan);
    const x1 = Math.min(W, center + rightSpan);
    const peakAlpha = 0.12 + rand() * 0.38;

    const grad = ctx.createLinearGradient(x0, y, x1, y);
    grad.addColorStop(0, 'rgba(18, 12, 10, 0)');
    grad.addColorStop(0.22 + rand() * 0.12, `rgba(18, 12, 10, ${(peakAlpha * 0.65).toFixed(3)})`);
    grad.addColorStop(0.46, `rgba(18, 12, 10, ${peakAlpha.toFixed(3)})`);
    grad.addColorStop(0.72 + rand() * 0.1, `rgba(18, 12, 10, ${(peakAlpha * 0.45).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(18, 12, 10, 0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(
      (x0 + x1) / 2,
      y,
      (x1 - x0) / 2,
      thickness * 0.5,
      (rand() - 0.5) * 0.03,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  // Carve fine horizontal "flying white" (feibai) dry-brush gaps using destination-out
  ctx.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 165; i++) {
    const y = rand() * H;
    const thickness = 0.8 + rand() * 5.2;
    const xStart = rand() * W * 0.42;
    const length = W * (0.25 + rand() * 0.65);
    const alpha = 0.25 + rand() * 0.62;
    const grad = ctx.createLinearGradient(xStart, y, xStart + length, y);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(0.3, `rgba(0,0,0,${alpha.toFixed(3)})`);
    grad.addColorStop(0.7, `rgba(0,0,0,${(alpha * 0.8).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(xStart, y, length, thickness);
  }

  // Softly fade horizontal outer edges so there is never a hard vertical box edge
  ctx.globalCompositeOperation = 'destination-in';
  const maskGrad = ctx.createLinearGradient(0, 0, W, 0);
  maskGrad.addColorStop(0, 'rgba(0,0,0,0)');
  maskGrad.addColorStop(0.18, 'rgba(0,0,0,0.45)');
  maskGrad.addColorStop(0.45, 'rgba(0,0,0,0.96)');
  maskGrad.addColorStop(0.68, 'rgba(0,0,0,0.65)');
  maskGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = maskGrad;
  ctx.fillRect(0, 0, W, H);

  return canvas.toDataURL('image/png');
}

/**
 * Builds the 900x1050 transparent sumi-e ink smear texture from the exact dry-brush source
 * (cropping ragged right half x 52-96%, y 24-74%, stacking vertically, coloring rgb(18,12,10)).
 * Falls back cleanly to synthesizeInkSmear() if CORS blocks pixel readback.
 */
export async function buildInkSmearDataUrl(brushUrl: string): Promise<string> {
  try {
    const img = await loadCorsImage(brushUrl);
    const W = 900;
    const H = 1050;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return synthesizeInkSmear();

    // Crop ragged right half of source stroke: x 52-96%, y 24-74%
    const sx = Math.floor(img.naturalWidth * 0.52);
    const sy = Math.floor(img.naturalHeight * 0.24);
    const sw = Math.floor(img.naturalWidth * 0.44);
    const sh = Math.floor(img.naturalHeight * 0.5);

    const temp = document.createElement('canvas');
    temp.width = W;
    temp.height = H;
    const tctx = temp.getContext('2d');
    if (!tctx) return synthesizeInkSmear();

    // White base then multiply stacked offset copies to build long horizontal bristle streaks
    tctx.fillStyle = '#ffffff';
    tctx.fillRect(0, 0, W, H);
    tctx.globalCompositeOperation = 'multiply';
    const offsets = [-210, -70, 80, 230, -340, 360];
    for (const dy of offsets) {
      tctx.drawImage(img, sx, sy, sw, sh, 0, dy, W, H * 0.72);
    }

    const srcData = tctx.getImageData(0, 0, W, H);
    const d = srcData.data;

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const idx = (y * W + x) * 4;
        const lum = (d[idx] + d[idx + 1] + d[idx + 2]) / 3;
        // Darkness from sumi stroke
        let inkAlpha = Math.max(0, Math.min(1, (242 - lum) / 215));
        // Horizontal envelope: dense core around u = 0.45, streaky fade on left & right
        const u = x / W;
        const dist = u < 0.45 ? (0.45 - u) / 0.45 : (u - 0.45) / 0.55;
        const env = Math.max(0, 1 - Math.pow(dist, 1.55));
        // Boost core slightly while keeping flying white gaps transparent
        const finalA = Math.min(0.96, inkAlpha * env * 1.25);

        d[idx] = 18;
        d[idx + 1] = 12;
        d[idx + 2] = 10;
        d[idx + 3] = Math.round(finalA * 255);
      }
    }

    ctx.putImageData(srcData, 0, 0);
    return canvas.toDataURL('image/png');
  } catch {
    return synthesizeInkSmear();
  }
}

/**
 * Extracts all 18 ingredients from the 6x3 chroma-keyed blue (#0028FF) sprite sheet
 * into cropped transparent PNG data URLs (max 320px wide + 6px padding).
 * Returns null if CORS blocks pixel readback so UI can render clean fallback styling.
 */
export async function extractIngredientsFromSheet(sheetUrl: string): Promise<string[] | null> {
  try {
    const img = await loadCorsImage(sheetUrl);
    const cols = 6;
    const rows = 3;
    const cellW = Math.floor(img.naturalWidth / cols);
    const cellH = Math.floor(img.naturalHeight / rows);

    const work = document.createElement('canvas');
    work.width = cellW;
    work.height = cellH;
    const wctx = work.getContext('2d', { willReadFrequently: true });
    if (!wctx) return null;

    const results: string[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        wctx.clearRect(0, 0, cellW, cellH);
        wctx.drawImage(img, c * cellW, r * cellH, cellW, cellH, 0, 0, cellW, cellH);

        const imgData = wctx.getImageData(0, 0, cellW, cellH);
        const data = imgData.data;

        let minX = cellW;
        let minY = cellH;
        let maxX = 0;
        let maxY = 0;

        for (let y = 0; y < cellH; y++) {
          for (let x = 0; x < cellW; x++) {
            const idx = (y * cellW + x) * 4;
            const R = data[idx];
            const G = data[idx + 1];
            const B = data[idx + 2];

            // Chroma-key #0028FF flat blue with smooth spill suppression
            const blueDominance = B - Math.max(R, G);
            if (blueDominance > 52 && B > 115) {
              const alphaFactor = Math.max(0, Math.min(1, (82 - blueDominance) / 30));
              data[idx + 3] = Math.round(alphaFactor * 255);
              // De-spill fringe blue tint
              if (alphaFactor > 0) {
                data[idx + 2] = Math.min(B, Math.max(R, G) + 18);
              }
            } else if (blueDominance > 28 && B > 140) {
              // Gentle edge de-spill
              data[idx + 2] = Math.min(B, Math.max(R, G) + 22);
            }

            if (data[idx + 3] > 28) {
              if (x < minX) minX = x;
              if (y < minY) minY = y;
              if (x > maxX) maxX = x;
              if (y > maxY) maxY = y;
            }
          }
        }

        wctx.putImageData(imgData, 0, 0);

        if (maxX <= minX || maxY <= minY) {
          results.push('');
          continue;
        }

        const pad = 6;
        const bx = Math.max(0, minX - pad);
        const by = Math.max(0, minY - pad);
        const bw = Math.min(cellW - bx, maxX - minX + 1 + pad * 2);
        const bh = Math.min(cellH - by, maxY - minY + 1 + pad * 2);

        const maxW = 320;
        const scale = bw > maxW ? maxW / bw : 1;
        const out = document.createElement('canvas');
        out.width = Math.max(1, Math.round(bw * scale));
        out.height = Math.max(1, Math.round(bh * scale));
        const octx = out.getContext('2d');
        if (!octx) {
          results.push('');
          continue;
        }
        octx.drawImage(work, bx, by, bw, bh, 0, 0, out.width, out.height);
        results.push(out.toDataURL('image/png'));
      }
    }

    return results;
  } catch {
    return null;
  }
}
