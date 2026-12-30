import type { GlyphName } from '../components/Glyphs';

export type ProjectCategory =
  | 'Featured'
  | 'AI'
  | 'Web'
  | 'Systems'
  | 'Hardware'
  | 'Concept';

export type FilterOption = 'All' | ProjectCategory;

export type ProjectStatus =
  | 'Implemented'
  | 'In Progress'
  | 'Hackathon'
  | 'Prototype'
  | 'Concept'
  | 'Planned';

export interface ProjectDecision {
  title: string;
  rationale: string;
  detail: string;
  diagramLabel: string;
}

export interface ProjectMetric {
  label: string;
  before?: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  year: string;
  role: string;
  client: string;
  sector: string;
  status: ProjectStatus;
  featured: boolean;
  categories: ProjectCategory[];
  stack: string[];
  features: string[];
  repoUrl?: string; // ONLY verified public repository URLs
  repoNote?: string;
  liveUrl?: string; // ONLY verified live deployments
  accentColor: string;
  cardTone: string;
  previewType: 'dashboard' | 'ai-chat' | 'commerce' | 'fintech' | 'analytics' | 'platform';
  problem: string;
  constraints: string[];
  ownership: string[];
  teamScope: string;
  decisions: ProjectDecision[];
  outcomes: ProjectMetric[];
  outcomeSummary: string;
}

export interface Capability {
  id: string;
  title: string;
  shortDesc: string;
  problemSolved: string;
  deliverables: string[];
  tools: string[];
  glyph: GlyphName;
  filterTarget: FilterOption;
  exampleSlugs: [string, string];
  avatarIndex: number;
}

export interface LabTemplate {
  slug: string;
  title: string;
  tagline: string;
  status: ProjectStatus;
  whoItIsFor: string;
  whatsIncluded: string[];
  stack: string[];
  demoUrl?: string;
  repoUrl?: string;
  accent: string;
  year: string;
  glyph: GlyphName;
}

export interface AvatarPose {
  id: string;
  src: string;
  label: string;
  mood: string;
  caption: string;
  alt: string;
  bgClass: string;
}

export interface SkillGroup {
  level: 'Comfortable' | 'Working Knowledge' | 'Currently Learning';
  note: string;
  skills: string[];
}

export const SITE_CONFIG = {
  brand: 'prince',
  brandTld: '.dev',
  fullName: 'Prince Gupta',
  role: 'Computer Science & AI/ML Developer',
  headline: 'Practical code. Intelligent systems.',
  rotatingRoles: ['Developer', 'Builder', 'Learner', 'Engineer', 'Explorer'],
  subheadline:
    'CS & AI/ML student at APSIT building practical software, AI-powered applications, observability setups, and interactive web experiences.',
  intro:
    'I am Prince Gupta, a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at A. P. Shah Institute of Technology (APSIT). I enjoy building practical software solutions, exploring AI-powered technologies, developing interactive web experiences, and experimenting with modern engineering tools. My goal is to transform ideas into functional products by combining artificial intelligence, software development, and creative problem-solving.',
  location: 'Thane · IST',
  city: 'Thane, Maharashtra, India',
  email: 'princegupta8070@gmail.com',
  githubUsername: 'PrinceG8070',
  githubUrl: 'https://github.com/PrinceG8070',
  linkedinUrl: 'https://www.linkedin.com/in/prince-gupta-b59201382',
  isAvailable: true,
  availabilityText: 'Open to learning & collaborations',
  unavailableText: 'Focused on coursework — reach out anytime',
  replyTime: '24 hours',
  education: {
    institution: 'A. P. Shah Institute of Technology (APSIT)',
    degree: 'Bachelor of Engineering',
    branch: 'Computer Science & Engineering (AI & ML)',
    batch: '2024–2028',
    division: 'TE-A',
    cgpa: '9.32 / 10',
    cgpaNote: 'Previously reported',
  },
  leadership: {
    role: 'Class Representative / Student Coordinator',
    points: [
      'Coordinating communication between students and faculty.',
      'Sharing academic announcements, deadlines, and submission requirements.',
      'Helping organize student information and academic activities.',
      'Acting as a communication bridge between faculty and classmates.',
    ],
  },
  interests: [
    'Artificial Intelligence & Machine Learning',
    'AI Agents & Automation',
    'Full-Stack Web Development',
    'Backend Engineering & APIs',
    'System Design & Distributed Systems',
    'Developer Tools & Infrastructure',
    'Creative UI/UX & Interactive Web Experiences',
  ],
  socials: [
    { label: 'LinkedIn', short: 'in', href: 'https://www.linkedin.com/in/prince-gupta-b59201382' },
    { label: 'GitHub', short: 'gh', href: 'https://github.com/PrinceG8070' },
  ],
  focusAreas: [
    'AI & ML',
    'AI Agents',
    'Full-Stack Web',
    'FastAPI',
    'Observability',
    'React & Vite',
    'Databases',
    'Embedded Systems',
  ],
  skillsMarquee: [
    'Python',
    'Java',
    'Kotlin',
    'JavaScript',
    'SQL',
    'PHP',
    'React.js',
    'Vite',
    'Tailwind CSS',
    'FastAPI',
    'MySQL',
    'PostgreSQL',
    'SQLite',
    'Redis',
    'Docker',
    'Grafana',
    'Prometheus',
    'Loki',
    'OpenTelemetry',
  ],
};

export const SKILL_PROFICIENCY_GROUPS: SkillGroup[] = [
  {
    level: 'Comfortable',
    note: 'Used regularly in coursework and hands-on projects.',
    skills: [
      'Python',
      'Java',
      'JavaScript',
      'HTML5',
      'CSS3',
      'SQL',
      'PHP',
      'MySQL',
      'Git',
      'GitHub',
      'VS Code',
    ],
  },
  {
    level: 'Working Knowledge',
    note: 'Applied in builds, hackathons, and full-stack prototypes.',
    skills: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Responsive UI',
      'Kotlin',
      'FastAPI',
      'REST APIs',
      'PostgreSQL',
      'SQLite',
      'Prompt Engineering',
      'Docker',
    ],
  },
  {
    level: 'Currently Learning',
    note: 'Actively exploring through experiments and labs.',
    skills: [
      'Redis',
      'Artificial Intelligence',
      'Machine Learning',
      'AI Agents',
      'LLM Integration',
      'Grafana',
      'Prometheus',
      'Loki',
      'OpenTelemetry',
    ],
  },
];

export const SKILL_CATEGORIES = [
  { title: 'Programming', items: ['Python', 'Java', 'Kotlin', 'JavaScript', 'SQL', 'PHP'] },
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'React.js', 'Vite', 'Tailwind CSS', 'Responsive UI'] },
  { title: 'Backend & APIs', items: ['FastAPI', 'REST APIs', 'PHP', 'Python'] },
  { title: 'Databases', items: ['MySQL', 'PostgreSQL', 'SQLite', 'Redis'] },
  { title: 'AI & ML', items: ['Artificial Intelligence', 'Machine Learning', 'AI Agents', 'LLM Integration', 'Prompt Engineering'] },
  { title: 'Tools & Infrastructure', items: ['Git', 'GitHub', 'VS Code', 'Docker', 'Grafana', 'Prometheus', 'Loki', 'OpenTelemetry'] },
];

export const FACE_GREETINGS = [
  "Hey, I'm Prince!",
  'CS & AI/ML at APSIT!',
  'Always learning something new.',
  'Click the dog for my skills!',
  'Check out my GitHub repos!',
  'Coffee + clean Python.',
  'Let’s build something useful.',
];

export const AVATAR_POSES: AvatarPose[] = [
  {
    id: 'keyboard',
    src: '/avatars/avatar-keyboard.jpg',
    label: 'Builder mode',
    mood: 'Waving with a custom mechanical keyboard',
    caption: 'Building web apps, APIs, and AI experiments.',
    alt: '3D avatar of Prince waving while holding a colorful mechanical keyboard next to a puppy on a lime green background',
    bgClass: 'bg-[#c7ff3e]',
  },
  {
    id: 'jump',
    src: '/avatars/avatar-jump.jpg',
    label: 'Launch day',
    mood: 'Jumping joyfully with laptop and puppy',
    caption: 'Learning by shipping real projects.',
    alt: '3D avatar of Prince jumping joyfully alongside a laptop and happy puppy on a dark charcoal background with lime geometric shapes',
    bgClass: 'bg-[#10110f]',
  },
  {
    id: 'pencil',
    src: '/avatars/avatar-pencil.jpg',
    label: 'Design thinking',
    mood: 'Holding a giant yellow pencil',
    caption: 'Thinking through UX and clarity before coding.',
    alt: '3D avatar of Prince carrying a giant yellow pencil next to a puppy on a lime green background',
    bgClass: 'bg-[#c7ff3e]',
  },
];

// Core 9 projects + verified public GitHub repositories
// IMPORTANT: repoUrl is set ONLY for repositories verified HTTP 200 via GitHub API.
export const PROJECTS: Project[] = [
  {
    slug: 'mumbai-local-tracker',
    title: 'Mumbai Local Tracker',
    summary: 'Microservices-based railway ticketing project focused on end-to-end observability.',
    year: '2026',
    role: 'Backend & Observability Learner',
    client: 'Technical Implementation',
    sector: 'Observability & Systems',
    status: 'Implemented',
    featured: true,
    categories: ['Featured', 'Systems', 'Web'],
    stack: ['Docker', 'FastAPI', 'MySQL', 'Grafana', 'Prometheus', 'Loki', 'Tempo', 'OpenTelemetry'],
    features: [
      'Service instrumentation with OpenTelemetry',
      'Request correlation across microservices',
      'Performance metrics in Prometheus & Grafana',
      'Distributed tracing with Tempo & logs in Loki',
    ],
    repoUrl: 'https://github.com/grafanamumbai/mumbai-local-ticketing',
    accentColor: '#c7ff3e',
    cardTone: 'from-[#1f2618] via-[#171b14] to-[#10110f]',
    previewType: 'dashboard',
    problem:
      'Understanding how requests flow, slow down, or fail across multiple microservices requires more than plain console prints.',
    constraints: [
      'Running full monitoring stack locally with Docker',
      'Correlating logs, metrics, and traces consistently',
      'Keeping dashboards readable for debugging',
    ],
    ownership: [
      'Explored OpenTelemetry instrumentation across FastAPI services',
      'Configured Docker Compose observability stack integration',
      'Learned metrics, centralized logs, and trace correlation',
    ],
    teamScope: 'Also forked on my account at PrinceG8070/mumbai-local-ticketing.',
    decisions: [
      {
        title: 'Unified telemetry via OpenTelemetry',
        rationale: 'Avoids vendor lock-in while emitting metrics, logs, and traces.',
        detail: 'Wired service requests into Prometheus, Loki, and Tempo under Grafana.',
        diagramLabel: 'FastAPI → OTel → Grafana Stack',
      },
      {
        title: 'Containerized local stack',
        rationale: 'Reproducible setup makes testing services faster.',
        detail: 'Packaged app and observability backends together using Docker.',
        diagramLabel: 'Docker Compose → Multi-Service Mesh',
      },
    ],
    outcomes: [
      { label: 'Core focus', value: 'Observability' },
      { label: 'Stack tools', value: '8 integrated' },
      { label: 'Status', value: 'Implemented' },
    ],
    outcomeSummary:
      'Hands-on microservices implementation demonstrating metrics, structured logs, and distributed tracing.',
  },
  {
    slug: 'yummygo-canteen',
    title: 'YummyGo',
    summary: 'Digital college canteen ordering and management system for students, faculty, and admins.',
    year: '2025',
    role: 'Full-Stack Developer',
    client: 'Academic Web App',
    sector: 'Full-Stack Web',
    status: 'Implemented',
    featured: true,
    categories: ['Featured', 'Web'],
    stack: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    features: [
      'Role-based login (students, faculty, admin)',
      'Menu browsing, shopping cart & pre-ordering',
      'Order history, favorites & digital receipts',
      'Notifications & admin management console',
    ],
    repoUrl: 'https://github.com/PrinceG8070/Canteen-order-System',
    accentColor: '#ffc83d',
    cardTone: 'from-[#262115] via-[#1c1a13] to-[#10110f]',
    previewType: 'commerce',
    problem:
      'Peak-hour queues in college canteens slow down ordering and make tracking order status difficult for both students and staff.',
    constraints: [
      'Simple responsive UI usable on phones between lectures',
      'Clear separation between student/faculty ordering and admin controls',
      'Reliable relational tracking of items, orders, and receipts',
    ],
    ownership: [
      'Built authentication and role-based workflows in PHP & MySQL',
      'Implemented cart, order history, favorites, and receipt views',
      'Designed responsive HTML/CSS/JS frontend pages',
    ],
    teamScope: 'Repository available directly on my GitHub account (Canteen-order-System).',
    decisions: [
      {
        title: 'Digital token & receipt workflow',
        rationale: 'Gives students clear proof of order without crowding counters.',
        detail: 'Structured order tables to track live status and printable/digital receipts.',
        diagramLabel: 'Order → Token → Status → Receipt',
      },
      {
        title: 'Dedicated role dashboards',
        rationale: 'Students need fast checkout; admins need inventory & queue clarity.',
        detail: 'Separated navigation and permissions cleanly per user role.',
        diagramLabel: 'Auth → Role Guard → Tailored View',
      },
    ],
    outcomes: [
      { label: 'User roles', value: '3 roles' },
      { label: 'Database', value: 'MySQL' },
      { label: 'Status', value: 'Implemented' },
    ],
    outcomeSummary:
      'Working PHP + MySQL college canteen management platform supporting ordering, digital tokens, and admin tracking.',
  },
  {
    slug: 'shelfpulse-ai',
    title: 'ShelfPulse AI',
    summary: 'AI-driven retail intelligence concept for demand forecasting, expiry risk, and dynamic discounts.',
    year: '2026',
    role: 'Backend & AI Developer',
    client: 'Hackathon Project',
    sector: 'AI & Retail Intelligence',
    status: 'Hackathon',
    featured: true,
    categories: ['Featured', 'AI', 'Systems'],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'AI/ML'],
    features: [
      'Demand forecasting for retail SKUs',
      'Expiry-risk prediction alerts',
      'Dynamic discount recommendations',
      'Replenishment & inter-store transfer suggestions',
    ],
    repoUrl: 'https://github.com/PrinceG8070/retail-pulse-ai',
    accentColor: '#9bf2d0',
    cardTone: 'from-[#162621] via-[#141d1b] to-[#10110f]',
    previewType: 'analytics',
    problem:
      'Retailers lose revenue and generate waste when perishable stock expires unsold while nearby stores run low on the same items.',
    constraints: [
      'Hackathon timeline focused on end-to-end decision concept',
      'Combining relational inventory records with fast caching ideas',
      'Explaining discount and transfer recommendations clearly',
    ],
    ownership: [
      'Shaped backend architecture around FastAPI, PostgreSQL, and Redis',
      'Designed recommendation flows for expiry risk and stock transfers',
    ],
    teamScope: 'Public repository exists at PrinceG8070/retail-pulse-ai.',
    decisions: [
      {
        title: 'Actionable expiry-risk tiers',
        rationale: 'Store managers need prioritized actions, not raw probability scores.',
        detail: 'Paired expiry risk with discount suggestions and transfer options.',
        diagramLabel: 'Inventory → Risk Score → Discount / Transfer',
      },
    ],
    outcomes: [
      { label: 'Focus', value: 'Retail AI' },
      { label: 'Repo', value: 'Verified' },
      { label: 'Status', value: 'Hackathon' },
    ],
    outcomeSummary:
      'Hackathon build exploring how forecasting and dynamic markdowns can curb retail stock waste.',
  },
  {
    slug: 'radiation-monitoring-system',
    title: 'Radiation Detection System',
    summary: 'Hardware prototype counting detector pulses with visual OLED feedback and audible alerts.',
    year: '2025',
    role: 'Embedded & Software Developer',
    client: 'Academic Prototype',
    sector: 'Hardware & Embedded',
    status: 'Prototype',
    featured: true,
    categories: ['Featured', 'Hardware', 'Systems'],
    stack: ['Raspberry Pi', 'Raspberry Pi Pico', 'C/C++', 'Python', 'OLED', 'PostgreSQL / SQLite'],
    features: [
      'Interrupt-based pulse counting',
      'Real-time OLED display readout',
      'Threshold-triggered buzzer alerts',
      'Local database logging of readings',
    ],
    repoNote: 'Repository coming soon',
    accentColor: '#ff8a65',
    cardTone: 'from-[#281b16] via-[#1c1614] to-[#10110f]',
    previewType: 'analytics',
    problem:
      'Reliably capturing rapid detector pulses without dropping counts while alerting users immediately when levels cross safe thresholds.',
    constraints: [
      'Microcontroller interrupt timing accuracy',
      'Clear status feedback on a compact OLED screen',
      'Structured persistence for post-run analysis',
    ],
    ownership: [
      'Explored interrupt-driven pulse counting on Raspberry Pi Pico',
      'Integrated threshold alerts and OLED feedback logic',
      'Structured logging workflow with Python and SQL storage',
    ],
    teamScope: 'Academic hardware prototype.',
    decisions: [
      {
        title: 'Interrupt-driven counting over polling',
        rationale: 'Polling loops risk missing fast pulse events.',
        detail: 'Counted pulses via hardware interrupts and flushed summaries periodically.',
        diagramLabel: 'Pulse IRQ → Counter → OLED + Buzzer + DB',
      },
    ],
    outcomes: [
      { label: 'Hardware', value: 'Pi + Pico' },
      { label: 'Alerts', value: 'OLED + Buzzer' },
      { label: 'Status', value: 'Prototype' },
    ],
    outcomeSummary:
      'Academic hardware prototype combining embedded C/C++ pulse counting with Python data logging.',
  },
  {
    slug: 'clippora',
    title: 'Clippora',
    summary: 'Interactive AI companion and floating chatbot concept with expressive character reactions.',
    year: '2026',
    role: 'Frontend & AI Developer',
    client: 'Personal Web Project',
    sector: 'Interactive AI Web',
    status: 'Planned',
    featured: true,
    categories: ['Featured', 'AI', 'Web', 'Concept'],
    stack: ['React', 'Vite', 'JavaScript', 'AI Integration'],
    features: [
      'Floating, draggable chatbot widget',
      'Animated character expressions & reactions',
      'Conversational AI interactions',
      'Reusable companion experience for websites',
    ],
    repoNote: 'Previously shared URL (PrinceG8070/Clipora) returned 404 — verify visibility or add when public',
    accentColor: '#b9a7ee',
    cardTone: 'from-[#1e1a2a] via-[#17161e] to-[#10110f]',
    previewType: 'ai-chat',
    problem:
      'Standard website chat widgets feel static and impersonal. Clippora explores giving sites a lightweight, expressive AI companion.',
    constraints: [
      'Keep widget non-intrusive and draggable on screen',
      'Smooth expression swaps without heavy runtime overhead',
      'Reusable across multiple personal web projects',
    ],
    ownership: [
      'Defined interactive companion UX and floating widget requirements',
      'Planned modular React + Vite architecture for easy embedding',
    ],
    teamScope: 'Personal project — repository link pending verification (not yet public on GitHub).',
    decisions: [
      {
        title: 'Expression-driven chat UI',
        rationale: 'Character cues make conversational states easier to read.',
        detail: 'Mapped idle, thinking, and reply states to animated reactions.',
        diagramLabel: 'User Prompt → State → Reaction + Reply',
      },
    ],
    outcomes: [
      { label: 'Type', value: 'AI Companion' },
      { label: 'Repo status', value: 'Unverified' },
      { label: 'Status', value: 'Planned' },
    ],
    outcomeSummary:
      'Interactive AI companion concept designed to make websites more engaging through expressive character animations.',
  },
  {
    slug: 'adaptive-ai',
    title: 'AdaptiveAI',
    summary: 'AI-powered personalized study planner concept generating roadmaps, schedules, and quizzes.',
    year: '2026',
    role: 'AI Product Designer / Developer',
    client: 'AI Product Concept',
    sector: 'EdTech & AI',
    status: 'Concept',
    featured: true,
    categories: ['Featured', 'AI', 'Concept'],
    stack: ['React', 'Python', 'AI / LLM Integration'],
    features: [
      'Goal- and deadline-aware AI learning roadmaps',
      'Daily schedules & automatic rescheduling',
      'Adaptive quizzes & weak-area detection',
      'Progress tracking & gamification',
    ],
    repoNote: 'Repository coming soon',
    accentColor: '#7cb8ff',
    cardTone: 'from-[#141f2c] via-[#131920] to-[#10110f]',
    previewType: 'fintech',
    problem:
      'Static study timetables fall apart the moment a student misses a day or hits a difficult topic.',
    constraints: [
      'Adapting plans around realistic daily hours and deadlines',
      'Identifying weak concepts clearly without overwhelming students',
    ],
    ownership: ['Designed core learning-loop concept, roadmap structure, and rescheduling flow'],
    teamScope: 'Concept stage — no public implementation repository yet.',
    decisions: [
      {
        title: 'Automatic rescheduling loop',
        rationale: 'Missed sessions shouldn’t derail an entire exam plan.',
        detail: 'Rebalances remaining topics based on priority and weak-area scores.',
        diagramLabel: 'Goals + Time → Roadmap → Quiz → Rebalance',
      },
    ],
    outcomes: [
      { label: 'Stage', value: 'Concept' },
      { label: 'Domain', value: 'EdTech AI' },
      { label: 'Repo', value: 'Coming soon' },
    ],
    outcomeSummary:
      'Personalized learning planner concept combining adaptive schedules, quizzes, and progress tracking.',
  },
  // ── Additional Concepts & Verified Public GitHub Repos ───────────────────
  {
    slug: 'ai-english-speaking-tutor',
    title: 'AI English Speaking Tutor',
    summary: 'Voice-based English learning companion concept with pronunciation feedback and rewards.',
    year: '2026',
    role: 'Concept Creator',
    client: 'AI Product Concept',
    sector: 'AI & Voice',
    status: 'Concept',
    featured: false,
    categories: ['AI', 'Concept'],
    stack: ['React', 'Python', 'Speech Recognition', 'AI APIs'],
    features: [
      'Interactive voice conversations',
      'Pronunciation & fluency feedback',
      'Guided speaking exercises & levels',
      'Rewards & progress tracking',
    ],
    repoNote: 'Repository coming soon',
    accentColor: '#9bf2d0',
    cardTone: 'from-[#14201c] to-[#10110f]',
    previewType: 'ai-chat',
    problem: 'Learners rarely get low-pressure, instant spoken feedback outside classrooms.',
    constraints: ['Concept stage — voice latency and accurate scoring to evaluate during build'],
    ownership: ['Defined voice learning loop, level progression, and feedback goals'],
    teamScope: 'Concept stage.',
    decisions: [{ title: 'Short guided speaking loops', rationale: 'Builds confidence faster than open-ended prompts.', detail: 'Pairs scenario prompts with immediate feedback tips.', diagramLabel: 'Speak → Transcribe → Feedback → Level' }],
    outcomes: [{ label: 'Status', value: 'Concept' }],
    outcomeSummary: 'Voice-first language practice concept targeting approachable speaking confidence.',
  },
  {
    slug: 'hawker-alert',
    title: 'Hawker Alert',
    summary: 'Location-based concept connecting users with nearby street vendors via proximity alerts.',
    year: '2025',
    role: 'Concept Creator',
    client: 'Product Concept',
    sector: 'Location-Based App',
    status: 'Concept',
    featured: false,
    categories: ['Web', 'Concept'],
    stack: ['Location APIs', 'Web / Mobile Concept'],
    features: [
      'Location-based vendor discovery',
      'Distance-based proximity notifications',
      'Vendor profiles & schedules',
    ],
    repoNote: 'Repository coming soon',
    accentColor: '#ffc83d',
    cardTone: 'from-[#221e14] to-[#10110f]',
    previewType: 'platform',
    problem: 'Customers often miss roaming street vendors simply because they don’t know when one is nearby.',
    constraints: ['Concept stage — privacy-safe location updates & low battery usage'],
    ownership: ['Product concept & feature definition'],
    teamScope: 'Concept stage.',
    decisions: [{ title: 'User-defined alert radius', rationale: 'Prevents noisy notifications.', detail: 'Triggers alerts only when favorite vendors enter a chosen zone.', diagramLabel: 'Vendor Pin → Radius Check → Alert' }],
    outcomes: [{ label: 'Status', value: 'Concept' }],
    outcomeSummary: 'Hyperlocal discovery concept designed for everyday neighborhood street vendors.',
  },
  {
    slug: 'ai-grievance-platform',
    title: 'AI Grievance Platform',
    summary: 'Intelligent complaint management concept exploring semantic search and embeddings.',
    year: '2025',
    role: 'AI / Search Explorer',
    client: 'AI Project Concept',
    sector: 'Information Retrieval',
    status: 'Concept',
    featured: false,
    categories: ['AI', 'Systems', 'Concept'],
    stack: ['Python', 'Embeddings', 'ElasticSearch', 'Jina AI'],
    features: [
      'Complaint organization & tagging',
      'Semantic similarity search',
      'Faster retrieval of related grievances',
    ],
    repoNote: 'Repository coming soon',
    accentColor: '#b9a7ee',
    cardTone: 'from-[#1b1824] to-[#10110f]',
    previewType: 'dashboard',
    problem: 'Keyword search misses duplicate or related complaints phrased differently.',
    constraints: ['Concept stage — evaluating embedding quality and retrieval relevance'],
    ownership: ['Explored semantic search architecture with embeddings and ElasticSearch'],
    teamScope: 'Concept stage.',
    decisions: [{ title: 'Semantic retrieval over exact match', rationale: 'Groups similar issues reliably.', detail: 'Stores vector embeddings alongside structured complaint metadata.', diagramLabel: 'Complaint → Embedding → ElasticSearch' }],
    outcomes: [{ label: 'Status', value: 'Concept' }],
    outcomeSummary: 'Information-retrieval concept focused on organizing complaints with semantic search.',
  },
  {
    slug: 'rock-paper-scissors-fullstack',
    title: 'RPS Full-Stack',
    summary: 'Full-stack Rock Paper Scissors application built across Kotlin Spring Boot, MySQL, React, and Flutter.',
    year: '2026',
    role: 'Full-Stack Developer',
    client: 'Public GitHub Repo',
    sector: 'Full-Stack Web & Mobile',
    status: 'Implemented',
    featured: false,
    categories: ['Web', 'Systems'],
    stack: ['Kotlin', 'Spring Boot', 'MySQL', 'React', 'Flutter', 'Firebase'],
    features: [
      'Multi-client frontend exploration (React & Flutter)',
      'Kotlin Spring Boot backend API',
      'MySQL & Firebase integration',
    ],
    repoUrl: 'https://github.com/PrinceG8070/rock-paper-scissors-fullstack',
    accentColor: '#c7ff3e',
    cardTone: 'from-[#1a1f16] to-[#10110f]',
    previewType: 'platform',
    problem: 'Connecting multiple frontend clients to a unified Kotlin backend and database stack.',
    constraints: ['Learning cross-stack integration across web, mobile, and backend'],
    ownership: ['Built and published repository on GitHub (PrinceG8070/rock-paper-scissors-fullstack)'],
    teamScope: 'Verified public repository.',
    decisions: [{ title: 'Shared REST contract across clients', rationale: 'Allows React and Flutter to reuse backend logic.', detail: 'Centralized game and persistence logic in Spring Boot.', diagramLabel: 'React / Flutter → Spring Boot → MySQL' }],
    outcomes: [{ label: 'Repo', value: 'Verified' }],
    outcomeSummary: 'Multi-stack learning build connecting Kotlin Spring Boot with React, Flutter, MySQL, and Firebase.',
  },
  {
    slug: 'medivault-ai',
    title: 'MediVault AI',
    summary: 'TypeScript repository exploring AI-assisted workflows on GitHub.',
    year: '2025',
    role: 'Developer',
    client: 'Public GitHub Repo',
    sector: 'AI & TypeScript',
    status: 'In Progress',
    featured: false,
    categories: ['AI', 'Web'],
    stack: ['TypeScript'],
    features: ['Public TypeScript repository under PrinceG8070'],
    repoUrl: 'https://github.com/PrinceG8070/medivault-ai',
    accentColor: '#7cb8ff',
    cardTone: 'from-[#141c26] to-[#10110f]',
    previewType: 'fintech',
    problem: 'Exploring structured TypeScript patterns for AI-assisted applications.',
    constraints: ['Public repository verified via GitHub API'],
    ownership: ['Published at PrinceG8070/medivault-ai'],
    teamScope: 'Verified public repository.',
    decisions: [{ title: 'Typed data contracts', rationale: 'Reduces runtime mistakes early.', detail: 'Built with TypeScript.', diagramLabel: 'UI → Typed API → Data' }],
    outcomes: [{ label: 'Repo', value: 'Verified' }],
    outcomeSummary: 'Public TypeScript project repository available for inspection on GitHub.',
  },
];

export const CAPABILITIES: Capability[] = [
  {
    id: 'ai-ml',
    title: 'AI & ML Projects',
    shortDesc:
      'Exploring AI-powered applications, LLM integrations, prompt engineering, and intelligent workflows.',
    problemSolved:
      'Turning practical student and real-world ideas into guided AI-assisted prototypes.',
    deliverables: [
      'Prompt engineering & LLM integration experiments',
      'AI companion & study planner concepts',
      'Semantic search & embedding exploration',
      'Forecasting & recommendation workflows',
    ],
    tools: ['Python', 'LLMs', 'AI Agents', 'Prompts'],
    glyph: 'orbit',
    filterTarget: 'AI',
    exampleSlugs: ['shelfpulse-ai', 'clippora'],
    avatarIndex: 1,
  },
  {
    id: 'web-development',
    title: 'Web Development',
    shortDesc:
      'Building clean, responsive web interfaces using React, Vite, Tailwind CSS, HTML5, CSS3, and JavaScript.',
    problemSolved:
      'Making interactive websites accessible, fast, and readable across desktop and mobile screens.',
    deliverables: [
      'Responsive UI layouts & reusable components',
      'Interactive animations & motion polish',
      'Client-side routing, filters & forms',
      'Clean component-based React + Vite setups',
    ],
    tools: ['React', 'Vite', 'Tailwind', 'JS'],
    glyph: 'cross',
    filterTarget: 'Web',
    exampleSlugs: ['yummygo-canteen', 'clippora'],
    avatarIndex: 0,
  },
  {
    id: 'backend-databases',
    title: 'Backend & APIs',
    shortDesc:
      'Developing REST APIs and relational schemas with Python, FastAPI, PHP, MySQL, PostgreSQL, and SQLite.',
    problemSolved:
      'Structuring dependable data flows, authentication, and CRUD workflows behind web apps.',
    deliverables: [
      'FastAPI & PHP backend endpoints',
      'Relational database design & queries',
      'Role-based login & order management flows',
      'API integration across frontend clients',
    ],
    tools: ['FastAPI', 'PHP', 'MySQL', 'Postgres'],
    glyph: 'tri',
    filterTarget: 'Web',
    exampleSlugs: ['yummygo-canteen', 'rock-paper-scissors-fullstack'],
    avatarIndex: 2,
  },
  {
    id: 'observability-infra',
    title: 'Observability & Tools',
    shortDesc:
      'Learning Docker, Grafana, Prometheus, Loki, Tempo, and OpenTelemetry on microservices setups.',
    problemSolved:
      'Seeing what actually happens inside distributed services through metrics, logs, and traces.',
    deliverables: [
      'Containerized Docker learning stacks',
      'OpenTelemetry request correlation',
      'Prometheus metrics & Grafana dashboards',
      'Centralized logging exploration with Loki',
    ],
    tools: ['Docker', 'Grafana', 'Prometheus', 'OTel'],
    glyph: 'burst',
    filterTarget: 'Systems',
    exampleSlugs: ['mumbai-local-tracker', 'shelfpulse-ai'],
    avatarIndex: 0,
  },
  {
    id: 'hardware-embedded',
    title: 'Hardware Prototypes',
    shortDesc:
      'Combining Raspberry Pi, Raspberry Pi Pico, C/C++, Python, and sensors for academic prototypes.',
    problemSolved:
      'Connecting real-world sensor pulses to visual readouts, threshold alerts, and database logs.',
    deliverables: [
      'Interrupt-based pulse counting logic',
      'OLED display & buzzer threshold alerts',
      'Python logging into SQLite / PostgreSQL',
    ],
    tools: ['RPi', 'Pico', 'C/C++', 'SQLite'],
    glyph: 'dots',
    filterTarget: 'Hardware',
    exampleSlugs: ['radiation-monitoring-system', 'mumbai-local-tracker'],
    avatarIndex: 1,
  },
  {
    id: 'ui-ux-exploration',
    title: 'Creative UI / UX',
    shortDesc:
      'Caring about visual hierarchy, clear typography, subtle interactions, and expressive web character.',
    problemSolved:
      'Making developer projects feel thoughtful, approachable, and enjoyable to explore.',
    deliverables: [
      'Clear hierarchy & scannable layouts',
      'Playful hover states & character interactions',
      'Mobile-friendly spacing & accessible contrast',
    ],
    tools: ['UI/UX', 'Motion', 'CSS3', 'A11y'],
    glyph: 'pinwheel',
    filterTarget: 'Featured',
    exampleSlugs: ['clippora', 'adaptive-ai'],
    avatarIndex: 2,
  },
];

// Planned / Other product ideas (explicitly labeled Planned — NOT completed projects!)
export const LAB_TEMPLATES: LabTemplate[] = [
  {
    slug: 'qr-restaurant-menu',
    title: 'QR Restaurant Digital Menu',
    tagline: 'Idea for a fast scan-to-browse digital menu experience for cafes and restaurants.',
    status: 'Planned',
    whoItIsFor: 'Small eateries wanting instant mobile menus without app downloads.',
    whatsIncluded: [
      'Category browsing & mobile-first layout (planned)',
      'Simple QR code generation per table (planned)',
    ],
    stack: ['React', 'Tailwind CSS', 'Planned'],
    accent: '#c7ff3e',
    year: 'Idea',
    glyph: 'dots',
  },
  {
    slug: 'ai-media-downloader',
    title: 'AI Video & Media Manager',
    tagline: 'Concept for organizing and managing downloaded media clips with smart tagging.',
    status: 'Planned',
    whoItIsFor: 'Creators and students collecting reference videos and clips.',
    whatsIncluded: [
      'Metadata tagging & searchable library (planned)',
      'Clean playlist-style organization (planned)',
    ],
    stack: ['Python', 'React', 'Planned'],
    accent: '#9bf2d0',
    year: 'Idea',
    glyph: 'spark',
  },
  {
    slug: 'qr-docs-notes-share',
    title: 'QR Docs, Notes & Chat Share',
    tagline: 'Concept for sharing classroom notes, documents, and quick links via scannable QR codes.',
    status: 'Planned',
    whoItIsFor: 'Students sharing study material quickly during lectures or labs.',
    whatsIncluded: [
      'Instant temporary room links & QR codes (planned)',
      'Quick note & file preview (planned)',
    ],
    stack: ['React', 'FastAPI', 'Planned'],
    accent: '#ffc83d',
    year: 'Idea',
    glyph: 'globe',
  },
  {
    slug: 'clippora-browser-extension',
    title: 'Clippora Browser Extension',
    tagline: 'Interactive browser extension idea bringing the Clippora AI companion across web pages.',
    status: 'Planned',
    whoItIsFor: 'Users wanting a friendly lightweight AI helper in their browser.',
    whatsIncluded: [
      'Toggleable floating companion overlay (planned)',
      'Context-aware quick prompts (planned)',
    ],
    stack: ['JavaScript', 'React', 'Extensions API'],
    accent: '#b9a7ee',
    year: 'Idea',
    glyph: 'orbit',
  },
];

export const ABOUT_TIMELINE = [
  {
    period: '2024',
    title: 'Started B.E. in CS & AI/ML at APSIT',
    desc: 'Joined A. P. Shah Institute of Technology, Thane (Batch 2024–2028, Division TE-A) to build strong foundations in programming, data structures, databases, and AI/ML.',
  },
  {
    period: '2024 — 2025',
    title: 'Web Apps, Databases & Hardware',
    desc: 'Built practical academic systems including YummyGo (PHP + MySQL college canteen system) and a Raspberry Pi Pico radiation monitoring prototype.',
  },
  {
    period: '2025 — 2026',
    title: 'Observability, Full-Stack & Hackathons',
    desc: 'Explored microservices observability with Mumbai Local Tracker (Docker, Grafana, Prometheus, Loki, Tempo, OpenTelemetry), ShelfPulse AI, and multi-stack Kotlin + React builds.',
  },
  {
    period: 'Now',
    title: 'AI Agents & Interactive Experiences',
    desc: 'Serving as Class Representative / Student Coordinator while learning Redis, AI Agents, LLM Integration, and crafting expressive web experiences like this portfolio.',
  },
];

export const MENU_ITEMS = [
  { to: '/work', label: 'WORK', glyph: 'burst' as GlyphName },
  { to: '/capabilities', label: 'SKILLS', glyph: 'pinwheel' as GlyphName },
  { to: '/about', label: 'ABOUT', glyph: 'clover' as GlyphName },
  { to: '/labs', label: 'IDEAS', glyph: 'orbit' as GlyphName },
  { to: '/inquire', label: 'INQUIRE', glyph: 'spark' as GlyphName },
];

export function getFilterCounts(): Record<FilterOption, number> {
  const counts: Record<FilterOption, number> = {
    All: PROJECTS.length,
    Featured: 0,
    AI: 0,
    Web: 0,
    Systems: 0,
    Hardware: 0,
    Concept: 0,
  };
  for (const p of PROJECTS) {
    for (const c of p.categories) {
      counts[c] += 1;
    }
  }
  return counts;
}
