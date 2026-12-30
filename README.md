# Relay

Move work from planning to delivery on a persistent Kanban board.

![Desktop preview](preview.png)

## Run locally

Open demo.html for the bundled offline snapshot. To work on the source, use Node 22.13+ and npm with registry access.

```sh
npm install
npm run check
npm run build
npm start
```

Open http://localhost:3000. For development use npm run dev. Edit app/page.tsx for the state and handlers, app/layout.tsx for metadata, and app/styles.css for responsive styles. The standalone snapshot is a separate build and does not automatically update when you edit source. Development and production both use the Next.js App Router. The included snapshot packages the same React view for file-based review.

## Implementation

React · Drag and Drop · Local Storage

The select and drag handlers share a single transition. Editing uses the same ID, so updates cannot create duplicates.

## Reproduce the check

Create a task, drag it to Done, reload and delete it. Check the same transition using the select control.

Run the snapshot test from this folder with Node and Playwright installed. Use npm install --no-save playwright, npx playwright install chromium, then node smoke.cjs. To use installed Chrome instead, set CHROME=1 first. This checks the bundled demo, not a development server.

## Recorded result

A production build completed with preinstalled packages. The browser scenario passed in Chrome with a desktop layout check at 1280px and a mobile width check at 390px. A clean registry install was not tested.

[Mobile capture](mobile.png) · [راهنمای فارسی](GUIDE.fa.md)

This independent portfolio sample was generated with AI assistance. It is not a commissioned client project. See LICENSE for usage terms.
