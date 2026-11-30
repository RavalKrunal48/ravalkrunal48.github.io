# krunal-site (prototype)

Astro rebuild of https://ravalkrunal48.github.io: a single scrolling page with a fixed sidebar and
section menu, plus one case-study page per featured project.

- `src/data/profile.ts` holds all page text (about, experience, projects, talks, awards).
- `src/data/papers.bib` holds publications. It's the same file as the Jekyll site's `_bibliography/papers.bib`.
- `src/pages/projects/*.astro` holds the project case studies. `src/components/SurfaceDemo.astro` is the three.js demo.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```
