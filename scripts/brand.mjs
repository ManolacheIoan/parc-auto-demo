// Generează apple-icon.png, public/og.jpg (implicit) și public/og/<poza>.jpg (Open Graph per mașină, 1200×630).
import sharp from "sharp";
import fs from "node:fs";
const icon = fs.readFileSync("app/icon.svg");
await sharp(icon, { density: 600 }).resize(180, 180).png().toFile("app/apple-icon.png");

const band = `<rect x="0" y="0" width="1200" height="46" fill="#2b59ff"/><text x="60" y="31" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" fill="#fff">SITE DEMONSTRATIV REALIZAT DE MANOTEK — FIRMĂ FICTIVĂ</text>`;
const logo = (y) => `<g transform="translate(60 ${y})"><rect width="56" height="56" rx="15" fill="#1a1d21" stroke="#3a4049"/><path d="M11 46 L25.5 12.6 h5 L45 46 Z" fill="#2b59ff"/><path d="M28 44v-6M28 33.6v-4.8M28 24.6v-3.6M28 17.4v-2.4" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><text x="74" y="40" font-family="Arial, Helvetica, sans-serif" font-size="36" font-weight="700" fill="#fff">Drive<tspan fill="#8ea7ff">Line</tspan> <tspan font-size="16" fill="#a9b0ba" letter-spacing="3">AUTO</tspan></text></g>`;
const shade = `<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#121417" stop-opacity=".95"/><stop offset=".5" stop-color="#121417" stop-opacity=".7"/><stop offset="1" stop-color="#121417" stop-opacity=".05"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/>`;

const main = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">${shade}${band}
  <text x="60" y="270" font-family="Arial, Helvetica, sans-serif" font-size="72" font-weight="700" fill="#fff">Mașini rulate verificate,</text>
  <text x="60" y="355" font-family="Arial, Helvetica, sans-serif" font-size="72" font-weight="700" fill="#fff">gata de drum</text>
  <text x="60" y="420" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#a9b0ba">Parc auto în Tecuci · județul Galați</text>${logo(500)}</svg>`;
await sharp("public/images/hero-1280.webp").resize(1200, 630, { fit: "cover", position: "right" }).composite([{ input: Buffer.from(main) }]).jpeg({ quality: 82 }).toFile("public/og.jpg");

fs.mkdirSync("public/og", { recursive: true });
const cars = ["golf7", "golf8", "a4", "octavia", "leon", "rav4", "nx", "corolla", "model3", "q5", "a4b8", "scirocco"];
const strip = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="b" y1="0" y2="1" x1="0" x2="0"><stop offset=".55" stop-color="#121417" stop-opacity="0"/><stop offset="1" stop-color="#121417" stop-opacity=".92"/></linearGradient></defs><rect width="1200" height="630" fill="url(#b)"/>${band}${logo(540)}<text x="1140" y="582" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="18" fill="#a9b0ba">Foto stock orientativă · mașină-exemplu</text></svg>`;
for (const c of cars) await sharp(`public/images/${c}-1280.webp`).resize(1200, 630, { fit: "cover" }).composite([{ input: Buffer.from(strip) }]).jpeg({ quality: 80 }).toFile(`public/og/${c}.jpg`);
console.log("ok");
