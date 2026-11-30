# GAPPPPGRID — interactive site

A static website (HTML + CSS + JavaScript) version of the GAPPPPGRID Evaluation Framework presentation.
There is no build step and no server code: Render serves it as a free **Static Site**.

## Files
- `index.html` — page structure and content
- `styles.css` — all styling and animations
- `app.js` — interactive effects (particle hero, 3D tilt, pillar explorer, self-assessment radar, typewriter, etc.)
- `assets/` — Faithrepreneur logo and the ARC poster
- `render.yaml` — optional Render Blueprint config

## Preview on your computer
Open a terminal in this folder and run:
```
python -m http.server 8000
```
Then visit http://localhost:8000

## Deploy on Render
1. Push this folder to a new GitHub repo (Copilot in VS Code can do this: "create a GitHub repo for this folder and push it").
2. On render.com → **New +** → **Static Site** → pick the repo.
3. Settings:
   - **Build Command:** leave empty
   - **Publish Directory:** `.`
4. Click **Create Static Site**. Every future push to `main` redeploys automatically.
