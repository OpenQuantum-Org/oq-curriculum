# OpenQuantum Documentation

This repository contains the self-hosted OpenQuantum documentation site intended for `docs.open-quantum.org`.

The site is a Vite + React documentation app. Documentation pages live in Markdown under `src/docs/content`, and static documentation assets live under `public/docs-assets`.

## Local Development

```bash
npm install
npm run dev
```

The dev server prints a local URL. Open that URL to preview the docs.

## Editing Documentation

- Add or edit Markdown files in `src/docs/content`.
- Update `src/docs/content/SUMMARY.md` to control the sidebar order.
- Put images, videos, and other large static files in `public/docs-assets`.
- Link local images from Markdown using their relative GitBook-style paths when possible. The app rewrites them to `/docs-assets/...`.

### Mechanical CAD

[Full System CAD](https://docs.open-quantum.org/blueprints/full-system-cad) offers one [assembly STEP](https://github.com/OpenQuantum-Org/oq-curriculum/releases/download/qmot-85-cad/qMOT-85.step). The viewer loads the compressed model in `public/docs-assets/qmot-85/` on demand. Keep the assembly groups and part references synchronized with the STEP, including the separate **Optomechanical rig** group.

For a 3D preview, wrap the matching image in a `<figure data-cad="assembly">` element. View names and filters live in `src/docs/cadScene.ts`. Check that each view opens and that selecting a part shows the matching STEP reference.

## Checks

```bash
npm run lint
npm run build
```

## Cloudflare Pages

Create a Cloudflare Pages project connected to this repository.

- Framework preset: `React (Vite)`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: leave blank unless this repository becomes a monorepo
- Production branch: `main`
- Deploy command: leave blank. Cloudflare Pages deploys the `dist` output automatically after the build.

After the first deployment, add `docs.open-quantum.org` as a custom domain on the Pages project. If `open-quantum.org` is already managed in Cloudflare, Cloudflare can create the needed DNS record during the custom-domain flow.

The production Workers build serves `index.html` for deep documentation URLs. Keep `public/_redirects` for retired blueprints so existing bookmarks reach the current mechanical model.
