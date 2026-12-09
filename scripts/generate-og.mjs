// Gera public/og-image.png (1200x630) e public/apple-touch-icon.png (180x180).
// Uso: npm run og   (precisa do Chromium do Playwright: npx playwright install chromium)
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const font = (pkg, file) =>
  `data:font/woff2;base64,${readFileSync(`node_modules/@fontsource-variable/${pkg}/files/${file}`).toString('base64')}`;
const display = font('space-grotesk', 'space-grotesk-latin-wght-normal.woff2');
const body = font('geist', 'geist-latin-wght-normal.woff2');

const css = `
@font-face{font-family:D;src:url(${display});font-weight:300 700}
@font-face{font-family:B;src:url(${body});font-weight:100 900}
*{box-sizing:border-box;margin:0}
body{background:#080b16;color:#f3f5fc;font-family:B,sans-serif}`;

const og = `<style>${css}
.c{width:1200px;height:630px;position:relative;overflow:hidden;padding:84px 88px;display:flex;flex-direction:column;justify-content:center;
background:radial-gradient(60% 80% at 85% 10%,rgba(144,101,255,.35),transparent 60%),radial-gradient(50% 70% at 0% 100%,rgba(77,141,255,.28),transparent 60%),#080b16}
.c:before{content:'';position:absolute;inset:28px;border:1px solid rgba(255,255,255,.12);border-radius:28px}
.e{font:500 22px B;letter-spacing:.2em;color:#b39cff}
h1{font:700 104px/1.02 D;letter-spacing:-.03em;margin-top:22px}
h1 i{color:#9065ff;font-style:normal}
p{font:500 36px/1.3 D;color:#a0aac0;margin-top:26px;max-width:880px}
.t{position:absolute;right:88px;bottom:76px;font:500 24px B;color:#8590a8}</style>
<div class="c"><div class="e">PORTFÓLIO</div><h1>Luckas Fernandes<i>.</i></h1>
<p>Back-End em evolução para Full Stack.<br>Ciência da Computação na UERJ.</p><div class="t">github.com/LGSFernandes</div></div>`;

const icon = `<style>${css}
.i{width:180px;height:180px;display:grid;place-items:center;background:radial-gradient(90% 90% at 80% 0,rgba(144,101,255,.5),transparent 70%),#080b16}
.i b{font:700 84px D;letter-spacing:-.04em}.i b i{color:#9065ff;font-style:normal}</style>
<div class="i"><b>LF<i>.</i></b></div>`;

const browser = await chromium.launch();
const shoot = async (html, width, height, out) => {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  writeFileSync(out, await page.screenshot());
  await page.close();
};
await shoot(og, 1200, 630, 'public/og-image.png');
await shoot(icon, 180, 180, 'public/apple-touch-icon.png');
await browser.close();
console.log('Geradas: public/og-image.png e public/apple-touch-icon.png');
