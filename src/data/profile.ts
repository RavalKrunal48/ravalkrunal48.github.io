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

export interface Meeting {
  dates: string;
  year: number;
  event: string;
  href: string;
  place: string;
  role?: string;
  extra?: { label: string; href: string };
}

// Complete list from the previous site's Scientific Meetings page. Roles come from the CV and old news items.
export const meetings: Meeting[] = [
  { dates: '23–27 Sep', year: 2024, event: 'CIME Summer School on High-Dimensional Approximation', href: 'https://www.mat.uniroma2.it/~speleers/cime2024/', place: 'Cetraro, Italy', role: 'CIME grant' },
  { dates: '16–20 Sep', year: 2024, event: 'Fourth Conference of Young Applied Mathematicians (YAMC24)', href: 'https://www.yamc.it/', place: 'Rome, Italy', role: 'Talk' },
  { dates: '8–12 Jul', year: 2024, event: 'Isogeometric Analysis: Theory, Applications, and New Trends', href: 'https://isoa.lakecomoschool.org/', place: 'Lake Como School of Advanced Studies, Como, Italy' },
  { dates: '22–23 Feb', year: 2024, event: 'Workshop on Multiscale Modelling & Engineering Applications', href: 'https://sites.google.com/uniroma1.it/workshop2024-spoke-6-icsc/home-page?authuser=0', place: 'Centro Nazionale di Ricerca in HPC, Big Data and Quantum Computing, Rome, Italy' },
  { dates: '18–22 Sep', year: 2023, event: 'Third Conference of Young Applied Mathematicians (YAMC23)', href: 'https://www.yamc.it/home', place: 'Siena, Italy', role: 'Mini-symposium organiser' },
  { dates: '4–8 Sep', year: 2023, event: 'GRAPES Learning Week II: Industrial skills and advanced topics on ML', href: 'http://grapes-network.eu/event/learning-week-ii/', place: 'Institut de Matemàtiques, University of Barcelona, Spain' },
  { dates: '3–5 Jul', year: 2023, event: 'SIAM Conference on Computational Geometric Design (GD23)', href: 'https://www.siam.org/conferences/cm/conference/gd23', place: 'Genoa, Italy', role: 'Mini-symposium organiser' },
  { dates: '18–21 Jun', year: 2023, event: 'Eleventh International Conference on Isogeometric Analysis (IGA 2023)', href: 'https://iga2023.sciencesconf.org/', place: 'Lyon, France', role: 'Talk' },
  { dates: '26 Feb – 3 Mar', year: 2023, event: 'SIAM Conference on Computational Science and Engineering (CSE23)', href: 'https://www.siam.org/conferences/cm/conference/cse23', place: 'Amsterdam, Netherlands', role: 'Talk', extra: { label: 'Abstract', href: 'https://meetings.siam.org/sess/dsp_programsess.cfm?SESSIONCODE=75663' } },
  { dates: '14–17 Feb', year: 2023, event: 'GRAPES Software & Industrial Workshop II and ESR Days', href: 'http://grapes-network.eu/event/software-industrial-workshop-ii-and-esr-days/', place: 'Athens, Greece', role: 'Organiser, ESR Days' },
  { dates: '5–9 Sep', year: 2022, event: 'INdAM Meeting: Approximation Theory and Numerical Analysis meet Algebra, Geometry, Topology', href: 'https://sites.google.com/view/splinescortona2022/', place: 'Cortona, Italy' },
  { dates: '13–17 Jun', year: 2022, event: 'GRAPES Doctoral School II', href: 'http://grapes-network.eu/event/doctoral-school-ii/', place: 'Università della Svizzera italiana, Lugano, Switzerland' },
  { dates: '5–9 Jun', year: 2022, event: '8th European Congress on Computational Methods in Applied Sciences and Engineering (ECCOMAS 2022)', href: 'https://www.eccomas2022.org/frontal/introduction.asp', place: 'Oslo, Norway', role: 'Talk' },
  { dates: '6–8 Apr', year: 2022, event: 'Calcolo scientifico e modelli matematici: alla ricerca delle cose nascoste attraverso le cose manifeste', href: 'https://www1.mat.uniroma1.it/ricerca/convegni/2022/CS2022/info.html#program', place: 'CNR, Rome, Italy' },
  { dates: '26–29 Sep', year: 2021, event: 'Virtual International Conference on Isogeometric Analysis (IGA 2021)', href: 'https://iga2021.sciencesconf.org/', place: 'Online' },
  { dates: '6–10 Sep', year: 2021, event: 'GRAPES Learning Week I: Academic skills and advanced topics in CAD', href: 'http://grapes-network.eu/event/learning-week1/', place: 'Institut de Matemàtiques, University of Barcelona, Spain' },
  { dates: '1–8 Feb', year: 2021, event: 'GRAPES Doctoral School I and Midterm Meeting', href: 'http://grapes-network.eu/event/doctoral-school-i-midterm-meeting/', place: 'Online' },
  { dates: '5–6 Nov', year: 2020, event: 'GRAPES Kickoff Event', href: 'http://grapes-network.eu/event/kickoff-recruiting-event-rome/', place: 'Online' },
];

export const awards = [
  { year: '2024 — 2025', title: 'Research grant, Future Artificial Intelligence Research (FAIR) foundation, Italy', href: 'https://fondazione-fair.it/en/' },
  { year: '2024', title: 'CIME grant, summer school on High-Dimensional Approximation' },
  { year: '2023 — 2024', title: 'Research grant, Italian Research Center on HPC, Big Data and Quantum Computing', href: 'https://www.supercomputing-icsc.it/en/spoke-6-multiscale-modelling-engineering-applications-2/' },
  { year: '2023', title: 'SIAM travel award, Conference on Computational Geometric Design' },
  { year: '2020 — 2023', title: 'Marie Skłodowska-Curie PhD Fellowship, GRAPES Innovative Training Network, European Commission', href: 'http://grapes-network.eu/' },
  { year: '2020', title: 'Research grant, Institute for Structural Mechanics, Ruhr University Bochum' },
];
