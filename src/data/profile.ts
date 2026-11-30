// All page content apart from publications (which come from papers.bib).
// Source: Krunal's 2026 CV and the current ravalkrunal48.github.io site.

export const profile = {
  name: 'Krunal Raval',
  role: 'Algorithm Engineer · Computational geometry & simulation',
  pitch:
    'I turn spline mathematics, geometry processing and machine learning into tested software for CAD and simulation.',
  location: 'Bangalore, India',
  email: 'ravalkrunal48@gmail.com',
  socials: [
    { label: 'GitHub', icon: 'github', href: 'https://github.com/RavalKrunal48' },
    // TODO: confirm handle — the old site uses krunal-raval-514875b3, the 2026 CV says krunal-raval
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/krunal-raval-514875b3' },
    { label: 'Google Scholar', icon: 'scholar', href: 'https://scholar.google.com/citations?user=43eQuaUAAAAJ' },
    { label: 'ORCID', icon: 'orcid', href: 'https://orcid.org/0000-0002-7036-7508' },
    { label: 'Email', icon: 'mail', href: 'mailto:ravalkrunal48@gmail.com' },
  ],
};

export const about = [
  'I am a computational geometry and simulation engineer with eight years of R&D across academia and industry. At **Hanomi AI** I build the geometric algorithms and the evaluation benchmark behind automated 2D drawing generation from 3D CAD models: B-rep feature handling, pose matching of similar parts, and hybrid rule-based and vision-language-model components.',
  'Before that I worked on spline-based simulation, adaptive meshing and learning-based surface reconstruction as a postdoctoral researcher at the **University of Florence** and as a Marie Skłodowska-Curie PhD fellow at the **University of Rome “Tor Vergata”**, with research stays at SINTEF Digital in Oslo and the University of Strathclyde.',
  'I care about the step from mathematics to software that people rely on: clear benchmarks, reproducible experiments, and code that is tested against the cases that matter.',
];

export interface Job {
  period: string;
  title: string;
  org: string;
  place?: string;
  points: string[];
  tags?: string[];
}

export const experience: Job[] = [
  {
    period: '2026 — Now',
    title: 'Algorithm Engineer',
    org: 'Hanomi AI',
    place: 'Bangalore',
    points: [
      'Built the company’s drawing-capability benchmark (about 320 reviewed parts), scoring completeness and drafter effort with cause-level loss attribution; run before every deployment.',
      'Developed closed-form pose matching for similar B-rep parts (principal axes of inertia, symmetry-candidate scoring), with global registration as fallback.',
      'Built a hybrid B-rep rules + vision-language-model pipeline that keeps non-functional features off drawings, verified by full-corpus A/B tests.',
    ],
    tags: ['B-rep', 'Python', 'OpenCASCADE', 'VLMs', 'Benchmarking'],
  },
  {
    period: '2024 — 2025',
    title: 'Postdoctoral Researcher',
    org: 'University of Florence',
    place: 'Italy',
    points: [
      'Led an anisotropic adaptive refinement module in the open-source C++ library G+Smo for surface reconstruction from 3D point clouds.',
      'Developed a neural-network approach to quasi-conformal parameterization of point clouds.',
    ],
    tags: ['C++', 'G+Smo', 'LR B-splines', 'PyTorch'],
  },
  {
    period: '2020 — 2024',
    title: 'Doctoral Researcher, Marie Skłodowska-Curie Fellow',
    org: 'University of Rome “Tor Vergata”',
    place: 'Italy',
    points: [
      'Designed Tchebycheffian B-spline solution spaces that improved accuracy and efficiency of heat-transfer and fluid-flow simulations.',
      'Developed adaptive refinement on locally refined meshes; built a MATLAB isogeometric analysis toolbox with parallel assembly.',
      'Research stays at SINTEF Digital, Oslo (2022, 2023) and University of Strathclyde, Glasgow (2022).',
    ],
    tags: ['Isogeometric analysis', 'MATLAB', 'PDEs'],
  },
  {
    period: '2018 — 2020',
    title: 'Research Assistant',
    org: 'Ruhr University Bochum',
    place: 'Germany',
    points: [
      'Built a multi-patch isogeometric simulation of mechanized tunnelling in Kratos Multiphysics, validated against FEM; wrote a C++ T-mesh reader for Rhino models.',
    ],
    tags: ['Kratos', 'Python', 'C++', 'FEM'],
  },
];

export const education = [
  { period: '2020 — 2024', title: 'PhD in Mathematics', org: 'University of Rome “Tor Vergata”' },
  { period: '2017 — 2019', title: 'MSc in Computational Engineering', org: 'Ruhr University Bochum' },
  { period: '2013 — 2017', title: 'BE in Mechanical Engineering', org: 'Gujarat Technological University' },
];

export interface Project {
  slug?: string; // has its own page when set
  title: string;
  year: string;
  summary: string;
  tags: string[];
  link?: { label: string; href: string };
}

export const projects: Project[] = [
  {
    slug: 'point-cloud-surface-fitting',
    title: 'Adaptive spline surfaces from scattered point clouds',
    year: '2025',
    summary:
      'Data-driven anisotropic refinement of LR B-splines that places detail where the data needs it, implemented in G+Smo. Published in Computer-Aided Design (2026).',
    tags: ['LR B-splines', 'C++', 'Point clouds'],
  },
  {
    title: 'Drawing-capability benchmark for CAD-to-drawing automation',
    year: '2026',
    summary:
      'A reviewed benchmark of ~320 parts that scores generated drawings for completeness and drafter effort, with losses attributed to their cause. The release gate for every deployment.',
    tags: ['Evaluation', 'Python', 'Industry'],
  },
  {
    title: 'Pose matching for similar B-rep parts',
    year: '2026',
    summary:
      'Closed-form alignment from exact inertia axes with symmetry-candidate scoring and ambiguity flags, falling back to global registration only when needed.',
    tags: ['B-rep', 'Registration', 'Geometry'],
  },
  {
    title: 'Tchebycheffian B-splines for isogeometric analysis',
    year: '2023 — 2024',
    summary:
      'Spline spaces mixing polynomials with exponential and trigonometric functions, plus adaptive refinement on locally refined meshes, for more accurate PDE solutions per degree of freedom.',
    tags: ['IGA', 'MATLAB', 'Numerical PDEs'],
    link: { label: 'Paper', href: 'https://doi.org/10.1016/j.cma.2022.115648' },
  },
];

export const talks = [
  { date: 'Sep 2024', event: 'Fourth Conference of Young Applied Mathematicians (YAMC24)', place: 'Rome' },
  { date: 'Jul 2023', event: 'SIAM Conference on Computational Geometric Design — mini-symposium organiser', place: 'Genoa' },
  { date: 'Jun 2023', event: 'International Conference on Isogeometric Analysis (IGA 2023)', place: 'Lyon' },
  { date: 'Mar 2023', event: 'SIAM Conference on Computational Science and Engineering (CSE23)', place: 'Amsterdam' },
  { date: 'Sep 2023', event: 'Third Conference of Young Applied Mathematicians — mini-symposium organiser', place: 'Siena' },
  { date: 'Jun 2022', event: 'ECCOMAS Congress 2022', place: 'Oslo' },
].sort((a, b) => Date.parse('1 ' + b.date) - Date.parse('1 ' + a.date));

export const awards = [
  'Marie Skłodowska-Curie PhD Fellowship, GRAPES network (2020 — 2023)',
  'FAIR foundation research grant (2024 — 2025)',
  'Italian Research Centre on HPC, Big Data and Quantum Computing grant (2023 — 2024)',
  'SIAM travel award (2023) · CIME summer-school grant (2024)',
];
