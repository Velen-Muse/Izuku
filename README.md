# Personal Profile Website

A static, responsive personal profile website inspired by the layout and atmosphere of Fluxer.name. Built with HTML, CSS and vanilla JavaScript for GitHub Pages.

## Personalise it

1. Open `js/config.js`.
2. Change `siteName`, `displayName`, `handle`, `role` and `bio`.
3. Replace the entries in `badges`, `communities`, `setup`, `projects` and `socials`.
4. Add your own avatar and banner to `assets/images/`, then update `avatar` and `banner`.
5. Add an audio file to `assets/music/` and set `music.file` to its path. Browsers only allow playback after a user interaction, so the entrance screen is used as the play gesture.

## Preview locally

Open `index.html` in a browser. For a local server, run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a GitHub repository (for example, `yourusername.github.io`).
2. Upload the contents of this folder to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.

Your site will appear at `https://yourusername.github.io/` after GitHub Pages finishes deploying.

## Notes

- This is a static website. It does not have a database or admin login.
- Visitor counts, likes and live community presence need a separate backend or third-party service. The starter keeps these as placeholders instead of displaying fake live data.
- Only use music you have permission to publish. GitHub Pages is public, so uploaded audio files are publicly accessible.
