/**
 * Central portfolio data — built for Zainudeen S. from his supplied resume (Zainudeen_S_Resume.pdf).
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Zainudeen S.',
  displayName: 'Zainudeen S.',
  firstName: 'ZAINUDEEN',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A ZAINUDEEN ORIGINAL',
  role: 'Full Stack Developer',
  tagline: ['Full Stack Developer', 'B.Tech IT', 'MERN Stack'],
  intro:
    "I'm Zainudeen S., a B.Tech Information Technology student and Full Stack Developer passionate about building practical, scalable and user-focused web applications.",
  aboutParagraphs: [
    "I'm Zainudeen S., a B.Tech Information Technology student and Full Stack Developer passionate about building practical, scalable and user-focused web applications.",
    'I work with modern frontend and backend technologies, developing solutions that combine intuitive interfaces, reliable server-side functionality and database management.',
    "Through projects involving digital jewellery platforms, automated birthday notifications and business management systems, I'm continuously strengthening my development skills and turning ideas into functional digital products.",
    "I'm always eager to explore new technologies, solve problems and build meaningful software.",
  ],
  location: 'Tamil Nadu, India',
  email: 'zainubtech28@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/zainudeen-s-a2427z0410',
    github: 'https://github.com/zainubtech28-ship-it',
  },
  resumePdf: '/assets/Zainudeen_S_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Zainudeen S.',
  },
  interests: ['Full Stack Development', 'Web Applications', 'Database Management', 'Problem Solving'],
};

export const education = [
  {
    school: 'Ramco Institute of Technology',
    place: 'Tamil Nadu',
    degree: 'B.Tech – Information Technology',
    period: '2024–2028',
    score: 'CGPA 7.18',
  },
  {
    school: 'Higher Secondary (12th)',
    place: 'Tamil Nadu',
    degree: '472/600',
    period: '2023–2024',
    score: '78.67%',
  },
  {
    school: 'SSLC (10th)',
    place: 'Tamil Nadu',
    degree: '392/500',
    period: '2021–2022',
    score: '78.40%',
  },
];

export const experience = [
  {
    company: 'Ibachus Tech',
    role: 'MERN Stack Development Intern',
    place: 'Tamil Nadu, India',
    period: '1 Month',
    points: [
      'Completed a one-month MERN Stack Development internship at Ibachus Tech.',
      'Gained hands-on experience working with modern frontend, backend and database technologies to build practical web applications.',
    ],
  },
];

export type ScopeItem = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  highlights: ScopeItem[];
  /** Omit when no public repository link is provided — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'jewellery' | 'birthday' | 'inventory';
};

export const projects: Project[] = [
  {
    id: 'ponmayil-jewellery',
    title: 'Ponmayil Jewellery',
    year: 'COMPLETED',
    genre: 'Digital Jewellery Platform',
    logline:
      'A digital jewellery platform designed to provide customers with online jewellery shopping, digital gold and silver investment services, saving schemes and appointment booking.',
    stack: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Supabase'],
    build: [
      'Developed as a digital jewellery platform supporting online jewellery shopping, digital gold and silver investment services, saving schemes and appointment booking.',
      'Built across frontend and backend layers to deliver structured product browsing alongside customer and administrative workflows.',
    ],
    features: [
      'Online jewellery shopping',
      'Digital gold and silver investment services',
      'Saving schemes',
      'Appointment booking',
    ],
    highlights: [
      { value: 'SHOP', label: 'Online jewellery shopping' },
      { value: 'AU/AG', label: 'Digital gold & silver services' },
      { value: 'PLANS', label: 'Saving schemes' },
      { value: 'BOOK', label: 'Appointment booking' },
    ],
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'jewellery',
  },
  {
    id: 'birthday-management-system',
    title: 'Birthday Management System',
    year: 'COMPLETED',
    genre: 'Real-Time Birthday Automation',
    logline:
      'A real-time birthday management application that manages birthday information and automatically sends personalised birthday wishes through email to the respective person on their birthday.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Email Automation'],
    build: [
      'Designed to store and manage birthday information in a centralized system and keep upcoming occasions organized.',
      'Automates sending personalised birthday wishes through email to the respective person on their birthday.',
    ],
    features: [
      'Centralized birthday information management',
      'Real-time birthday tracking',
      'Automated email notifications',
      'Personalised birthday wishes',
    ],
    highlights: [
      { value: 'SYNC', label: 'Birthday data management' },
      { value: 'AUTO', label: 'Scheduled birthday checks' },
      { value: 'MAIL', label: 'Automated email delivery' },
      { value: 'WISH', label: 'Personalised messages' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'birthday',
  },
  {
    id: 'anantha-stores',
    title: 'Anantha Stores',
    year: 'ONGOING',
    genre: 'Inventory, Sales and Billing Management',
    logline:
      'An ongoing business management application designed to maintain product information, monitor inventory levels, generate low-stock alerts, record sales, calculate revenue and manage billing operations.',
    stack: ['Full-Stack Architecture'],
    build: [
      'Ongoing business management application structured around day-to-day store operations including product records, stock monitoring, sales tracking and billing.',
      'Designed to flag low-stock inventory levels early and support straightforward revenue calculation from recorded sales.',
    ],
    features: [
      'Product information management',
      'Inventory level monitoring',
      'Low-stock alerts',
      'Sales recording & revenue calculation',
      'Billing operations management',
    ],
    highlights: [
      { value: 'SKU', label: 'Product information' },
      { value: 'STOCK', label: 'Inventory & low-stock alerts' },
      { value: 'SALES', label: 'Sales & revenue tracking' },
      { value: 'BILL', label: 'Billing operations' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'inventory',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'skating-district-gold',
    title: 'District Gold',
    org: 'Skating',
    detail: 'District Gold Medal in Skating.',
    laurel: 'Gold Medal',
  },
  {
    id: 'skating-state-silver',
    title: 'State Silver',
    org: 'Skating',
    detail: 'State Silver Medal in Skating.',
    laurel: 'Silver Medal',
  },
  {
    id: 'badminton-zonal',
    title: 'Zonal Winner',
    org: 'Badminton',
    detail: 'Zonal Badminton Tournament Winner.',
    laurel: 'Tournament Winner',
  },
  {
    id: 'typewriting-junior',
    title: 'First Class w/ Distinction',
    org: 'Junior Typewriting',
    detail: 'Junior Typewriting – First Class with Distinction.',
    laurel: 'Distinction',
  },
  {
    id: 'typewriting-senior',
    title: 'Second Class',
    org: 'Senior Typewriting',
    detail: 'Senior Typewriting – Second Class.',
    laurel: 'Certified',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'Microsoft', name: 'Applied Skills – Create an AI Agent' },
  { issuer: 'Microsoft', name: 'AI Research Agents' },
  { issuer: 'Simplilearn', name: 'Java Programming for Beginners' },
  { issuer: 'Udemy', name: 'Data Structures and Algorithms Python Bootcamp' },
  { issuer: 'NPTEL', name: 'Joy of Computing using Python' },
  { issuer: 'NPTEL', name: 'Python for Data Science' },
  { issuer: 'NPTEL', name: 'Introduction to IoT' },
  { issuer: 'Hackathon', name: 'AI and Full Stack Development Hackathon Certificate' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & modern web UI',
    skills: [
      { name: 'HTML5', mono: 'H5' },
      { name: 'CSS3', mono: 'C3' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'React.js', mono: 'Re' },
      { name: 'Tailwind CSS', mono: 'Tw' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side logic & APIs',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'REST APIs', mono: 'Ap' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Data modelling & storage',
    skills: [
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'MySQL', mono: 'My' },
      { name: 'Supabase', mono: 'Sb' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages',
    skills: [
      { name: 'JavaScript', mono: 'Js' },
      { name: 'Python', mono: 'Py' },
      { name: 'Java', mono: 'Jv' },
      { name: 'SQL', mono: 'Sq' },
      { name: 'C (Basics)', mono: 'C' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Workflow & version control',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'VS Code', mono: 'Vs' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or training on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  HTML5: ['Frontend development'],
  CSS3: ['Frontend styling & responsive layouts'],
  JavaScript: ['Full Stack Web Applications', 'MERN Stack'],
  'React.js': ['Ponmayil Jewellery', 'Birthday Management System'],
  'Tailwind CSS': ['Ponmayil Jewellery'],
  'Node.js': ['Ponmayil Jewellery', 'Birthday Management System'],
  'Express.js': ['Ponmayil Jewellery', 'Birthday Management System'],
  'REST APIs': ['Backend integration'],
  MongoDB: ['Ponmayil Jewellery', 'Birthday Management System'],
  MySQL: ['Relational database management'],
  Supabase: ['Ponmayil Jewellery'],
  Python: ['NPTEL Joy of Computing & Data Science', 'Udemy DSA Python Bootcamp'],
  Java: ['Simplilearn Java Programming for Beginners'],
  SQL: ['Database querying'],
  'C (Basics)': ['Programming foundations'],
  Git: ['Version control'],
  GitHub: ['Code hosting & collaboration'],
  'VS Code': ['Primary development environment'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'Early Foundations',
    period: '2021–2024',
    synopsis: 'Academic foundations through SSLC and Higher Secondary studies in Tamil Nadu.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'SSLC',
        description: 'Completed SSLC with 392/500 (78.40%).',
        tags: ['SSLC', '78.40%'],
        runtime: '2021–2022',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'Higher Secondary',
        description: 'Completed 12th standard with 472/600 (78.67%).',
        tags: ['12th', '78.67%'],
        runtime: '2023–2024',
        palette: jade,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: B.Tech IT',
    period: '2024–2028',
    synopsis: 'Pursuing B.Tech in Information Technology at Ramco Institute of Technology.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The IT Undergraduate',
        description: 'B.Tech – Information Technology at Ramco Institute of Technology (CGPA: 7.18).',
        tags: ['B.Tech IT', 'Ramco Institute of Technology'],
        runtime: '2024–2028',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'Sports & Distinctions',
        description: 'District Gold & State Silver in Skating, Zonal Badminton Winner, and Typewriting certifications.',
        tags: ['Skating', 'Badminton', 'Typewriting'],
        runtime: 'Achievements',
        palette: crimson,
      },
    ],
  },
  {
    number: 3,
    title: 'Hands-On Development',
    period: 'Training & Certs',
    synopsis: 'Practical MERN stack internship experience and technical certifications across AI, Python, Java and IoT.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'MERN Stack Internship',
        description: 'Completed a one-month MERN Stack Development internship at Ibachus Tech.',
        tags: ['Ibachus Tech', 'MERN Stack'],
        runtime: '1 Month',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'Continuous Learning',
        description: 'Microsoft Applied Skills, NPTEL (Python, Data Science, IoT), Udemy DSA, Simplilearn Java and Hackathon participation.',
        tags: ['Microsoft', 'NPTEL', 'Udemy', 'Simplilearn'],
        runtime: '8 Certifications',
        palette: jade,
      },
    ],
  },
  {
    number: 4,
    title: 'Building Real Products',
    period: 'Projects',
    synopsis: 'Three web applications — a digital jewellery platform, an automated birthday email system and an ongoing business management app.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Ponmayil Jewellery',
        description: 'Online jewellery shopping, digital gold and silver investment services, saving schemes and appointment booking.',
        tags: ['React.js', 'Vite', 'Node.js', 'MongoDB', 'Supabase'],
        runtime: 'Completed',
        palette: amber,
      },
      {
        code: 'S04 E02',
        title: 'Birthday Management System',
        description: 'Real-time birthday management with automated personalised birthday wishes sent via email.',
        tags: ['React.js', 'Express.js', 'MongoDB', 'Email'],
        runtime: 'Completed',
        palette: crimson,
      },
      {
        code: 'S04 E03',
        title: 'Anantha Stores',
        description: 'Ongoing inventory, low-stock alerts, sales recording, revenue calculation and billing management application.',
        tags: ['Inventory', 'Sales', 'Billing'],
        runtime: 'Ongoing',
        palette: ocean,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'In progress',
    synopsis: 'Exploring new technologies, solving problems and building meaningful software.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Strengthening full-stack development skills and continuing work on practical, user-focused web applications.',
        tags: ['Full Stack', 'Web Apps', 'Problem Solving'],
        runtime: 'Now building',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Featured platform', title: 'Ponmayil Jewellery', detail: 'Digital jewellery & saving schemes', palette: amber },
  { label: 'Automation app', title: 'Birthday System', detail: 'Real-time email birthday wishes', palette: crimson },
  { label: 'Ongoing build', title: 'Anantha Stores', detail: 'Inventory, sales & billing management', palette: ocean },
  { label: 'Athletic gold', title: 'District Gold', detail: 'Medal in Skating', palette: amber },
  { label: 'State honour', title: 'State Silver', detail: 'Medal in Skating', palette: violet },
  { label: 'Court victory', title: 'Zonal Winner', detail: 'Badminton Tournament', palette: jade },
  { label: 'AI credential', title: 'Microsoft Skills', detail: 'Create an AI Agent • Research Agents', palette: ocean },
  { label: 'Internship', title: 'Ibachus Tech', detail: '1-month MERN Stack internship', palette: crimson },
  { label: 'Typewriting', title: 'First Class', detail: 'Junior Typewriting w/ Distinction', palette: jade },
  { label: 'Core degree', title: 'B.Tech IT', detail: 'Ramco Institute of Technology • 2024–2028', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · IT',
    lines: ['Ramco Institute of Technology', '2024–2028'],
    chips: ['CGPA 7.18'],
  },
  {
    kicker: 'Skills',
    title: 'Full Stack.',
    lines: ['HTML5, CSS3, JavaScript, React.js, Tailwind CSS', 'Node.js, Express.js, REST APIs · MongoDB, MySQL, Supabase'],
    chips: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Supabase', 'Python'],
  },
  {
    kicker: 'Internship',
    title: 'Ibachus Tech',
    lines: ['One-month MERN Stack Development internship', 'Practical web application development'],
  },
  {
    kicker: 'Projects',
    title: 'Three Builds',
    lines: [
      'Ponmayil Jewellery — digital jewellery platform',
      'Birthday Management System — real-time email automation',
      'Anantha Stores — ongoing inventory, sales & billing app',
    ],
  },
  {
    kicker: 'Achievements',
    title: 'Top Moments',
    lines: ['District Gold & State Silver — Skating', 'Zonal Badminton Tournament Winner', 'Junior Typewriting — First Class with Distinction'],
  },
  {
    kicker: 'Certified',
    title: '8 Certifications',
    lines: ['Microsoft Applied Skills · NPTEL · Udemy', 'Simplilearn · AI & Full Stack Hackathon'],
  },
  {
    kicker: 'Mission',
    title: 'Always Building',
    lines: ['Exploring new technologies, solving problems and building meaningful software.'],
  },
];

export type ProfileId = 'zainudeen' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'zainudeen',
    name: 'Zainudeen',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & internship', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Projects • Web Apps`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Achievements • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
