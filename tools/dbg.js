import { createSim } from '../src/snowbound/sim.js';
const pl = [0,1,2,3].map(i => ({ char: i, name: 'CPU'+i, team: i < 2 ? 0 : 1, isBot: true }));
const sim = createSim(pl, { skill: 0.6 });
for (let n = 0; n < 60*20 && !sim.state.over; n++) { sim.step([], 1/60); if (n % 60 === 0) { const p = sim.state.players[0], q = sim.state.players[2]; console.log((n/60)|0, 'P0', p.x.toFixed(1), p.z.toFixed(1), 'carry', p.carry.toFixed(2), 'face', p.face.toFixed(2), '| P2', q.x.toFixed(1), q.z.toFixed(1), q.carry.toFixed(2)); } }
