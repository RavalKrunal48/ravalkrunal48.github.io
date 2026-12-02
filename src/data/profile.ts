// All page content apart from publications (which come from papers.bib).
// Source: Krunal's 2026 CV and the current ravalkrunal48.github.io site.

export const profile = {
  name: 'Krunal Raval',
  role: 'Algorithm Engineer · Computational geometry & simulation',
  pitch:
    'I turn spline mathematics, geometry processing and machine learning into tested software for CAD and simulation.',
  // For search results and link previews (the meta description); names the person, unlike the pitch
  seoDescription:
    'Krunal Raval, algorithm engineer with a PhD in mathematics, builds spline, geometry-processing and machine-learning software for CAD and simulation.',
  alumni: ['University of Rome Tor Vergata', 'Ruhr University Bochum', 'Gujarat Technological University'],
  knowsAbout: ['Isogeometric analysis', 'Splines', 'LR B-splines', 'Tchebycheffian B-splines', 'Computational geometry', 'Geometry processing', 'Surface reconstruction', 'Finite element method', 'Machine learning'],
  location: 'Bangalore, India',
  email: 'ravalkrunal48@gmail.com',
  socials: [
    { label: 'GitHub', icon: 'github', href: 'https://github.com/RavalKrunal48' },
    { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/krunal-raval-514875b3' },
    { label: 'Google Scholar', icon: 'scholar', href: 'https://scholar.google.com/citations?user=43eQuaUAAAAJ' },
    { label: 'ORCID', icon: 'orcid', href: 'https://orcid.org/0000-0002-7036-7508' },
    { label: 'Email', icon: 'mail', href: 'mailto:ravalkrunal48@gmail.com' },
  ],
};

export const about = [
  'I am a computational geometry and simulation engineer with eight years of R&D across academia and industry. At **Hanomi AI** I work on geometric algorithms for generating 2D production drawings automatically from 3D CAD models.',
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
  logo?: string; // file name in src/assets/logos
  url?: string;
}

const manni = { name: 'Carla Manni', href: 'http://www.mat.uniroma2.it/~manni/home_ing.html' };
const speleers = { name: 'Hendrik Speleers', href: 'https://www.mat.uniroma2.it/~speleers/' };
const dokken = { name: 'Tor Dokken', href: 'https://www.sintef.no/en/all-employees/employee/tor.dokken/' };
const muntingh = { name: 'Georg Muntingh', href: 'https://www.sintef.no/en/all-employees/employee/georg.muntingh/' };
const meschke = { name: 'Günther Meschke', href: 'https://www.sd.ruhr-uni-bochum.de/mitarbeiter/Meschke.html' };

// A \u00A0 (no-break space) keeps a proper name such as “Tor Vergata” on one line.
// Sources: 2026 CVs and the old site's CV page (supervisor links). Role descriptions are kept in the
// detailed CV only; the site lists organisation, role, place and dates.
export const experience: Job[] = [
  {
    period: 'Feb 2026 – Now',
    title: 'Algorithm Engineer',
    org: 'Hanomi AI',
    logo: 'hanomi',
    url: 'https://www.hanomi.ai/',
    place: 'Bangalore, India',
  },
  {
    period: 'Dec 2024 – Dec 2025',
    title: 'Postdoctoral Researcher',
    org: 'University of Florence',
    logo: 'unifi',
    url: 'https://www.unifi.it/',
    place: 'Department of Mathematics and Computer Science, Florence, Italy',
    supervisors: [{ name: 'Carlotta Giannelli', href: 'https://people.dimai.unifi.it/giannelli/' }],
  },
  {
    period: 'Nov 2020 – Nov 2024',
    title: 'Doctoral Researcher, Marie Skłodowska-Curie Fellow',
    org: 'University of Rome “Tor\u00A0Vergata”',
    logo: 'tor-vergata',
    url: 'https://web.uniroma2.it/',
    place: 'Department of Mathematics, Rome, Italy',
    supervisors: [manni, speleers],
  },
  {
    period: 'May – Jun 2023\nMar – May 2022',
    title: 'Visiting Researcher',
    org: 'SINTEF Digital',
    logo: 'sintef',
    url: 'https://www.sintef.no/en/digital/',
    place: 'Mathematics and Cybernetics, Oslo, Norway',
    supervisors: [dokken, muntingh],
  },
  {
    period: 'Sep – Nov 2022',
    title: 'Visiting Researcher',
    org: 'University of Strathclyde',
    logo: 'strathclyde',
    url: 'https://www.strath.ac.uk/',
    place: 'Department of Naval Architecture, Ocean and Marine Engineering, Glasgow, Scotland',
    supervisors: [{ name: 'Panagiotis Kaklis', href: 'https://www.strath.ac.uk/staff/kaklispanagiotisprof/' }],
  },
  {
    period: 'Dec 2018 – Sep 2020',
    title: 'Research Assistant',
    org: 'Ruhr University Bochum',
    logo: 'rub',
    url: 'https://www.ruhr-uni-bochum.de/en',
    place: 'Institute for Structural Mechanics, Bochum, Germany',
    supervisors: [meschke],
  },
  {
    period: 'Jan – Oct 2016',
    title: 'Industrial Internships, Design and Manufacturing',
    org: 'Ferromatik\u00A0Milacron and others',
    logo: 'milacron',
    url: 'https://www.milacron.com/',
    place: 'Gujarat, India',
  },
];

export const education = [
  {
    period: 'Nov 2020 – Jun 2024',
    title: 'Ph.D. in Mathematics (Marie Skłodowska-Curie Fellowship)',
    org: 'University of Rome “Tor\u00A0Vergata”, Italy',
    logo: 'tor-vergata',
    url: 'https://web.uniroma2.it/',
    thesis: 'Non-uniform degree and Tchebycheffian spline technologies for adaptive isogeometric analysis',
    advisors: [manni, speleers],
  },
  {
    period: '2017–2019',
    title: 'M.Sc. in Computational Engineering',
    org: 'Ruhr University Bochum, Germany',
    logo: 'rub',
    url: 'https://www.ruhr-uni-bochum.de/en',
    grade: 'Grade 1.2 (German scale)',
    thesis: 'An isogeometric approach for tunnel engineering simulation',
    advisors: [
      { name: 'Hoang-Giang Bui', href: 'https://www.hereon.de/institutes/material_systems_modeling/continuum_simulation/team/110078/index.php.en' },
      meschke,
    ],
  },
  {
    period: '2013–2017',
    title: 'B.E. in Mechanical Engineering',
    org: 'Gujarat Technological University, India',
    logo: 'gtu',
    url: 'https://www.gtu.ac.in/',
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
    title: 'Tchebycheffian B-splines for isogeometric analysis',
    year: '2023–2024',
    summary:
      'Spline spaces mixing polynomials with exponential and trigonometric functions, plus adaptive refinement on locally refined meshes, for more accurate PDE solutions per degree of freedom.',
    tags: ['IGA', 'MATLAB', 'Numerical PDEs'],
    link: { label: 'Paper', href: 'https://doi.org/10.1016/j.cma.2022.115648' },
  },
  {
    title: 'Non-uniform degree LR B-splines',
    year: '2022–2023',
    summary:
      'Local refinement and efficient data structures for locally refined B-splines whose polynomial degree varies across the mesh, developed during research stays at SINTEF and outperforming uniform-degree splines in engineering simulations.',
    tags: ['LR B-splines', 'hp-refinement', 'SINTEF'],
  },
  {
    title: 'Isogeometric simulation of mechanized tunnelling',
    year: '2018–2020',
    summary:
      'A multi-patch isogeometric model of mechanized tunnelling in the Kratos Multiphysics framework, validated against FEM, with a C++ reader bringing Rhino CAD models into the analysis. MSc thesis work at Ruhr University Bochum.',
    tags: ['IGA', 'Kratos', 'Python', 'C++'],
  },
];

export interface Meeting {
  dates: string;
  year: number;
  event: string;
  href: string;
  place: string;
  roles?: string[];
  extra?: { label: string; href: string };
}

// Complete list from the previous site's Scientific Meetings page, plus later events confirmed by the owner.
// No 'Talk' tags: Krunal presents at every event attended, so the tag adds nothing. roles holds only organiser and grant roles.
export const meetings: Meeting[] = [
  { dates: '28 Sep – 2 Oct', year: 2025, event: 'Fourth International Conference on Subdivision, Geometric and Algebraic Methods, Isogeometric Analysis and Refinability in Italy (SMART 2025)', href: 'https://smart2025.unirc.it/', place: 'Reggio Calabria, Italy' },
  { dates: '10 Mar', year: 2025, event: 'INdAM Project MAPLE Meeting', href: 'https://www.unifi.it/it/ricerca-e-innovazione/ricerca/pnrr/maple', place: 'Department of Mathematics, University of Pisa, Pisa, Italy' },
  { dates: '23–27 Sep', year: 2024, event: 'CIME Summer School on High-Dimensional Approximation', href: 'https://www.mat.uniroma2.it/~speleers/cime2024/', place: 'Cetraro, Italy', roles: ['CIME grant'] },
  { dates: '16–20 Sep', year: 2024, event: 'Fourth Conference of Young Applied Mathematicians (YAMC24)', href: 'https://www.yamc.it/', place: 'Rome, Italy' },
  { dates: '8–12 Jul', year: 2024, event: 'Isogeometric Analysis: Theory, Applications, and New Trends', href: 'https://isoa.lakecomoschool.org/', place: 'Lake Como School of Advanced Studies, Como, Italy' },
  { dates: '22–23 Feb', year: 2024, event: 'Workshop on Multiscale Modelling & Engineering Applications', href: 'https://sites.google.com/uniroma1.it/workshop2024-spoke-6-icsc/home-page?authuser=0', place: 'Centro Nazionale di Ricerca in HPC, Big Data and Quantum Computing, Rome, Italy' },
  { dates: '18–22 Sep', year: 2023, event: 'Third Conference of Young Applied Mathematicians (YAMC23)', href: 'https://www.yamc.it/home', place: 'Siena, Italy', roles: ['Mini-symposium organiser'] },
  { dates: '4–8 Sep', year: 2023, event: 'GRAPES Learning Week II: Industrial skills and advanced topics on ML', href: 'http://grapes-network.eu/event/learning-week-ii/', place: 'Institut de Matemàtiques, University of Barcelona, Spain' },
  { dates: '3–5 Jul', year: 2023, event: 'SIAM Conference on Computational Geometric Design (GD23)', href: 'https://www.siam.org/conferences/cm/conference/gd23', place: 'Genoa, Italy', roles: ['Mini-symposium organiser'] },
  { dates: '18–21 Jun', year: 2023, event: 'Eleventh International Conference on Isogeometric Analysis (IGA 2023)', href: 'https://iga2023.sciencesconf.org/', place: 'Lyon, France' },
  { dates: '26 Feb – 3 Mar', year: 2023, event: 'SIAM Conference on Computational Science and Engineering (CSE23)', href: 'https://www.siam.org/conferences/cm/conference/cse23', place: 'Amsterdam, Netherlands', extra: { label: 'Abstract', href: 'https://meetings.siam.org/sess/dsp_programsess.cfm?SESSIONCODE=75663' } },
  { dates: '14–17 Feb', year: 2023, event: 'GRAPES Software & Industrial Workshop II and ESR Days', href: 'http://grapes-network.eu/event/software-industrial-workshop-ii-and-esr-days/', place: 'Athens, Greece', roles: ['Organiser, ESR Days'] },
  { dates: '5–9 Sep', year: 2022, event: 'INdAM Meeting: Approximation Theory and Numerical Analysis meet Algebra, Geometry, Topology', href: 'https://sites.google.com/view/splinescortona2022/', place: 'Cortona, Italy' },
  { dates: '13–17 Jun', year: 2022, event: 'GRAPES Doctoral School II', href: 'http://grapes-network.eu/event/doctoral-school-ii/', place: 'Università della Svizzera italiana, Lugano, Switzerland' },
  { dates: '5–9 Jun', year: 2022, event: '8th European Congress on Computational Methods in Applied Sciences and Engineering (ECCOMAS 2022)', href: 'https://www.eccomas2022.org/frontal/introduction.asp', place: 'Oslo, Norway' },
  { dates: '6–8 Apr', year: 2022, event: 'Calcolo scientifico e modelli matematici: alla ricerca delle cose nascoste attraverso le cose manifeste', href: 'https://www1.mat.uniroma1.it/ricerca/convegni/2022/CS2022/info.html#program', place: 'CNR, Rome, Italy' },
  { dates: '26–29 Sep', year: 2021, event: 'Virtual International Conference on Isogeometric Analysis (IGA 2021)', href: 'https://iga2021.sciencesconf.org/', place: 'Online' },
  { dates: '6–10 Sep', year: 2021, event: 'GRAPES Learning Week I: Academic skills and advanced topics in CAD', href: 'http://grapes-network.eu/event/learning-week1/', place: 'Institut de Matemàtiques, University of Barcelona, Spain' },
  { dates: '1–8 Feb', year: 2021, event: 'GRAPES Doctoral School I and Midterm Meeting', href: 'http://grapes-network.eu/event/doctoral-school-i-midterm-meeting/', place: 'Online' },
  { dates: '5–6 Nov', year: 2020, event: 'GRAPES Kickoff Event', href: 'http://grapes-network.eu/event/kickoff-recruiting-event-rome/', place: 'Online' },
];

export const awards = [
  { year: 'Dec 2024 – 2025', title: 'Research grant, Future Artificial Intelligence Research (FAIR) foundation, Italy', href: 'https://fondazione-fair.it/en/' },
  { year: 'Sep 2024', title: 'CIME grant, summer school on High-Dimensional Approximation: From Theoretical Foundations to Machine Learning and PDEs', href: 'https://www.mat.uniroma2.it/~speleers/cime2024/' },
  { year: 'Nov 2023 – Nov 2024', title: 'Research grant, Italian Research Center on HPC, Big Data and Quantum Computing', href: 'https://www.supercomputing-icsc.it/en/spoke-6-multiscale-modelling-engineering-applications-2/' },
  { year: 'Jul 2023', title: 'SIAM travel award, Conference on Computational Geometric Design' },
  { year: 'Nov 2020 – Oct 2023', title: 'LearninG, pRocessing, And oPtimising shapES (GRAPES) PhD Fellowship: Marie Skłodowska-Curie Innovative Training Network, funded by the European Commission', href: 'http://grapes-network.eu/' },
  { year: 'Jul – Sep 2020', title: 'Research grant, Institute for Structural Mechanics, Ruhr University Bochum' },
];
