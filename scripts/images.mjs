// Prelucrează fotografiile sursă (Unsplash): estompează numerele de înmatriculare și siglele producătorilor,
// decupează la 3:2, aplică aceeași corecție de culoare (lumină de zi, tonuri curate) și exportă WebP responsive.
// Folosire: node scripts/images.mjs <folder-surse>   (sursele: <nume>.jpg, 2000 px lățime; lista în CREDITS.md)
import sharp from "sharp";
const src = process.argv[2];
const WIDTHS = [480, 828, 1280, 1920];

// zone = [x, y, w, h] ca fracții din imaginea ORIGINALĂ (înainte de decupare)
const jobs = {
  golf7: { zones: [[0.19, 0.46, 0.08, 0.09]] },
  golf8: { zones: [[0.76, 0.56, 0.05, 0.07]] },
  a4: { zones: [[0.635, 0.485, 0.1, 0.095]] },
  octavia: { zones: [[0.565, 0.775, 0.055, 0.06], [0.525, 0.715, 0.04, 0.05]] },
  leon: { zones: [[0.25, 0.42, 0.04, 0.05]] },
  rav4: { zones: [] },
  nx: { zones: [[0.19, 0.54, 0.045, 0.06]] },
  model3: { zones: [[0.81, 0.55, 0.065, 0.06], [0.74, 0.49, 0.035, 0.04]] },
  a4b8: { zones: [[0.3, 0.475, 0.185, 0.13], [0.885, 0.575, 0.11, 0.06]] },
  scirocco: { zones: [[0.05, 0.44, 0.05, 0.06]] },
  corolla: { zones: [[0.6, 0.53, 0.1, 0.065]], crop: [0, 0.36, 1, 0.4443] },
  q5: { zones: [[0.35, 0.515, 0.36, 0.16]], crop: [0, 0.27, 1, 0.4443] },
  int1: { zones: [[0.38, 0.41, 0.1, 0.07]], crop: [0, 0.3, 1, 0.4453] },
  int2: { zones: [], crop: [0, 0.28, 1, 0.445] },
  bord: { zones: [[0.38, 0.43, 0.14, 0.12]] },
  volan: { zones: [[0.42, 0.32, 0.12, 0.16]] },
  consola: { zones: [[0.68, 0.28, 0.09, 0.12]] },
  cutie: { zones: [] },
  far: { zones: [] },
  parcare: { zones: [] },
  hero: { from: "nx", flip: true, zones: [[0.19, 0.54, 0.045, 0.06]] },
};

const out = {};
for (const [name, job] of Object.entries(jobs)) {
  let img = sharp(`${src}/${job.from ?? name}.jpg`).rotate();
  const { width: W, height: H } = await img.metadata();
  let buf = await img.toBuffer();
  for (const [fx, fy, fw, fh] of job.zones) {
    const left = Math.round(fx * W), top = Math.round(fy * H), width = Math.round(fw * W), height = Math.round(fh * H);
    const r = Math.max(width, height) / 2;
    const mask = Buffer.from(`<svg width="${width}" height="${height}"><defs><radialGradient id="g" cx=".5" cy=".5" r=".5"><stop offset="62%" stop-color="#fff"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="${width}" height="${height}" rx="${r * 0.4}" fill="url(#g)"/></svg>`);
    const patch = await sharp(buf).extract({ left, top, width, height }).blur(Math.max(8, r / 2.2)).ensureAlpha()
      .composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
    buf = await sharp(buf).composite([{ input: patch, left, top }]).toBuffer();
  }
  let s = sharp(buf);
  if (job.crop) { const [x, y, w, h] = job.crop; s = s.extract({ left: Math.round(x * W), top: Math.round(y * H), width: Math.round(w * W), height: Math.round(h * H) }); }
  if (job.flip) s = s.flop();
  const graded = await s.modulate({ saturation: 0.9, brightness: 1.02 }).linear(1.04, -4).toBuffer();
  const meta = await sharp(graded).metadata();
  for (const w of WIDTHS) {
    if (w > meta.width) continue;
    await sharp(graded).resize({ width: w }).webp({ quality: w > 1000 ? 68 : w > 500 ? 64 : 70, effort: 6 }).toFile(`public/images/${name}-${w}.webp`);
  }
  // miniatură pentru galerie (căsuțe de ~70–130 px)
  await sharp(graded).resize({ width: 240 }).webp({ quality: 62, effort: 6 }).toFile(`public/images/${name}-240.webp`);
  out[name] = [meta.width, meta.height];
}
console.log(JSON.stringify(out));
