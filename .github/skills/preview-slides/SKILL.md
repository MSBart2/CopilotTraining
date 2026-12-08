---
name: preview-slides
description: Start the local CopilotTraining homepage and slide preview server (slides/scripts/preview-index.mjs) without rebuilding decks first, so the user can browse and review talks and workshops at http://127.0.0.1:8080/. Triggers - start preview, preview slides, open slide index, serve slides, start the deck, local preview.
infer: true
---

# Preview Slides

Start the local slide index (`slides/scripts/preview-index.mjs`) so the user can browse the homepage, open decks, and review speaker notes in a browser without rebuilding every deck first.

## Workflow

1. **Check whether the server is already running** on port `8080` (or the requested port):
   ```powershell
   try { (Invoke-WebRequest -UseBasicParsing -Uri http://127.0.0.1:8080/ -TimeoutSec 2).StatusCode } catch { "down" }
   ```
   If it returns `200`, skip starting a second process and return the URLs directly.

2. **Start the preview server without building:**
   Run `npm run preview:index` from `slides/` in detached background mode (`mode: "async"`, `detach: true`; pass `-- --port <N>` when a custom port is requested):
   ```powershell
   Set-Location slides; npm run preview:index
   ```
   Do **not** run `npm run build:native` unless:
   - the user explicitly asks to rebuild, or
   - `slides/dist/` (or the specific requested deck `slides/dist/<tech-talks|workshop>/<slug>/index.html`) does not exist yet and would return `404`.

3. **Verify readiness** with a quick HTTP check against `http://127.0.0.1:8080/` (expect `200`), then return:
   - Homepage: `http://127.0.0.1:8080/`
   - If the user named a talk or workshop slug, its direct links:
     - Deck: `http://127.0.0.1:8080/<tech-talks|workshop>/<slug>/`
     - Speaker notes: `http://127.0.0.1:8080/<tech-talks|workshop>/<slug>/notes.html`

## Presenter keys

- `N` — synced speaker notes window
- `F` — full screen
- `O` — slide overview grid
- `R` — replay current slide animation
