// Visual summaries ("posters") shown next to each publication, keyed by BibTeX key.
// Tiles live in src/assets/posters/<key>/<n>.webp and are built from the paper figures
// (Desktop/GIF sources, the TB-spline GIF frames, and the msLRfaultdetection figures).
// Placeholder until the real posters exist: replace `panels` with a single poster image if preferred.
// Captions are short descriptions of each figure; check them against the papers.

export interface Panel { n: number; caption: string }
export const posters: Record<string, Panel[]> = {
  biliotti2026datadriven: [
    { n: 1, caption: 'Scattered point cloud' },
    { n: 2, caption: 'Detected fault points' },
    { n: 3, caption: 'Anisotropic LR mesh' },
    { n: 4, caption: 'Reconstructed surface' },
  ],
  raval2024tchebycheffianLR: [
    { n: 1, caption: 'LR Tchebycheffian B-spline' },
    { n: 2, caption: 'Structured mesh refinement' },
    { n: 3, caption: 'Adaptive LR mesh' },
    { n: 4, caption: 'Solution with sharp layers' },
  ],
  raval2023tchebycheffian: [
    { n: 1, caption: 'Cubic B-spline basis' },
    { n: 2, caption: 'Tchebycheffian B-spline basis' },
    { n: 3, caption: 'IGA solution, example 1' },
    { n: 4, caption: 'IGA solution, example 2' },
  ],
  ravaldissertation: [
    { n: 1, caption: 'Tchebycheffian B-splines' },
    { n: 2, caption: 'LR Tchebycheffian B-spline' },
    { n: 3, caption: 'Structured refinement' },
    { n: 4, caption: 'Adaptive LR mesh' },
  ],
};
