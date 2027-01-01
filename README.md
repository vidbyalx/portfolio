# Alex Visuals — portfolio starter

## Preview locally
Open `index.html` in a browser. For the best local preview, use VS Code + Live Server.

## Add your showreel
1. Upload an optimized MP4 to a video host or storage service that provides a direct MP4 URL.
2. Open `script.js`.
3. Paste the direct MP4 URL into `SHOWREEL_URL`.

The homepage showreel is muted, loops, and plays inline. Keep it short (roughly 10–25 seconds), compressed, and ideally under 10–15 MB if possible.

## Add projects
Edit the `PROJECTS` array in `script.js`. Example:

```js
{
  title: "Wedding — Ana & Vlad",
  category: "weddings", // use "events" or "weddings"
  year: "2026",
  imageUrl: "https://your-host.com/thumbnail.jpg",
  previewUrl: "https://your-host.com/preview.mp4",
  videoUrl: "https://your-host.com/full-film.mp4",
  youtubeId: ""
}
```

For YouTube, set `youtubeId` to the video ID (the part after `v=`) and leave `videoUrl` blank. For a direct MP4, set `videoUrl`. For the hover preview, use a separate short MP4 file; don't use the full-length film as the preview.

## Publish free with GitHub Pages
1. Create a GitHub account and a new public repository, e.g. `alex-visuals`.
2. Upload `index.html`, `styles.css`, and `script.js` to the repository root.
3. Go to Settings → Pages.
4. Under Build and deployment, choose "Deploy from a branch", select `main` and `/ (root)`, then Save.
5. GitHub will show the live URL after deployment.
6. Connect your own `.ro` domain later in Settings → Pages → Custom domain and follow the DNS instructions from your domain registrar.

## Important
- GitHub Pages hosts the website files, not large video files.
- Keep the full video on YouTube/Vimeo/Bunny or another video host and embed it in the site.
- For a polished portfolio, use your own project stills/thumbnails instead of generic stock images.


## Initial projects configured
The first four entries are currently categorized as `events`:
- YouTube: `hhIt9X-K6to` (landscape)
- YouTube Shorts: `bGIqk--bDk4` (vertical)
- Instagram share link: currently opens externally; replace it with a direct Reel URL if you want an embedded player.
- YouTube: `M7269ML3ieg` (landscape)

The YouTube thumbnail URLs are configured automatically. For a true hover-motion preview, add a short MP4 URL to each project's `previewUrl`; YouTube does not provide a direct MP4 preview file for this purpose.
