// Playwright: title -> lobby (join with Space) -> start -> match -> results, with screenshots.
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || '/tmp/shots';
const base = process.env.BASE || 'http://localhost:8123/';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
await page.goto(base + '?dur=12&maxdt=0.5');
await page.waitForTimeout(2500);
await page.screenshot({ path: `${out}/f1_title.png` });
await page.click('[data-act=local]');
await page.waitForTimeout(800);
await page.keyboard.down('Space'); await page.waitForTimeout(150); await page.keyboard.up('Space');
await page.waitForTimeout(500);
await page.keyboard.down('ArrowUp'); await page.waitForTimeout(150); await page.keyboard.up('ArrowUp'); // kb1 has no slot: should do nothing
await page.keyboard.down('Enter'); await page.waitForTimeout(150); await page.keyboard.up('Enter'); // kb1 joins
await page.waitForTimeout(600);
await page.screenshot({ path: `${out}/f2_lobby.png` });
console.log('slots', JSON.stringify(await page.evaluate(() => window.__app.room.slots.map((s) => s.kind + ':' + s.dev))));
await page.click('[data-act=start]');
await page.waitForTimeout(1500);
await page.screenshot({ path: `${out}/f3_intro.png` });
// both ready
for (const k of ['Space', 'Enter']) { await page.keyboard.down(k); await page.waitForTimeout(150); await page.keyboard.up(k); }
await page.waitForTimeout(3000);
// play: hold space and move right with kb0
await page.keyboard.down('Space'); await page.keyboard.down('KeyD');
await page.waitForTimeout(2500);
await page.screenshot({ path: `${out}/f4_play.png` });
console.log('VIEW', JSON.stringify(await page.evaluate(() => window.__view.debug())), JSON.stringify(await page.evaluate(() => window.__app.sim.state.players.map((p) => [p.x.toFixed(1), p.z.toFixed(1), p.stunKind, p.carry.toFixed(2)]))));
await page.keyboard.up('Space'); await page.keyboard.up('KeyD');
console.log('state', JSON.stringify(await page.evaluate(() => ({ s: window.__app.room.screen, t: window.__app.sim.state.t, p0: window.__app.sim.state.players[0] && { x: window.__app.sim.state.players[0].x, carry: window.__app.sim.state.players[0].carry, isBot: window.__app.sim.state.players[0].isBot } }))));
for (let i = 0; i < 40; i++) { await page.waitForTimeout(1000); if (await page.evaluate(() => window.__app.room.screen === 'results')) break; }
await page.waitForTimeout(1500);
await page.screenshot({ path: `${out}/f5_results.png` });
console.log('final', await page.evaluate(() => window.__app.room.screen));
await page.keyboard.down('Space'); await page.waitForTimeout(150); await page.keyboard.up('Space');
await page.waitForTimeout(1500);
console.log('after A on results', await page.evaluate(() => window.__app.room.screen));
console.log('errors:', errors.slice(0, 10));
await browser.close();
