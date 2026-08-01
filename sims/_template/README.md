# _template

Starting point for a new sim. Copy this whole folder to `sims/<your-sim-name>/`
and edit `index.html` / `style.css` / `script.js`.

## Embedding in a WordPress.com post

Once pushed and Pages is live, add a **Custom HTML** block in the post editor
with:

```html
<iframe
  src="https://sstensager.github.io/web-sims/sims/<your-sim-name>/"
  width="100%"
  height="500"
  style="border: none;"
  loading="lazy"
></iframe>
```

Adjust `height` to whatever the sim actually needs (check it locally first).
