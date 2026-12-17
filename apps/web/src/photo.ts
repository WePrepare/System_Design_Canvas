/**
 * Get a photo ready to send: scale it down, stretch its contrast so pencil and faint marker read better,
 * and re-encode as JPEG. Runs in the browser; the original never leaves the device. (No deskew: the reader
 * copes with a tilted page better than a naive straightening would.)
 */
export const MAX_SIDE = 1800;
export const MAX_INPUT_BYTES = 25 * 1024 * 1024;

export async function preparePhoto(file: File): Promise<string> {
  if (!/^image\/(png|jpe?g|webp)$/i.test(file.type)) throw new Error("Choose a PNG, JPEG or WebP photo.");
  if (file.size > MAX_INPUT_BYTES) throw new Error("That file is very large. Try a normal phone photo.");
  const bmp = await createImageBitmap(file).catch(() => {
    throw new Error("That image could not be opened.");
  });
  const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
  const w = Math.max(1, Math.round(bmp.width * scale));
  const h = Math.max(1, Math.round(bmp.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This browser cannot prepare the photo.");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(bmp, 0, 0, w, h);
  bmp.close?.();
  stretchContrast(ctx.getImageData(0, 0, w, h), ctx);
  return canvas.toDataURL("image/jpeg", 0.85);
}

/** Auto-levels: map the 1st..99th percentile of brightness to the full range. */
export function stretchContrast(img: ImageData, ctx: CanvasRenderingContext2D) {
  const d = img.data;
  const hist = new Uint32Array(256);
  for (let i = 0; i < d.length; i += 4) hist[Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2])]++;
  const total = d.length / 4;
  let lo = 0;
  let hi = 255;
  for (let acc = 0; lo < 255 && (acc += hist[lo]) < total * 0.01; lo++);
  for (let acc = 0; hi > 0 && (acc += hist[hi]) < total * 0.01; hi--);
  if (hi - lo < 40) return; // already flat or nearly so: stretching would only amplify noise
  const k = 255 / (hi - lo);
  for (let i = 0; i < d.length; i += 4) {
    d[i] = Math.max(0, Math.min(255, (d[i] - lo) * k));
    d[i + 1] = Math.max(0, Math.min(255, (d[i + 1] - lo) * k));
    d[i + 2] = Math.max(0, Math.min(255, (d[i + 2] - lo) * k));
  }
  ctx.putImageData(img, 0, 0);
}
