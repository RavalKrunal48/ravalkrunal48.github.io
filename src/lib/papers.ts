// Publications as the site uses them: parsed from papers.bib, with the URLs of each paper's own page and PDF.
import bib from '../data/papers.bib?raw';
import { parseBib, type Paper } from './bibtex';

export type { Paper };

export const papers = parseBib(bib);

// Published work (articles and thesis), newest first; the thesis sorts after articles of the same year
export const published = papers
  .filter((p) => p.type === 'article' || p.type === 'phdthesis')
  .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || Number(a.type === 'phdthesis') - Number(b.type === 'phdthesis'));

/** Submitted manuscripts: @unpublished entries whose note says "Under review" (journal = where it was submitted) */
export const isUnderReview = (p: Paper) => p.type === 'unpublished' && /under review/i.test(p.note ?? '');
export const underReview = papers.filter(isUnderReview);

export const drafts = papers.filter((p) => p.type === 'unpublished' && !isUnderReview(p));

/** Papers with their own page on the site: published work and manuscripts under review */
export const withPage = [...published, ...underReview];

/** URL slug from the title, e.g. "tchebycheffian-b-splines-in-isogeometric-galerkin-methods" */
export const slug = (p: Paper) =>
  p.title
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** The paper's own page on this site */
export const pageUrl = (p: Paper) => `/publications/${slug(p)}/`;

/** Our copy of the PDF, if there is one */
export const pdfUrl = (p: Paper) => (p.pdf ? `/assets/pdf/${encodeURIComponent(p.pdf)}` : undefined);

/** "PhD thesis", "Under review" or "Journal article" */
export const kind = (p: Paper) => (p.type === 'phdthesis' ? 'PhD thesis' : isUnderReview(p) ? 'Under review' : 'Journal article');
