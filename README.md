# My Multimedia Learning Journey — Portfolio Website

A clean, minimal black-and-white portfolio to showcase your multimedia semester work.
No frameworks, no build tools — just HTML, CSS, and JavaScript. Upload to GitHub Pages and you're live.

---

## Folder Structure

```
portfolio/
│
├── index.html              ← The whole website (edit this to personalise)
├── css/
│   └── style.css           ← All styles
├── js/
│   └── main.js             ← Lightbox, scroll effects, nav
│
└── assets/
    ├── images/
    │   ├── photoshop/      ← ps-01.jpg, ps-02.jpg, ps-03.jpg …
    │   ├── illustrator/    ← ai-01.jpg, ai-02.jpg, ai-03.jpg …
    │   ├── animation/      ← anim-01.gif, anim-02.gif …
    │   └── final-project.jpg
    ├── videos/
    │   ├── video-01.mp4
    │   ├── video-02.mp4
    │   └── final-project.mp4
    ├── audio/
    │   ├── audio-01.mp3
    │   └── audio-02.mp3
    └── thumbnails/         ← video poster images (optional)
        ├── video-01-thumb.jpg
        ├── video-02-thumb.jpg
        └── final-thumb.jpg
```

---

## Quick Start — Editing Your Info

Open `index.html` and find these spots:

| What to change | Search for |
|---|---|
| Your name | `Your Name Here` |
| Your email | `your@email.com` |
| Your college | `Your College / University Name` |
| Your programme | `Your Course / Programme` |
| Footer credit | `© 2025 · Your Name` |
| Hero intro text | `A semester-long exploration…` |
| Project titles | `Project Title` |
| Descriptions | `Short description of what you did…` |
| Tools used | `<span>Premiere Pro</span>` etc. |

---

## Adding / Replacing Media

### Images (Photoshop, Illustrator, Animation)
1. Put your file in the matching folder, e.g. `assets/images/photoshop/ps-01.jpg`
2. The `<img src="...">` in the card already points to that path — just match the filename.
3. To add more cards, copy a `<div class="gallery-card">` block and increment the filename.

Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`

### Videos
1. Put your `.mp4` in `assets/videos/`
2. Update the `<source src="...">` in the matching `<video>` element.
3. Optionally add a poster thumbnail (first frame screenshot) to `assets/thumbnails/`.

**YouTube instead of local video?**
Comment out the `<video>` tag and uncomment the `<iframe>` line. Replace `VIDEO_ID` with the YouTube video ID (the part after `?v=`).

### Audio
1. Put your `.mp3` (or `.wav`, `.ogg`) in `assets/audio/`
2. Update the `<source src="...">` in the matching `<audio>` element.

---

## Adding More Cards

To add a 4th Photoshop card, copy this block inside `#photoshopGallery`:

```html
<div class="gallery-card" data-src="assets/images/photoshop/ps-04.jpg">
  <div class="card-thumb">
    <img src="assets/images/photoshop/ps-04.jpg" alt="Photoshop Project 4" loading="lazy" onerror="this.parentElement.classList.add('no-img')" />
    <div class="card-overlay"><span>View</span></div>
  </div>
  <div class="card-info">
    <h3>Your Title</h3>
    <p>Your description.</p>
  </div>
</div>
```

The same pattern works for Illustrator and Animation sections.

---

## Deploy to GitHub Pages (Free Hosting)

1. Create a new GitHub repository (e.g. `multimedia-portfolio`)
2. Upload all files keeping the same folder structure
3. Go to **Settings → Pages**
4. Under *Source*, select **Deploy from a branch** → `main` → `/ (root)`
5. Click Save — your site will be live at:
   `https://YOUR-USERNAME.github.io/multimedia-portfolio/`

> **Tip:** Video files can be large. GitHub has a 100 MB per-file limit.
> For videos over 50 MB, upload them to YouTube and use the iframe embed instead.

---

## File Size Tips

| Media | Recommended max | Tool |
|---|---|---|
| Images | 500 KB each | Squoosh.app (free, in-browser) |
| Videos | 50 MB each | HandBrake (free) |
| Audio | 5 MB each | Audacity export as MP3 |
| GIFs | 3 MB each | ezgif.com |

---

## Customisation

All colours live in `css/style.css` at the top inside `:root {}`. The site is intentionally black and white — if you want to add one accent colour, just change `--mid: #888` to a colour you like and it will update all the labels, tags, and secondary text at once.
