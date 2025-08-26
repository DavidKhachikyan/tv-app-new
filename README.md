# TV App Task (React + Vite)

Implements the assignment:
- Left hover menu with animated reveal
- Featured hero section with image → (after 2 seconds) background video playback
- "Trending Now" carousel with 8 covers per view, mouse drag + arrows
- Clicking a card updates the featured section, saves last clicked ID in `sessionStorage`, and is surfaced first on next load
- Data loaded from `public/data/data.json`

## Run locally

```bash
npm i
npm run dev
```

Then open the printed local URL in the browser.

## Assets

Place all provided images into `public/assets/`. Filenames should match the names in `public/data/data.json`.
This repo ships *placeholder* images so the UI runs even without the real assets. To use the official assets,
just overwrite the files in `public/assets/` with the ones from the task package.