// Playwright: a fixed set of screenshots for judging the look. Usage: node tools/lookshots.js <outdir> [extra query]
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || '/tmp/look';
const extra = process.argv[3] || '';
const base = process.env.BASE || 'http://localhost:8123/';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const errors = [];
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) errors.push(m.text()); });
await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
// title screen (attract match behind the menu)
await page.goto(base + '?maxdt=0.5' + extra);
await page.waitForTimeout(4000);
await page.screenshot({ path: `${out}/1_title.png` });
// a CPU match, mid-game
await page.goto(base + '?auto=1&dur=60&maxdt=0.5' + extra);
for (let i = 0; i < 60; i++) { await page.waitForTimeout(500); if (await page.evaluate(() => window.__app.sim && window.__app.sim.state.t > 9)) break; }
await page.screenshot({ path: `${out}/2_play.png` });
for (let i = 0; i < 60; i++) { await page.waitForTimeout(500); if (await page.evaluate(() => window.__app.sim && window.__app.sim.state.t > 24)) break; }
await page.screenshot({ path: `${out}/3_play.png` });
for (let i = 0; i < 90; i++) { await page.waitForTimeout(500); if (await page.evaluate(() => window.__app.room.screen === 'results')) break; }
await page.waitForTimeout(2500);
await page.screenshot({ path: `${out}/4_results.png` });
console.log('errors:', errors.slice(0, 5));
await browser.close();
