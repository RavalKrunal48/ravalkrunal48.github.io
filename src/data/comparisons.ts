// Side-by-side comparisons for each paper's own page: the paper's method next to the standard ones,
// built only from the paper's figures (cropped, never redrawn) and its numbers.
// Images live in src/assets/comparisons/<bibkey>/<file>.png; regenerate them from the PDFs, not by hand.
// Numbers: copied from the paper's tables, figure labels or text (location in `source`). Do not round or derive.

export interface Method {
  name: string;
  /** The paper's own method: shown in the accent colour */
  ours?: boolean;
  /** One image per row, in row order */
  panels: string[];
  /** Short line under the column, e.g. mesh and degrees of freedom */
  note?: string;
}

export interface Comparison {
  title: string;
  /** One or two sentences; facts and wording from the paper */
  text: string;
  /** Columns shown side by side; every method has one panel per row */
  methods?: Method[];
  /** What each row shows, e.g. "solution", "seen from above" */
  rows?: string[];
  /** CSS aspect ratio of each row, so the panels line up across columns */
  aspect?: string[];
  /** 'rows': one method per row with its panels side by side (as in the paper's figure), for two tall panels */
  layout?: 'columns' | 'rows';
  /** Figures shown on their own (for table-led comparisons) */
  figures?: { src: string; alt: string; width?: string }[];
  /** Colour key for the panels, in the source's own colours (e.g. polynomial degree) */
  legend?: { title: string; items: { label: string; color: string }[] };
  /** Numbers from the paper; values like "7.9294e-04" are typeset as 7.9294 × 10⁻⁴ */
  table?: { head: string[]; rows: string[][]; oursRow?: number; oursCol?: number };
  source: string;
}

export const comparisons: Record<string, Comparison[]> = {
  raval2023tchebycheffian: [
    {
      title: 'Sharp layers without stabilization',
      text:
        'Advection–diffusion with global Péclet number 10⁴, degree 6 in both directions (case study 5). On a 50 × 50 mesh, TB-splines with exponential functions capture the internal and boundary layers with no stabilization. Plain B-splines on this mesh would show “huge spurious oscillations”; with SUPG stabilization the solution is “too smooth” and the layers are less accurately localized. Plain B-splines localize them accurately on a 1500 × 1500 mesh, “at a very high cost”.',
      methods: [
        { name: 'TB-splines, no stabilization', ours: true, panels: ['c5-tb-3d', 'c5-tb-top'], note: '50 × 50 mesh · 3,136 dof' },
        { name: 'B-splines with SUPG stabilization', panels: ['c5-supg-3d', 'c5-supg-top'], note: '50 × 50 mesh · 3,136 dof' },
        { name: 'B-splines, very fine mesh', panels: ['c5-fine-3d', 'c5-fine-top'], note: '1500 × 1500 mesh · 2,268,036 dof' },
      ],
      rows: ['solution', 'seen from above'],
      aspect: ['5 / 4', '1 / 1'],
      source: 'Fig. 18 and Section 4.5 (case study 5) of the paper.',
    },
    {
      title: 'Exact geometry, smaller error',
      text:
        'A Poisson problem on a domain bounded by circular arcs (case study 1). TB-splines with trigonometric functions represent this geometry exactly. Compared with polynomial B-splines of the same degree and the same number of degrees of freedom, their L∞ error is smaller at every refinement level.',
      figures: [
        { src: 'c1-geometry', alt: 'The domain and its geometry map, made of curves with phases β and 2β (Fig. 6, left).', width: '17rem' },
        { src: 'c1-solution', alt: 'The TB-spline solution with m = 8 and 144 degrees of freedom (Fig. 6, right).', width: '9rem' },
      ],
      table: {
        head: ['Intervals m', 'dof', 'TB-splines', 'B-splines'],
        rows: [
          ['1', '25', '7.9294e-04', '5.0629e-03'],
          ['2', '36', '3.4854e-04', '5.9308e-04'],
          ['4', '64', '2.9655e-05', '8.4760e-05'],
          ['8', '144', '8.3556e-07', '2.7812e-06'],
          ['16', '400', '2.6336e-08', '9.2305e-08'],
          ['32', '1296', '8.4881e-10', '2.9782e-09'],
        ],
        oursCol: 2,
      },
      source: 'Fig. 6 and Table 1 (L∞ error, degree 4) of the paper.',
    },
  ],

  raval2024tchebycheffianLR: [
    {
      title: 'Sharp layers on a locally refined mesh, without stabilization',
      text:
        'Advection–diffusion with global Péclet number 10⁴, degree 4 (case study 3). On the same LR-mesh M2, LR TB-splines need no stabilization. Plain LR B-splines on this mesh would show “huge spurious oscillations”; with SUPG stabilization the solution is “too smooth, resulting in a poor localization of the internal and boundary layers”. Unstabilized LR B-splines localize the layers accurately on the much finer mesh M6, “at a very high cost”.',
      methods: [
        { name: 'LR TB-splines, no stabilization', ours: true, panels: ['cs3-mesh-m2', 'cs3-tb-3d', 'cs3-tb-top'], note: 'LR-mesh M2 · 6,957 dof' },
        { name: 'LR B-splines with SUPG stabilization', panels: ['cs3-mesh-m2', 'cs3-supg-3d', 'cs3-supg-top'], note: 'LR-mesh M2 · 6,957 dof' },
        { name: 'LR B-splines, very fine mesh', panels: ['cs3-mesh-m6', 'cs3-fine-3d', 'cs3-fine-top'], note: 'LR-mesh M6 · 121,283 dof' },
      ],
      rows: ['LR-mesh', 'solution', 'seen from above'],
      aspect: ['1 / 1', '5 / 4', '1 / 1'],
      source: 'Figs. 18–19, Table 4 and Section 5.3 (case study 3) of the paper.',
    },
    {
      title: 'Local refinement converges faster',
      text:
        'A Poisson problem with a sharp layer along an arc, degree 2 (case study 1). The L∞ error against the number of degrees of freedom: TB-splines on LR-meshes converge faster than on tensor meshes of the same resolution, and their error is smaller than that of B-splines, especially on the coarser meshes.',
      figures: [{ src: 'cs1-convergence', alt: 'Convergence plot of the L∞ error against dof for B-splines, TB-splines, LR B-splines and LR TB-splines (Fig. 14).', width: '30rem' }],
      source: 'Fig. 14, Table 3 and Section 5.1 (case study 1) of the paper.',
    },
  ],

  biliotti2026datadriven: [
    {
      title: 'Wind-turbine blade: three kinds of local refinement',
      text:
        'The three surfaces are fitted to the same blade point cloud and refined around the same detected feature points; only the spline space and its refinement differ. The anisotropic LR B-spline surface uses the fewest degrees of freedom and is the only one with smooth reflection lines across the whole surface; the THB-spline surface shows artifacts in the lower part of the blade. THB-splines are the fastest of the three.',
      methods: [
        { name: 'THB-splines', panels: ['turbine-reflection-thb', 'turbine-mesh-thb'] },
        { name: 'Isotropic LR B-splines', panels: ['turbine-reflection-iso', 'turbine-mesh-iso'] },
        { name: 'Anisotropic LR B-splines', ours: true, panels: ['turbine-reflection-aniso', 'turbine-mesh-aniso'] },
      ],
      rows: ['reflection lines, with close-up', 'mesh'],
      aspect: ['2 / 1', '1 / 1'],
      table: {
        head: ['', 'NDOF', 'RMSE', 'ME', 'Total time'],
        rows: [
          ['THB-splines', '35,798', '6.07171e-03', '5.5804e-02', '20.2 s'],
          ['Isotropic LR B-splines', '39,684', '3.87792e-03', '3.8930e-02', '70.3 s'],
          ['Anisotropic LR B-splines', '29,694', '3.88766e-03', '3.8930e-02', '39.4 s'],
        ],
        oursRow: 2,
      },
      source: 'Figs. 18–19, Table 3 and Section 5.3.3 of the paper.',
    },
    {
      title: 'Human head: refining at detected features instead of by error',
      text:
        'Error-based refinement (EB) solves the fitting problem after every refinement step; the proposed approach (NFD) refines around the feature points found by the network and solves it only once. Both give comparable errors, but NFD refines more locally around the eyes, nose and mouth, with fewer than half the degrees of freedom, in about half the time.',
      methods: [
        { name: 'Error-based refinement (EB)', panels: ['head-surface-eb', 'head-mesh-eb'] },
        { name: 'Feature-driven refinement (NFD)', ours: true, panels: ['head-surface-nfd', 'head-mesh-nfd'] },
      ],
      rows: ['surface and mesh', 'mesh'],
      aspect: ['5 / 8', '1 / 1'],
      layout: 'rows',
      table: {
        head: ['', 'NDOF', 'RMSE', 'ME', 'Total time'],
        rows: [
          ['Error-based (EB)', '14,432', '8.4273e-2', '5.4449e-1', '5.0 s'],
          ['Feature-driven (NFD)', '6,991', '8.1774e-2', '4.3270e-1', '2.6 s'],
        ],
        oursRow: 1,
      },
      source: 'Fig. 9, Table 1 and Section 5.1.2 of the paper.',
    },
    {
      title: 'Branch cut function: the best case',
      text:
        'A function whose four faults are aligned with the parameter directions; the paper calls it “a best-case scenario rarely encountered in practice”. With similar errors, anisotropic LR refinement needs less than a tenth of the degrees of freedom.',
      methods: [
        { name: 'THB-splines', panels: ['branch-surface-thb', 'branch-mesh-thb'] },
        { name: 'Isotropic LR B-splines', panels: ['branch-surface-iso', 'branch-mesh-iso'] },
        { name: 'Anisotropic LR B-splines', ours: true, panels: ['branch-surface-aniso', 'branch-mesh-aniso'] },
      ],
      rows: ['surface and mesh', 'mesh'],
      aspect: ['5 / 6', '1 / 1'],
      table: {
        head: ['', 'NDOF', 'RMSE', 'ME'],
        rows: [
          ['THB-splines', '13,033', '6.1398e-02', '2.0408'],
          ['Isotropic LR B-splines', '13,131', '6.13985e-02', '2.0277'],
          ['Anisotropic LR B-splines', '1,310', '6.22994e-02', '2.0277'],
        ],
        oursRow: 2,
      },
      source: 'Fig. 16, Table 3 and Section 5.3.1 of the paper.',
    },
  ],

  // The thesis: only Chapter 5 (non-uniform degree LR B-splines); Chapters 3 and 4 are the 2023 and 2024 papers
  ravaldissertation: [
    {
      title: 'Sharp layers: high degree only near the layers',
      text:
        'Advection–diffusion with diffusion 10⁻⁶ and the flow at 45° (case study 10), all with SUPG stabilization. Alternating local degree elevation and local mesh refinement (hp-refinement) raises the degree up to 6 near the internal and boundary layers and keeps degree 2 away from them. Against uniform-degree h-refinement at a similar number of degrees of freedom, its solution has the smallest over- and undershoot, and it needs fewer quadrature points to assemble than degree 2 everywhere, and far fewer than degree 6 everywhere.',
      methods: [
        { name: 'hp-refinement', ours: true, panels: ['cs10-mesh-hp'], note: 'LR-mesh M8 · degrees 2 to 6' },
        { name: 'h-refinement, degree 2', panels: ['cs10-mesh-h2'], note: 'LR-mesh M6' },
        { name: 'h-refinement, degree 6', panels: ['cs10-mesh-h6'], note: 'LR-mesh M5' },
      ],
      rows: ['LR-mesh'],
      aspect: ['1 / 1'],
      legend: {
        title: 'Degree',
        items: [
          { label: '2', color: '#d85218' },
          { label: '3', color: '#ecb01f' },
          { label: '4', color: '#7d2e8d' },
          { label: '5', color: '#76ab2f' },
          { label: '6', color: '#4cbded' },
        ],
      },
      table: {
        head: ['', 'Degree', 'dof', 'Quadrature points', 'Max', 'Min'],
        rows: [
          ['hp-refinement', '2 to 6', '21,685', '157,976', '1.0044', '-6.1310e-03'],
          ['h-refinement', '2', '19,246', '185,004', '1.0634', '-5.9012e-02'],
          ['h-refinement', '6', '19,243', '983,479', '1.0073', '-7.3458e-03'],
        ],
        oursRow: 0,
      },
      source: 'Fig. 5.11, Table 5.1 and Section 5.3.2 (case study 10) of the thesis. Max and min: the extreme values of the solution near the layers, ideally 1 and 0.',
    },
    {
      title: 'Smooth solution: low degree first, higher degree later',
      text:
        'A Poisson problem with the smooth solution sin(2πx) cos(2πy) (case study 9), where local refinement helps little and higher degree helps most. hp-refinement starts from degree 2 and raises the degree step by step up to 6. Per degree of freedom it converges faster than h-refinement of degree up to 4, while for degrees 5 and 6 “the convergence appears to be slower, possibly due to lower smoothness”. For similar accuracy it needs fewer quadrature points than h-refinement of higher degree.',
      figures: [
        { src: 'cs9-error-dof', alt: 'Relative H1-seminorm error against degrees of freedom for h-refinement of degree 2 to 5 and hp-refinement of degree 2 to 6 (Fig. 5.10a).', width: '32rem' },
        { src: 'cs9-error-nqp', alt: 'Relative H1-seminorm error against the number of quadrature points (Fig. 5.10b).', width: '20rem' },
      ],
      source: 'Fig. 5.10 and Section 5.3.1 (case study 9) of the thesis. Left: error against degrees of freedom; right: error against quadrature points.',
    },
  ],

  raval2024linindeplr: [
    {
      title: 'Structured refinement can lose linear independence',
      text:
        "Case study 0: a Poisson problem with four peaks, bidegree (4, 4). After five steps of structured refinement the mesh carries 348 LR B-splines, while its spline space has dimension 346: the two LR B-splines whose supports are marked in red are combinations of the others. N2S2 and EG refinement rule this out, as they guarantee local linear independence by construction. To the authors' knowledge, this is the first linear dependence reported under automatic, error-driven structured refinement.",
      figures: [
        { src: 'cs0-dependent-a', alt: 'Structured LR mesh of bidegree (4, 4) with the support of the first linearly dependent LR B-spline marked in red (Fig. 11b).', width: '15rem' },
        { src: 'cs0-dependent-b', alt: 'The same mesh with the support of the second linearly dependent LR B-spline marked in red (Fig. 11b).', width: '15rem' },
      ],
      source: 'Fig. 11(b), Section 3.1 and Appendix A (case study 0) of the paper.',
    },
    {
      title: 'Degrees of freedom on the four benchmarks',
      text:
        'Final LR meshes of bidegree (2, 2). Guaranteeing local linear independence (N2S2), and grading as well (EG), usually costs more degrees of freedom than structured refinement, but the increase is generally moderate and the convergence is substantially similar. In case study 1 the EG mesh is refined less at the finest level, so it has the fewest.',
      table: {
        head: ['Final mesh', 'Structured', 'N2S2', 'EG'],
        rows: [
          ['One internal layer (case study 1)', '16,267', '17,591', '12,323'],
          ['Multiple internal layers (case study 2)', '154,348', '222,302', '146,960'],
          ['Kellogg problem (case study 3)', '125,552', '143,856', '153,440'],
          ['Advection–diffusion (case study 4)', '50,470', '52,816', '51,676'],
        ],
      },
      source: 'Figs. 13, 16, 20 and 23, Sections 3.2–3.5 and the conclusion of the paper.',
    },
  ],
};
