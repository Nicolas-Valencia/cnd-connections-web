import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { writeFileSync, rmSync } from 'node:fs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const f = (p) => pathToFileURL(path.join(root, 'node_modules/@fontsource-variable', p)).href;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Bricolage;src:url('${f('bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2')}');font-weight:200 800}
@font-face{font-family:Onest;src:url('${f('onest/files/onest-latin-wght-normal.woff2')}');font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#f3f5f8;color:#263a53;font-family:Onest,sans-serif;display:grid;grid-template-columns:420px 1fr;align-items:center;overflow:hidden;position:relative}
body::after{content:'';position:absolute;left:0;right:0;bottom:0;height:18px;background:#405b88}
.l{display:grid;place-items:center;height:100%;background:#fff;border-right:1px solid #d6dce7}
.l img{width:300px;height:auto}
.c{padding:0 70px 0 64px}
h1{font:800 64px/1.04 Bricolage;font-stretch:82%;letter-spacing:-0.02em}
p{margin-top:32px;font:600 30px/1.2 Onest;color:#405b88}
</style></head><body><div class="l"><img src="${pathToFileURL(path.join(root, 'public/brand/cnd-logo.png')).href}" alt=""></div><div class="c">
<h1>Marca, redes, páginas web y software para negocios del Eje Cafetero</h1>
<p>Armenia, Quindío</p></div></body></html>`;

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || process.env.HOME + '/Library/Caches/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-mac-arm64/chrome-headless-shell' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const tmp = path.join(root, 'scripts/.og-tmp.html');
writeFileSync(tmp, html);
await page.goto(pathToFileURL(tmp).href);
await page.evaluate(() => document.fonts.ready);
await page.waitForLoadState('networkidle');
await page.screenshot({ path: path.join(root, 'public/og.png') });
await browser.close();
rmSync(tmp);
console.log('public/og.png listo');
