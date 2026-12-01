import { createSim } from '../src/snowbound/sim.js';
for (const skill of [0.3, 0.6, 0.9]) {
  const pl = [0,1,2,3].map(i => ({ char: i, name: 'CPU'+i, team: i < 2 ? 0 : 1, isBot: true }));
  const sim = createSim(pl, { skill });
  let n = 0; const counts = {};
  while (!sim.state.over && n < 60 * 200) { sim.step([], 1/60); n++; }
  for (const e of sim.state.events) counts[e.type] = (counts[e.type]||0)+1;
  const S = sim.state;
  console.log(`skill ${skill}: t=${S.t.toFixed(1)} winner=${S.winner} reason=${S.reason} teams=${JSON.stringify(S.teams)} slots=${JSON.stringify(S.slots)}`);
  console.log('  players', S.players.map(p => `${p.name}: hits ${p.hits} flag ${p.flagHits} bricks ${p.bricks} pos ${p.x.toFixed(1)},${p.z.toFixed(1)}`).join(' | '));
}
