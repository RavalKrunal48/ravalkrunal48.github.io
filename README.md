# ravalkrunal48.github.io

Personal website of Krunal Raval: <https://ravalkrunal48.github.io>

Built with Astro: a single scrolling page with a fixed sidebar and section menu, plus one case-study page
per featured project. Pushes to `master` are built and published by `.github/workflows/deploy.yml`.
The previous Jekyll (al-folio) site is preserved at the tag `site-2024-snapshot` and branch `archive/site-pre-2026`.

- `src/data/profile.ts` holds all page text (about, experience, projects, talks, awards).
- `src/data/papers.bib` holds publications; `src/data/posters.ts` and `src/assets/posters/` hold their figure panels.
- `src/assets/logos/` holds organisation logos (sources in `SOURCES.md`); `public/assets/pdf/` holds paper PDFs.
- `src/pages/projects/*.astro` holds the project case studies. `src/components/SurfaceDemo.astro` is the three.js demo.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```
