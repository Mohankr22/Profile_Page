# Mohan K R — Futuristic 3D Digital Portfolio

A responsive, recruiter-friendly static portfolio built with HTML, CSS and vanilla JavaScript. No build step or framework is required.

## Target website

**https://mohankr22.github.io/Profile_Page/**

The project-site URL is preserved in the Open Graph metadata. The repository should be `Mohankr22/Profile_Page`.

## Folder structure

```text
Profile_Page/
├── index.html
├── style.css
├── script.js
├── README.md
├── assets/
│   ├── favicon.svg
│   ├── og-image.svg
│   └── profile.png
└── resume/
    └── Mohan-K-R-Resume.pdf
```

## What's included

- Dark theme by default, plus Light and System theme options (selection is remembered in the browser).
- Clean portrait presentation with the three floating photo labels removed.
- Futuristic glow, subtle particle-network background and glass-style surfaces.
- Custom glowing cursor and trailing aura on desktop pointers.
- Interactive 3D tilt on the profile photo, project cards and skill cards.
- Gentle magnetic movement on buttons and social links.
- Responsive navigation, scroll progress and section reveal animations.
- Reduced-motion and touch-device fallbacks.
- Updated LinkedIn URL and Open Graph canonical URL.

## Run locally

Open `index.html` in a browser, or start a local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish to GitHub Pages

1. Open the repository `https://github.com/Mohankr22/Profile_Page`.
2. Extract this ZIP on your computer.
3. Upload the contents of the extracted folder (not the enclosing folder) to the repository root. Keep `assets/` and `resume/` as folders.
4. Commit the changes to the `main` branch.
5. In **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/(root)`, and save (if this is not already configured).
6. Wait for the Pages build, then visit `https://mohankr22.github.io/Profile_Page/`.

GitHub Pages expects an entry file such as `index.html` at the root of the selected publishing source. See [GitHub's Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## Update the site later

- Edit text, sections, social links and project details in `index.html`.
- Replace `assets/profile.png` to change the professional photo.
- Replace `resume/Mohan-K-R-Resume.pdf` to update the resume (keep the same filename or update its links in `index.html`).
- Add a project by copying an existing `<article class="project-card">` block and changing its content and verified links.
- Edit theme colors and visual effects in `style.css`.
- Edit theme behavior, cursor, tilt, magnetic movement and particle animation in `script.js`.

## Personal information and project links

The LinkedIn link is `https://www.linkedin.com/in/mohan-k-r-43224130a/`; GitHub profile is `https://github.com/Mohankr22`. The project cards use the GitHub profile link because exact individual repository URLs were not verified. Do not replace these with guessed repository links.
