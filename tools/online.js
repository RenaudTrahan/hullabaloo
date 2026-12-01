// Playwright: two browsers play an online room over a local PeerJS server (npx peer --port 9000).
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || '/tmp/shots';
const base = (process.env.BASE || 'http://localhost:8123/') + '?peerhost=127.0.0.1&peerport=9000&dur=20&maxdt=0.5';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-features=WebRtcHideLocalIpsWithMdns', '--allow-loopback-in-peer-connection'] });
const errors = [];
async function open(name) {
  const ctx = await browser.newContext({ viewport: { width: 560, height: 315 } });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) errors.push(name + ': ' + m.text()); });
  page.on('pageerror', (e) => errors.push(name + ' PAGEERROR ' + e.message));
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  return page;
}
const tap = async (page, key) => { await page.keyboard.down(key); await page.waitForTimeout(120); await page.keyboard.up(key); };
const host = await open('host'), guest = await open('guest');
await host.goto(base);
await host.waitForTimeout(1500);
await host.evaluate(() => document.querySelector('[data-act=host]').click());
let code = '';
for (let i = 0; i < 30 && !code; i++) { await host.waitForTimeout(500); code = await host.evaluate(() => window.__app.room.code); }
console.log('room code', code, await host.evaluate(() => window.__app.room.screen));
await host.screenshot({ path: `${out}/o1_host_lobby.png` });
await guest.goto(base + '&join=' + code);
await guest.waitForTimeout(1500);
await guest.evaluate(() => document.querySelector('[data-act=join]').click());
for (let i = 0; i < 60; i++) { await guest.waitForTimeout(500); if (await guest.evaluate(() => window.__app.room.screen === 'lobby')) break; }
console.log('guest screen', await guest.evaluate(() => window.__app.room.screen));
await tap(host, 'Space');
await tap(guest, 'Enter');
await guest.waitForTimeout(1200);
console.log('slots(host)', JSON.stringify(await host.evaluate(() => window.__app.room.slots.map((s) => s.kind + ':' + (s.owner === 'host' ? 'host' : s.owner ? 'guest' : '-') + ':' + s.dev))));
await guest.screenshot({ path: `${out}/o2_guest_lobby.png` });
await tap(guest, 'ArrowRight'); // guest is already on the right-hand team: no-op
await tap(guest, 'ArrowDown');
await guest.waitForTimeout(800);
console.log('slots after guest moves', JSON.stringify(await host.evaluate(() => window.__app.room.slots.map((s) => s.kind + ':' + s.char))));
await host.evaluate(() => document.querySelector('[data-act=start]').click());
await guest.waitForTimeout(1500);
console.log('guest screen', await guest.evaluate(() => window.__app.room.screen));
await tap(host, 'Space'); await tap(guest, 'Enter');
for (let i = 0; i < 20; i++) { await host.waitForTimeout(500); if (await host.evaluate(() => window.__app.room.screen === 'play')) break; }
console.log('host screen', await host.evaluate(() => window.__app.room.screen));
const gslot = await host.evaluate(() => window.__app.room.slots.findIndex((s) => s.kind === 'human' && s.owner !== 'host'));
const before = await host.evaluate((i) => ({ x: window.__app.sim.state.players[i].x, z: window.__app.sim.state.players[i].z }), gslot);
await guest.keyboard.down('Enter'); await guest.keyboard.down('ArrowLeft'); await guest.keyboard.down('ArrowUp');
await guest.waitForTimeout(2500);
const mid = await host.evaluate((i) => ({ x: window.__app.sim.state.players[i].x, z: window.__app.sim.state.players[i].z, carry: window.__app.sim.state.players[i].carry }), gslot);
await guest.screenshot({ path: `${out}/o3_guest_play.png` });
await host.screenshot({ path: `${out}/o3_host_play.png` });
await guest.keyboard.up('Enter'); await guest.keyboard.up('ArrowLeft'); await guest.keyboard.up('ArrowUp');
await guest.waitForTimeout(800);
const after = await host.evaluate((i) => ({ x: window.__app.sim.state.players[i].x, carry: window.__app.sim.state.players[i].carry, throwT: window.__app.sim.state.players[i].throwT }), gslot);
console.log('guest slot', gslot, 'before', JSON.stringify(before), 'mid', JSON.stringify(mid), 'after', JSON.stringify(after));
console.log('guest snaps buffered', await guest.evaluate(() => window.__app.snaps.length));
for (let i = 0; i < 60; i++) { await guest.waitForTimeout(1000); if (await guest.evaluate(() => window.__app.room.screen === 'results')) break; }
await guest.waitForTimeout(1500);
await guest.screenshot({ path: `${out}/o4_guest_results.png` });
console.log('guest final', await guest.evaluate(() => window.__app.room.screen));
// host goes back to lobby, then guest leaves -> slot becomes CPU
await host.evaluate(() => document.querySelector('[data-act=lobby]').click());
await guest.waitForTimeout(1200);
console.log('guest after lobby', await guest.evaluate(() => window.__app.room.screen));
await guest.close();
await host.waitForTimeout(10000);
console.log('slots after guest left', JSON.stringify(await host.evaluate(() => window.__app.room.slots.map((s) => s.kind))));
console.log('errors:', errors.slice(0, 10));
await browser.close();
