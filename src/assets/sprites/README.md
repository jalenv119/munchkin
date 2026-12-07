# Drop-in sprite art

The board draws every card and player with the original 16x16 pixel sprites in
`src/sprites/pixelArt.js`. To replace any of them with a real image, drop a
`.png`, `.webp`, `.gif`, `.jpg` or `.svg` file into this folder (subfolders are fine).
Vite picks it up automatically; no code changes needed.

The file name (without extension) decides what it replaces:

| File name            | Replaces                                             |
|----------------------|------------------------------------------------------|
| `d-m5.png`           | one card, by card id (see `src/engine/gameEngine.js`) |
| `slime.png`          | every card using that sprite key (see the gallery)   |
| `avatar-p1.png`      | one player's portrait, by player id                  |
| `back-door.png`      | face-down door cards (`back-treasure` for treasure)  |

Square images work best. Pixel art stays crisp (`image-rendering: pixelated`).

Preview every sprite at once by opening the app with `?sprites` in the URL,
for example `http://localhost:5173/?sprites`.

Only add art you made or have the rights to use.
