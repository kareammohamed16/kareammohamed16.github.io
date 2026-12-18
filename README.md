# Kaream Mohamed — portfolio site (source)

Live site: **https://kareammohamed16.github.io/**
Repository: `kareammohamed16/kareammohamed16.github.io`

This branch (`source`) holds the React + Vite source. The `main` branch holds the **built** site
(`index.html`, `assets/`, `media/`, `og-image.jpg`) and is what GitHub Pages serves. Never hand-edit
the built files on `main`; rebuild from here and copy the output over.

## Requirements

Node 22, npm 10. No other tooling.

## Media (not stored on this branch)

The six videos (~90 MB) live on `main` under `media/`. Before building, copy them into `public/media/`:

    git checkout main -- media && cp media/*.mp4 public/media/

File names, sizes and md5s are in `public/media/README.md`. **Never re-encode, trim, downscale or
re-compress these files** — the user requires the originals exactly as delivered, and the copy on
the page gives durations that match these files.

## Build

    npm install
    npm run build        # -> dist/

`dist/` is the complete static site: `index.html`, `assets/` (hashed JS/CSS/images/fonts),
`media/` (the six mp4s copied from `public/media/`) and `og-image.jpg`.

## Deploy

    npm install && npm run build
    # replace the contents of the main branch with dist/
    git checkout main
    rm -rf assets media og-image.jpg index.html
    cp -r ../kaream-export/dist/. .
    git add -A && git commit -m "Deploy" && git push origin main

GitHub Pages is configured on `main` / root with HTTPS enforced; a push triggers the build in about
30-60 seconds. Verify at https://kareammohamed16.github.io/ afterwards.

## Things a future agent must not break

- **Relative paths.** `vite.config.ts` sets `base: './'`, and the six video `src` values in
  `src/App.tsx` are relative (`media/gym.mp4`, not `/media/gym.mp4`). Keep both relative: the site
  must work at a domain root and inside a subfolder.
- **Videos never autoplay.** Each `<video>` has `preload="none"`, its `src` set in JSX, `loop`,
  `disablePictureInPicture`, `disableRemotePlayback` and no native `controls`. The only play/pause
  control is the custom button (`.km-play`, `.km-hero-play`), which calls `play()` and falls back to
  muted playback if the browser blocks unmuted play. Adding `autoplay` or native `controls` back
  would undo work the user explicitly asked for.
- **Link preview.** `index.html` carries the Open Graph / Twitter tags. `og:url` and `og:image` are
  absolute and currently point at `https://kareammohamed16.github.io/`. If the account or domain
  changes, update them and rebuild. `public/og-image.jpg` is a 1200x630 crop of
  `src/media/still-bakery-front.jpg` (`crop=720:378:0:300, scale=1200:630`).
- **Fonts** are self-hosted Cairo 400/600/700 (`src/fonts/*.woff2`), declared at the top of
  `src/style.css`. No external font requests.
- **Content rules from the user** (non-negotiable, they were set explicitly):
  no city or location name anywhere; no prices; no invented experience, clients, numbers or claims;
  the only allowed capability claim is «تصوير بجودة عالية، إضاءة ومعدات كاملة، على iPhone 17 Pro Max»;
  never name a shop and never call anyone an owner; the 3M-views figure must not appear as a number.
  Headings and eyebrows are English, body copy is Arabic (MSA + Egyptian), the page is RTL, the name
  is "Kaream Mohamed" and appears in the title, wordmark, footer and link preview.
- **Structure:** hero (poster + tap to play) -> 01 Selected Work (02 Gym: 1 film, 03 Bakery & Sweets:
  4 films) -> 04 Stills (11) -> 05 About (portrait 4:5, 128 px mobile / 150 px desktop beside the
  heading) -> 06 Process -> 07 Services -> 08 Contact. The bakery-front clip is the hero and is
  deliberately not repeated in the work list.
- **Design shell.** `.file-card` in `src/style.css` is a local stand-in for the Instinct File wrapper
  (max-width 1040 px, dark ground `#100e0b`, 14 px/24 px base). It is not a dependency.
