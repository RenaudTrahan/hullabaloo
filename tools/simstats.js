import { createSim } from '../src/snowbound/sim.js';
for (const skill of [0.3, 0.6, 0.9]) {
  const res = [];
  for (let k = 0; k < 12; k++) {
    const pl = [0,1,2,3].map(i => ({ char: i, name: 'CPU'+i, team: i < 2 ? 0 : 1, isBot: true }));
    const sim = createSim(pl, { skill }); let n = 0;
    while (!sim.state.over && n < 60*200) { sim.step([], 1/60); n++; }
    res.push(sim.state.t.toFixed(0) + sim.state.reason[0]);
  }
  console.log('skill', skill, res.join(' '));
}
