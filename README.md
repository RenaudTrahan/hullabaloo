# Hullabaloo

Original party minigames to play online with friends. Each friend plays on their own device and joins a room by code; the host's browser runs the game and the others connect peer to peer (WebRTC via PeerJS).

**Snowbound Siege** is the first minigame and the showcase for the look and feel: 2 vs 2 snowball fights with forts, flags, a cracking creek and the sun melting snowballs at half time.

## Play

- Play here: same screen, up to 4 players on keyboards (WASD+Space, Arrows+Enter, IJKL+U, TFGH+R) or gamepads. Empty spots are CPUs.
- Host online room: share the 4-letter code or the invite link. Phones get a touch stick with A and B buttons.

## Develop

```
npm install
npm run build        # bundles to dist/ (static site)
npm run sim          # headless CPU-vs-CPU balance stats
```

Serve `dist/` with any static server. Useful URL options: `?auto=1` (CPU match right away), `?dur=30` (match length in seconds), `?touch=1` (force touch controls), `?peerhost=127.0.0.1&peerport=9000` (local PeerJS server, see `tools/peerserver.js`).

Tests (Playwright): `tools/flow.js` (solo menus to results), `tools/online.js` (two browsers in one online room), `tools/shot.js` (screenshots).

## Layout

- `src/snowbound/sim.js`: game rules and CPU players, runs only on the host
- `src/snowbound/view.js`: three.js arena, critters, effects, results podium
- `src/critter.js`, `src/fx.js`, `src/audio.js`, `src/input.js`, `src/net.js`: shared pieces for the next minigames
- `src/main.js`: menus, lobby, room flow, HUD
