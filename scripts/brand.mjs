// Genera los recursos de marca para la web a partir de los PNG originales en brand-src/.
// Recorta el margen, elimina puntos sueltos, crea versiones a una tinta (blanco) y los íconos.
// Uso: npm run brand
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const src = (f) => 'data:image/png;base64,' + readFileSync(root + 'brand-src/' + f).toString('base64');
const out = root + 'public/brand/';
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH ?? process.env.HOME + '/Library/Caches/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-mac-arm64/chrome-headless-shell',
});
const page = await browser.newPage();

const jobs = await page.evaluate(async ({ simbolo, completo }) => {
  const load = (s) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = s; });
  const canvasOf = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

  // Recorte: filas/columnas con al menos 4 píxeles opacos (ignora el punto suelto del original).
  function trim(img) {
    const c = canvasOf(img.width, img.height); const x = c.getContext('2d'); x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height).data;
    const col = new Array(c.width).fill(0), row = new Array(c.height).fill(0);
    for (let y = 0; y < c.height; y++) for (let i = 0; i < c.width; i++) if (d[(y * c.width + i) * 4 + 3] > 40) { col[i]++; row[y]++; }
    const first = (a) => a.findIndex((v) => v >= 4), last = (a) => a.length - 1 - [...a].reverse().findIndex((v) => v >= 4);
    const bx = first(col), ex = last(col), by = first(row), ey = last(row);
    const t = canvasOf(ex - bx + 1, ey - by + 1);
    t.getContext('2d').drawImage(c, bx, by, t.width, t.height, 0, 0, t.width, t.height);
    // borra cualquier píxel suelto que haya quedado
    return t;
  }
  // Colores dominantes (para alinear la paleta de la web).
  function palette(cv) {
    const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; const m = new Map();
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 250) { const k = '#' + [d[i], d[i + 1], d[i + 2]].map((v) => v.toString(16).padStart(2, '0')).join(''); m.set(k, (m.get(k) || 0) + 1); }
    return [...m].sort((a, b) => b[1] - a[1]).slice(0, 5);
  }
  function scaled(cv, h) { const w = Math.round(cv.width * h / cv.height); const c = canvasOf(w, h); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(cv, 0, 0, w, h); return c; }
  function mono(cv, color) { const c = canvasOf(cv.width, cv.height); const x = c.getContext('2d'); x.drawImage(cv, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, c.width, c.height); return c; }
  // Ícono tipo app: símbolo en blanco sobre azul marino de la marca. Se ve en pestañas claras y oscuras.
  // pad = margen horizontal (proporción del tamaño); radius = redondeo (0 = cuadrado completo, p. ej. iOS lo redondea solo).
  function tile(cv, size, pad, radius) {
    const c = canvasOf(size, size); const x = c.getContext('2d');
    x.fillStyle = '#263a53';
    x.beginPath(); x.roundRect(0, 0, size, size, size * radius); x.fill();
    const w = size * (1 - 2 * pad), h = w * cv.height / cv.width;
    x.imageSmoothingQuality = 'high';
    x.drawImage(mono(cv, '#ffffff'), (size - w) / 2, (size - h) / 2, w, h); return c;
  }
  const S = trim(await load(simbolo)), L = trim(await load(completo));
  const png = (c) => c.toDataURL('image/png');
  return {
    info: { simbolo: [S.width, S.height, palette(S)], completo: [L.width, L.height, palette(L)] },
    files: {
      'cnd-simbolo.png': png(scaled(S, 160)),
      'cnd-simbolo-blanco.png': png(mono(scaled(S, 160), '#ffffff')),
      'cnd-logo.png': png(L),
      'cnd-logo-blanco.png': png(mono(L, '#ffffff')),
      '../favicon-16.png': png(tile(S, 16, 0.08, 0.22)),
      '../favicon-32.png': png(tile(S, 32, 0.1, 0.22)),
      '../favicon-48.png': png(tile(S, 48, 0.12, 0.22)),
      '../icon-192.png': png(tile(S, 192, 0.15, 0.22)),
      '../icon-512.png': png(tile(S, 512, 0.15, 0.22)),
      '../icon-maskable-512.png': png(tile(S, 512, 0.22, 0)),
      '../apple-touch-icon.png': png(tile(S, 180, 0.16, 0)),
    },
  };
}, { simbolo: src('simbolo-original.png'), completo: src('logo-completo-original.png') });

const bufs = {};
for (const [name, data] of Object.entries(jobs.files)) { bufs[name] = Buffer.from(data.split(',')[1], 'base64'); writeFileSync(out + name, bufs[name]); }

// favicon.ico con 16, 32 y 48 px (formato ICO con imágenes PNG dentro; lo piden Google y navegadores por defecto).
const icoImgs = [16, 32, 48].map((n) => [n, bufs[`../favicon-${n}.png`]]);
const head = Buffer.alloc(6); head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(icoImgs.length, 4);
let offset = 6 + 16 * icoImgs.length;
const dir = icoImgs.map(([n, b]) => {
  const e = Buffer.alloc(16); e.writeUInt8(n, 0); e.writeUInt8(n, 1); e.writeUInt8(0, 2); e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(b.length, 8); e.writeUInt32LE(offset, 12); offset += b.length; return e;
});
writeFileSync(root + 'public/favicon.ico', Buffer.concat([head, ...dir, ...icoImgs.map(([, b]) => b)]));
console.log(JSON.stringify(jobs.info, null, 1));
await browser.close();
