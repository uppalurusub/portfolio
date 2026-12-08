# Portfolio — Subrahmanyam Uppaluru

Single-page, fully responsive portfolio (HTML + CSS + vanilla JS, no build step).

## Structure
```
index.html          Markup for all sections (navbar, hero, tech strip, about, projects, contact, footer)
css/styles.css      Design tokens, components and responsive rules (900px and 600px breakpoints)
js/main.js          Mobile menu, scroll-spy, reveal animations, copy-email, footer year
assets/             Profile photo (JPG) and placeholder project thumbnails (SVG)
```

## Run locally
Open `index.html` in a browser, or serve the folder: `python -m http.server 8000`.

## Things to replace
1. **Profile photo**: `assets/profile.jpg` (hero) and `assets/profile-thumb.jpg` (About). Overwrite these files to change it.
2. **Resume**: put your PDF in `assets/` and set the `href` on `#resumeBtn` in `index.html`.
3. **Project links**: each "View project" link points to your GitHub profile. Change it to the specific repo or case study.
4. **Project images**: swap `assets/project-1.svg` … `project-3.svg` for screenshots (16:9 works best).

## Deploy
Any static host works: GitHub Pages (push to a repo, then Settings → Pages), Netlify or Vercel (drag and drop the folder).

## Accessibility
All text colours meet WCAG AA on the dark background (body text about 8.6:1, violet link text about 5.5:1, button text about 4.9:1). The page also includes a skip link, visible focus rings, 44px+ touch targets and reduced-motion support.
