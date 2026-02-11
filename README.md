# Bone Club — Base44 Sidebar + Board (Option A)

## Run
```bash
npm install
npm run dev
```

## Board assets paths
Your `board.svg` references textures via absolute `/assets/...` paths.
In this React/Vite bundle the board lives under `/board/...` in `public`.

If your textures are currently at `public/board/assets/...`, update the SVG hrefs from:
- `/assets/textures/...` -> `/board/assets/textures/...`
- `/assets/png/...`      -> `/board/assets/png/...`

Or alternatively place the texture folders at `public/assets/...` to match the absolute paths.

The board JS fetches `./assets/svg/board.svg` relative to `/board/app.js`, which is correct.
