// Visual summaries ("posters") shown next to each publication, keyed by BibTeX key.
// Tiles live in src/assets/posters/<key>/<n>.webp and are built from the paper figures
// (Desktop/GIF sources, the TB-spline GIF frames, and the msLRfaultdetection figures).
// Placeholder until the real posters exist: replace `panels` with a single poster image if preferred.
// Captions are short descriptions of each figure; check them against the papers.

export interface Panel { n: number; caption: string }
export const posters: Record<string, Panel[]> = {
  ravaldissertation: [
    { n: 1, caption: 'Tchebycheffian B-splines' },
    { n: 2, caption: 'LR Tchebycheffian B-spline' },
    { n: 3, caption: 'Structured refinement' },
    { n: 4, caption: 'Adaptive LR mesh' },
  ],
};
