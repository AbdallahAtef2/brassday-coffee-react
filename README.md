# Brassday Coffee

[Open the live demo](https://abdallahatef2.github.io/brassday-coffee-react/)

![Desktop preview of Brassday Coffee](media/brassday-desktop.webp)

[View the mobile portfolio screenshot](media/brassday-mobile.webp)

An independent React portfolio project for a fictional specialty coffee brand. This is not paid client work and is not an online store. The coffee bag artwork is original and built with CSS and inline SVG; the site uses no third-party images, tracking, payment, or backend.

The landing page adapts to mobile and desktop. A three-roast picker updates matching tasting notes and artwork. The compact mobile navigation supports keyboard dismissal and restores focus to the toggle.

## Run locally

Use a current Node.js LTS release (22.12+).

```sh
npm ci
npm run dev
npm run build
```

For browser checks, run `npx playwright install chromium` then `npm test`. If using system Chromium instead, set `CHROMIUM_PATH` to its executable. To regenerate the portfolio screenshots, run `CHROMIUM_PATH=/usr/bin/chromium node tests/smoke.mjs --capture` (adjust the path as needed).

## GitHub Pages deployment

The checked-in `docs/` directory is the production build for a project site with
repository slug `brassday-coffee-react`. In the repository’s **Settings → Pages**,
choose **Deploy from a branch**, select the default branch and **/docs**, then
save. No server or private environment values are required.

After changing the source, rebuild the Pages files with:

```sh
npm run build -- --base=/brassday-coffee-react/ --outDir docs --emptyOutDir
touch docs/.nojekyll
```

If you choose a different repository name, use its slug in the `--base` path.
