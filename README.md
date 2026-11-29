# ravalkrunal48.github.io

Personal website of Krunal Raval: <https://ravalkrunal48.github.io>

Built with Jekyll on the [al-folio](https://github.com/alshedivat/al-folio) theme (MIT licence, see `LICENSE`).
Pushes to `master` are built by the GitHub Actions workflow in `.github/workflows/deploy.yml` and published
from the `gh-pages` branch.

## Where things live

| Content | File |
| --- | --- |
| Home page bio | `_pages/about.md` |
| Publications | `_bibliography/papers.bib` (PDFs in `assets/pdf/`, preview images in `assets/img/publication_preview/`) |
| CV page | `_data/cv.yml` |
| News items | `_news/` |
| Scientific meetings | `_pages/meetings.md` |
| Site settings, email, social links | `_config.yml` |

## Local preview

```bash
bundle install
bundle exec jekyll serve
```
