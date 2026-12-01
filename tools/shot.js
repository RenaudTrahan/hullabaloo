// Playwright: open the game and take screenshots. Usage: node tools/shot.js <url-query> <outdir> <times...>
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [, , query = '?auto=1', out = '/tmp/shots', ...times] = process.argv;
const base = process.env.BASE || 'http://localhost:8123/';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
await page.goto(base + query);
let t0 = 0;
for (const t of (times.length ? times : ['2', '6'])) {
  const ms = +t * 1000 - t0; t0 = +t * 1000;
  await page.waitForTimeout(ms);
  await page.screenshot({ path: `${out}/s_${t}.png` });
  const st = await page.evaluate(() => ({ screen: window.__app.room.screen, t: window.__app.sim && window.__app.sim.state.t, hits: window.__app.sim && window.__app.sim.state.teams.map((x) => x.hits + '/' + x.flagHp) }));
  console.log(t, JSON.stringify(st));
}
console.log('errors:', errors.slice(0, 10));
await browser.close();
