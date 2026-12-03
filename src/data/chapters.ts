// What each chapter of the thesis covers, for its page. Chapters that became papers link to the paper's page;
// the rest get a one-line summary in the thesis's own terms. Titles are the thesis's chapter titles.

export interface Chapter {
  n: string;
  title: string;
  /** BibTeX key of the paper this chapter was published as */
  paper?: string;
  text?: string;
}

export const chapters: Record<string, Chapter[]> = {
  ravaldissertation: [
    {
      n: '1–2',
      title: 'Preliminaries and a primer on Tchebycheffian splines',
      text: 'Polynomial B-splines, isogeometric Galerkin methods, Tchebycheff spaces and Tchebycheffian B-splines.',
    },
    { n: '3', title: 'Isogeometric analysis with Tchebycheffian B-splines', paper: 'raval2023tchebycheffian' },
    { n: '4', title: 'Locally refined Tchebycheffian B-splines', paper: 'raval2024tchebycheffianLR' },
    {
      n: '5',
      title: 'Non-uniform degree LR-splines',
      text: 'LR B-splines whose polynomial degree can differ from one B-spline to the next. Combining local degree elevation with local knot insertion gives local hp-refinement, and the refined spaces stay nested. The poster and comparisons below are from this chapter.',
    },
  ],
};
