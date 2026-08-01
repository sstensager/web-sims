# web-sims

Small interactive simulators built to accompany posts on
[stensager.wordpress.com](https://stensager.wordpress.com/). Each sim is a
self-contained static page (no build step), hosted on GitHub Pages and
embedded into WordPress.com posts via iframe (WordPress.com strips raw
`<script>` tags from post content, so sims can't be pasted in directly).

Live at: https://sstensager.github.io/web-sims/

## Adding a new sim

1. Copy `sims/_template/` to `sims/<your-sim-name>/`.
2. Edit `index.html`, `style.css`, `script.js` in that folder. Pull in
   `shared/style.css` for common base styles (already wired up in the
   template).
3. Preview locally:
   ```
   python3 -m http.server 8000
   # open http://localhost:8000/sims/<your-sim-name>/
   ```
4. Add a link to it in the root `index.html` list.
5. Commit and push to `main` — GitHub Pages redeploys automatically.
6. Embed in a WordPress.com post: add a **Custom HTML** block with
   ```html
   <iframe
     src="https://sstensager.github.io/web-sims/sims/<your-sim-name>/"
     width="100%"
     height="500"
     style="border: none;"
     loading="lazy"
   ></iframe>
   ```
   Adjust `height` to fit the sim's actual content (check locally first).

## Why iframe + GitHub Pages, not CodePen

CodePen embeds work too (WordPress.com auto-embeds a CodePen URL pasted on
its own line, zero setup) and are fine for quick throwaway prototypes. But
this repo is the default path because it keeps everything version-controlled
in one place, has no per-sim hosting step once Pages is enabled, and scales
better once a sim needs more than one file or some shared helper code.
