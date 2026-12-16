// Designed posters, keyed by BibTeX key. Publications without one keep the four-panel figure tiles
// (src/components/Poster.astro, captions in src/data/posters.ts) until their poster is made.
import Raval2023Tchebycheffian from './Raval2023Tchebycheffian.astro';
import Raval2024TchebycheffianLR from './Raval2024TchebycheffianLR.astro';
import Biliotti2026DataDriven from './Biliotti2026DataDriven.astro';
import RavalDissertation from './RavalDissertation.astro';
import Patrizi2026Comparison from './Patrizi2026Comparison.astro';
import Eddargani2026Quadrature from './Eddargani2026Quadrature.astro';

export const designed: Partial<Record<string, typeof Raval2023Tchebycheffian>> = {
  raval2023tchebycheffian: Raval2023Tchebycheffian,
  raval2024tchebycheffianLR: Raval2024TchebycheffianLR,
  biliotti2026datadriven: Biliotti2026DataDriven,
  ravaldissertation: RavalDissertation,
  raval2024linindeplr: Patrizi2026Comparison,
  eddargani2026quadrature: Eddargani2026Quadrature,
};
