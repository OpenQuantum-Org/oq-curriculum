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

The [Rev L.2 release](https://github.com/OpenQuantum-Org/oq-curriculum/releases/tag/qmot-85-l.2-cad) hosts the reviewed CAD kit, its SHA-256 file and the 16 original models. The files in `public/docs-assets/qmot-85-l2/` are for the website. The component and mounting tables, routing schedules, license and geometry report come from that kit. The cover uses the kit render. The five detail images show isolated parts from its GLB.

To rebuild the interactive preview, run this command from the extracted kit with gltfpack 1.3 and copy the result into the versioned asset directory.

```sh
gltfpack -kn -km -cc -vp 16 -vn 12 -i step/qMOT-85-L.glb -o assembly.glb
```

Keep the named assembly groups and parts. The viewer uses them to match selections to the component table. A Markdown page opts in with a `<figure data-cad="assembly">` around a poster image. The other view names are in `src/docs/cadScene.ts`. Check that each view opens and identifies its parts before releasing another version.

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
