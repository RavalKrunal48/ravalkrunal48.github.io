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

export interface Person { name: string; href?: string }

export interface Job {
  period: string;
  title: string;
  org: string;
  place?: string;
  supervisors?: Person[];
  points: string[];
  tags?: string[];
}

const manni = { name: 'Carla Manni', href: 'http://www.mat.uniroma2.it/~manni/home_ing.html' };
const speleers = { name: 'Hendrik Speleers', href: 'https://www.mat.uniroma2.it/~speleers/' };
const dokken = { name: 'Tor Dokken', href: 'https://www.sintef.no/en/all-employees/employee/tor.dokken/' };
const muntingh = { name: 'Georg Muntingh', href: 'https://www.sintef.no/en/all-employees/employee/georg.muntingh/' };
const meschke = { name: 'Günther Meschke', href: 'https://www.sd.ruhr-uni-bochum.de/mitarbeiter/Meschke.html' };

// Sources: 2026 CVs (KRaval_CV and Raval_CV_A_Classic) and the old site's CV page (supervisor links).
export const experience: Job[] = [
  {
    period: 'Jan 2026 — Now',
    title: 'Algorithm Engineer',
    org: 'Hanomi AI',
    place: 'Bangalore, India',
    points: [
      'Start-up automating 2D production drawings from 3D CAD models for manufacturing.',
      'Built the company’s drawing-capability benchmark from scratch (about 320 reviewed parts), scoring both drawing completeness and drafter effort with cause-level loss attribution; adopted by the CEO and CTO as the standard run before every deployment.',
      'Developed a closed-form pose-matching method for similar B-rep parts (exact principal axes of inertia, symmetry-candidate scoring, ambiguity flags), consistent in both directions on 13 customer part pairs, with global registration (FGR) kept as fallback.',
      'Led a stage-by-stage gap study of transferring dimensions and GD&T from client reference drawings to similar parts (26 runs, about 50 root-caused issues), showing most losses began in drawing parsing and setting the team’s fix order.',
      'Built a hybrid B-rep rules and vision-language-model pipeline that keeps embossments and other non-functional features off drawings; verified by full-corpus A/B testing, with detection about 30% faster.',
      'Instrumented SolidWorks to log drafter actions and validated the drawing exporter on 4,500+ annotations from 50 customer drawings, producing a severity-ranked fix list for the export pipeline.',
      'Defined target-customer strategy from measured capability (about 870 part types across 11 industry verticals); led the mechanical team through a 240-drawing dimension-level review in 18 hours, and manage the engineer who runs the review process.',
    ],
    tags: ['B-rep', 'Python', 'OpenCASCADE', 'SolidWorks API', 'VLMs', 'Benchmarking'],
  },
  {
    period: 'Dec 2024 — Nov 2025',
    title: 'Postdoctoral Researcher',
    org: 'University of Florence',
    place: 'Department of Mathematics and Computer Science, Florence, Italy',
    supervisors: [{ name: 'Carlotta Giannelli', href: 'https://people.dimai.unifi.it/giannelli/' }],
    points: [
      'Led the implementation of the anisotropic mesh refinement module in the open-source C++ library G+Smo, making it capable of adaptive surface reconstruction.',
      'Guided the development of a fault-detection algorithm driven by deep-learning models that steers anisotropic LR B-spline refinement for faster construction of complex geometries; published in Computer-Aided Design (2026).',
      'Developing a neural-network-based surface reconstruction method using quasi-conformal parametrization of 3D point-cloud data.',
    ],
    tags: ['C++', 'G+Smo', 'LR B-splines', 'PyTorch', 'Point clouds'],
  },
  {
    period: 'Nov 2020 — Nov 2024',
    title: 'Doctoral Researcher, Marie Skłodowska-Curie Fellow',
    org: 'University of Rome “Tor Vergata”',
    place: 'Department of Mathematics, Rome, Italy',
    supervisors: [manni, speleers],
    points: [
      'Designed a Tchebycheffian spline-based enriched solution space (an alternative to conventional polynomial splines) to enhance accuracy and efficiency in heat-transfer and fluid-flow simulations.',
      'Developed adaptive refinement strategies on locally refined (LR) meshes using such enriched spaces, further reducing the computational cost of solving PDEs.',
      'Developed optimal refinement techniques to ensure well-graded and analysis-suitable LR meshes.',
      'Created a MATLAB toolbox for isogeometric analysis (IGA) with adaptive refinement, enriched space design, and parallel computing for simulations.',
      'Delivered research presentations at several international conferences and organized specialized mini-symposia.',
    ],
    tags: ['Isogeometric analysis', 'MATLAB', 'PDEs', 'Splines'],
  },
  {
    period: 'May — Jun 2023\nMar — May 2022',
    title: 'Visiting Researcher',
    org: 'SINTEF Digital',
    place: 'Mathematics and Cybernetics, Oslo, Norway',
    supervisors: [dokken, muntingh],
    points: [
      'Developed a local refinement strategy for non-uniform degree B-splines on LR meshes, improving flexibility in adaptive IGA.',
      'Designed efficient data structures for non-uniform degree B-splines, demonstrating their superiority over uniform-degree splines in engineering simulations.',
    ],
  },
  {
    period: 'Sep — Nov 2022',
    title: 'Visiting Researcher',
    org: 'University of Strathclyde',
    place: 'Department of Naval Architecture, Ocean and Marine Engineering, Glasgow, Scotland',
    supervisors: [{ name: 'Panagiotis Kaklis', href: 'https://www.strath.ac.uk/staff/kaklispanagiotisprof/' }],
    points: ['Modelled aerofoil geometries using non-uniform degree B-splines, enhancing accuracy in design applications.'],
  },
  {
    period: 'Dec 2018 — Sep 2020',
    title: 'Research Assistant',
    org: 'Ruhr University Bochum',
    place: 'Institute for Structural Mechanics, Bochum, Germany',
    supervisors: [meschke],
    points: [
      'Developed a multi-patch isogeometric simulation model for mechanized tunnelling in the Python-based Kratos Multiphysics framework, validating IGA against FEM-based tunnelling simulations.',
      'Benchmarked adaptive IGA for linear elasticity problems using hierarchical B-splines.',
      'Created a T-mesh reader in C++ to export Rhino-generated models for analysis in Kratos.',
    ],
    tags: ['Kratos', 'Python', 'C++', 'FEM', 'Rhino'],
  },
  {
    period: 'Jan — Oct 2016',
    title: 'Industrial Internships, Design and Manufacturing',
    org: 'Ferromatik Milacron and others',
    place: 'Gujarat, India',
    points: [
      'Designed and manufactured a bag-house dust collector, working end to end from market research and CAD modelling (AutoCAD, Creo) to final delivery, with a cost saving of at least 3% and a design adopted by the client.',
      'Modelled machine components and assemblies for manufacturing systems (injection moulding, extrusion and machining).',
    ],
    tags: ['AutoCAD', 'Creo', 'Mechanical design'],
  },
];

export const education = [
  {
    period: 'Nov 2020 — Jun 2024',
    title: 'Ph.D. in Mathematics (Marie Skłodowska-Curie Fellowship)',
    org: 'University of Rome “Tor Vergata”, Italy',
    thesis: 'Non-uniform degree and Tchebycheffian spline technologies for adaptive isogeometric analysis',
    advisors: [manni, speleers],
  },
  {
    period: '2017 — 2019',
    title: 'M.Sc. in Computational Engineering',
    org: 'Ruhr University Bochum, Germany',
    grade: 'Grade 1.2 (German scale)',
    thesis: 'An isogeometric approach for tunnel engineering simulation',
    advisors: [
      { name: 'Hoang-Giang Bui', href: 'https://www.hereon.de/institutes/material_systems_modeling/continuum_simulation/team/110078/index.php.en' },
      meschke,
    ],
  },
  {
    period: '2013 — 2017',
    title: 'B.E. in Mechanical Engineering',
    org: 'Gujarat Technological University, India',
    grade: 'CGPA 9.1/10',
    thesis: 'Analysis of a tunnel kiln to improve thermal efficiency',
    advisors: [] as Person[],
  },
];

export const skills = [
  { group: 'Programming', items: 'C++, Python, MATLAB' },
  { group: 'Parallel & HPC', items: 'OpenMP, MPI, SLURM' },
  { group: 'Geometry & CAD', items: 'B-rep modelling, B-splines and NURBS, LR and hierarchical splines, surface reconstruction, point-cloud registration (ICP, RANSAC, FGR), OpenCASCADE / pythonOCC, SolidWorks API, Rhino, Creo, AutoCAD' },
  { group: 'Simulation / CAE', items: 'Isogeometric analysis, finite element method, PDEs (heat transfer, fluid flow, linear elasticity), adaptive mesh refinement, Kratos Multiphysics, G+Smo, Abaqus' },
  { group: 'Machine learning', items: 'PyTorch, NumPy, SciPy, geometric deep learning, vision-language models in production pipelines, evaluation design and A/B testing' },
  { group: 'Tools', items: 'Git, VS Code, Linux, automated testing' },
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
  { year: 'Dec 2024 — 2025', title: 'Research grant, Future Artificial Intelligence Research (FAIR) foundation, Italy', href: 'https://fondazione-fair.it/en/' },
  { year: 'Sep 2024', title: 'CIME grant, summer school on High-Dimensional Approximation: From Theoretical Foundations to Machine Learning and PDEs', href: 'https://www.mat.uniroma2.it/~speleers/cime2024/' },
  { year: 'Nov 2023 — Nov 2024', title: 'Research grant, Italian Research Center on HPC, Big Data and Quantum Computing', href: 'https://www.supercomputing-icsc.it/en/spoke-6-multiscale-modelling-engineering-applications-2/' },
  { year: 'Jul 2023', title: 'SIAM travel award, Conference on Computational Geometric Design' },
  { year: 'Nov 2020 — Oct 2023', title: 'LearninG, pRocessing, And oPtimising shapES (GRAPES) PhD Fellowship: Marie Skłodowska-Curie Innovative Training Network, funded by the European Commission', href: 'http://grapes-network.eu/' },
  { year: 'Jul — Sep 2020', title: 'Research grant, Institute for Structural Mechanics, Ruhr University Bochum' },
];
