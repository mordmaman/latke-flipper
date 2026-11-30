# Latke Flipper

A Chanukah cooking game, made for fun at home.

Tap a pan when its latke turns golden to flip it, then tap again when the other side is golden to serve it. Leave it too long and it smokes, then burns, and you lose a heart. Serve enough food to finish the night and light that night's candle.

**Play it:** https://mordmaman.github.io/latke-flipper/

## Who's cooking?

Everyone picks their own level, and each level keeps its own nights, gelt and kitchen.

| Level | What's different |
|---|---|
| 🔥 Little Maccabee | 1–3 pans, slow cooking, 5 hearts, big golden moments |
| 🔥🔥 Maccabee | 2–4 pans, a hotter stove, 4 hearts |
| 🔥🔥🔥 Yehuda HaMaccabi | 2–5 pans, 3 hearts, and flipping too early loses your streak |
| 🔥🔥🔥🔥 Kohen Gadol | 3–6 pans, tiny golden moments, and no timer rings: watch the colour |

## New food each night

1. Potato latkes
2. Sweet potato latkes (slow, 2 gelt)
3. Cheese latkes (fast, 2 gelt). We eat dairy on Chanukah to remember Yehudit
4. Sufganiyot: fry both sides, then tap again for the jam (3 gelt)
5. Bimuelos, Sephardi fried puffs: very fast, then tap again for the honey (3 gelt)
6. Golden latkes: rare, quick, 12 gelt

## Streaks and gelt

- Every golden flip adds to your streak. A Perfect flip (right in the middle of the golden moment) earns 1 extra gelt.
- Every 4 flips in a row adds 1 to your gelt multiplier, up to ×5. Burning anything resets it.
- Spend gelt in the Kitchen shop on upgrades (cast-iron pans, low flame, fire blanket, lucky oil), new kitchens and new pans.
- Stars: 3 for losing no hearts, 2 for losing one, 1 for finishing.
- Night 1 is always open. Each later night opens on its date, or as soon as you finish the night before.

## Changing the game

Everything is in `index.html`. The easy settings are in the `CONFIG` block at the top of the script: pans, food targets, speed and hearts per level, the foods, and the shop prices. Set `unlockAll: true` to open every night.

`node tests/sim.js` plays every night with a pretend child and adult player and shows how often each one wins, which is handy after changing the difficulty.

Change something, commit, and GitHub Pages updates the game in a minute or so.
