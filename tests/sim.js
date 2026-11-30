// Plays every night on every level with a pretend player, to check the
// difficulty. The player can only act every `gap` seconds and their timing
// wobbles by `wobble` seconds, like a real person.
// Run: node tests/sim.js
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const src = html.split('// @@LOGIC-START')[1].split('// @@LOGIC-END')[0];
const L = new Function(src + '; return { CONFIG, makeNight, step, tap, starsFor, mulberry32, goldenEnd, burnAt, sideTime };')();

function play(modeKey, night, player, seed, owned) {
  const rnd = L.mulberry32(seed);
  const g = L.makeNight(modeKey, night, owned || {}, rnd);
  const prnd = L.mulberry32(seed * 7 + 1);
  const gauss = () => (prnd() + prnd() + prnd() - 1.5) * 1.15;
  const aim = g.pans.map(() => null);
  let free = 0, t = 0;
  const dt = 1 / 60;
  while (!g.over && t < 600) {
    L.step(g, dt); t += dt;
    if (t < free) continue;
    // which pan needs me most? the one closest to burning
    let best = -1, urgency = -Infinity;
    g.pans.forEach((p, i) => {
      if (p.state === 'finish') { if (2 - p.timer > urgency) { urgency = 2 - p.timer; best = i; } return; }
      if (p.state !== 'cook') { aim[i] = null; return; }
      if (aim[i] === null || aim[i].side !== p.side || aim[i].food !== p.food) {
        // aim for the middle of the golden moment, give or take the wobble
        const mid = L.CONFIG.goldenStart + g.window / 2;
        aim[i] = { side: p.side, food: p.food, at: mid + (gauss() * player.wobble) / L.sideTime(g, p.food) };
      }
      if (p.d >= aim[i].at) {
        const u = p.d;
        if (u > urgency) { urgency = u; best = i; }
      }
    });
    if (best >= 0) { L.tap(g, best); free = t + player.gap; }
  }
  return { won: g.won, stars: g.won ? L.starsFor(g) : 0, gelt: g.gelt, streak: g.bestStreak, time: t };
}

const players = {
  child: { gap: 0.55, wobble: 0.28 },
  adult: { gap: 0.32, wobble: 0.16 },
};
const RUNS = 40;
for (const modeKey of Object.keys(L.CONFIG.modes)) {
  for (const [pname, player] of Object.entries(players)) {
    const row = [];
    let gelt = 0;
    for (let night = 1; night <= 8; night++) {
      let wins = 0, stars = 0;
      for (let s = 1; s <= RUNS; s++) {
        const r = play(modeKey, night, player, s * 101 + night, {});
        if (r.won) { wins++; stars += r.stars; }
        gelt += r.gelt;
      }
      row.push(`${String(Math.round((100 * wins) / RUNS)).padStart(3)}%`);
    }
    console.log(`${modeKey.padEnd(6)} ${pname.padEnd(5)} wins by night: ${row.join(' ')}   avg gelt/night ${Math.round(gelt / (8 * RUNS))}`);
  }
}
