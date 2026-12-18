# Development

The site is plain HTML, CSS and JS served by GitHub Pages.

```bash
python3 -m http.server 8080      # or: npx serve .
```

Open `http://localhost:8080`. It must be served over HTTP: opening the files directly breaks `links.json`, the
version badge and the guide.

Check at phone (360px), tablet (768px) and desktop widths:

- `index.html` — first screen, install cards, videos (shown once `links.json` has an overview address)
- `videos.html` — still pictures, play, desktop and phone versions
- `guideline.html`, `changelog.html` — rendered from `content/`
- `pricing.html` — rendered from `pricing.json`
