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
  function square(cv, size, pad, bg) {
    const c = canvasOf(size, size); const x = c.getContext('2d');
    if (bg) { x.fillStyle = bg; x.fillRect(0, 0, size, size); }
    const s = Math.min((size - 2 * pad) / cv.width, (size - 2 * pad) / cv.height);
    const w = cv.width * s, h = cv.height * s; x.imageSmoothingQuality = 'high';
    x.drawImage(cv, (size - w) / 2, (size - h) / 2, w, h); return c;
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
      '../favicon-32.png': png(square(S, 32, 1)),
      '../favicon-192.png': png(square(S, 192, 12)),
      '../apple-touch-icon.png': png(square(S, 180, 28, '#ffffff')),
    },
  };
}, { simbolo: src('simbolo-original.png'), completo: src('logo-completo-original.png') });

for (const [name, data] of Object.entries(jobs.files)) writeFileSync(out + name, Buffer.from(data.split(',')[1], 'base64'));
console.log(JSON.stringify(jobs.info, null, 1));
await browser.close();
