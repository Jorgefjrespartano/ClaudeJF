/**
 * Gera as capturas de tela para as lojas a partir da build web.
 *   npm run build:web && npm run screenshots
 * Requer Playwright + Chromium instalados na máquina.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'store', 'screenshots');
const PORT = 8099;
const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.ttf': 'font/ttf', '.ico': 'image/x-icon' };

const server = http.createServer((req, res) => {
  let p = path.join(DIST, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(DIST) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) p = path.join(DIST, 'index.html');
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});

const SIZES = [
  { dir: 'iphone-6.7', w: 430, h: 932, dsf: 3 }, // 1290 x 2796
  { dir: 'android', w: 360, h: 640, dsf: 3 }, // 1080 x 1920
];

server.listen(PORT, async () => {
  const browser = await chromium.launch();
  try {
    for (const s of SIZES) {
      fs.mkdirSync(path.join(OUT, s.dir), { recursive: true });
      const ctx = await browser.newContext({ viewport: { width: s.w, height: s.h }, deviceScaleFactor: s.dsf, isMobile: true, hasTouch: true });
      const page = await ctx.newPage();
      const shot = (name) => page.screenshot({ path: path.join(OUT, s.dir, `${name}.png`) });
      const go = async (url, text) => {
        await page.goto(`http://localhost:${PORT}${url}`);
        await page.getByText(text).first().waitFor();
        await page.waitForTimeout(600);
      };
      await go('/', 'Começar recuperação');
      await shot('1-inicio');
      await go('/triagem', 'Qual plataforma?');
      await shot('2-triagem');
      await go('/roteiro?p=google&s=naoConsigo&d=android', 'Seu progresso');
      for (let i = 0; i < 3; i++) await page.getByText('Marcar como feito').first().click();
      await page.getByText('Seu progresso').evaluate((el) => el.scrollIntoView({ block: 'start' }));
      await page.waitForTimeout(400);
      await shot('3-roteiro');
      await go('/capitulo/golpes', 'Falso recuperador');
      await shot('4-golpes');
      await go('/ficha', 'Providências tomadas');
      await shot('5-ficha');
      await go('/sucesso?p=google', 'Parabéns!');
      await shot('6-sucesso');
      await ctx.close();
      console.log(`✔ ${s.dir}: ${s.w * s.dsf}x${s.h * s.dsf}`);
    }
  } finally {
    await browser.close();
    server.close();
  }
});
