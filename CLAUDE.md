# OpenQuantum curriculum

- **Rules:** read `CONTENT_STYLE.md` before editing anything under
  `src/docs/content/` or the figures. Chapter 0 is the exemplar.
- **Checks:** `npx tsc -b && npx eslint src/docs`, once, after code changes.
- **Figures:** static ones in `src/docs/StaticFigures.tsx` (register in
  `FIGURES`), interactive ones in `src/docs/InteractivePlots.tsx`.
- **Branch:** work on `v2`; never touch `main`.
