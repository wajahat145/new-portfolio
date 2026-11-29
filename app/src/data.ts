import { recommendations } from './recommendations'

export const linkedin = 'https://www.linkedin.com/in/dev-wajahat/'

// A file in app/public/. Set to '' to hide the photo.
export const profilePhoto: string = '/me.png'

// Scale figures describe the companies and platforms, as worded in the LinkedIn summary.
export const stats = [
  { value: '5+', label: 'Years building production systems' },
  { value: '£10B', label: 'In annual insurance premiums at companies I shipped for' },
  { value: '9.1M+', label: 'Registered banking users, with 75,000+ agents' },
  { value: '400+', label: 'German rehab clinics in clinical workflows, with 59,000+ suppliers' },
]

export const skillLines = [
  {
    id: 'backend',
    label: 'Backend & Languages',
    color: '#2f80ed',
    skills: ['C#', '.NET 10', '.NET 8', '.NET Core', 'ASP.NET Core', 'Node.js', 'NestJS', 'TypeScript', 'JavaScript', 'Python', 'Express.js'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    color: '#12b5cb',
    skills: ['React', 'Next.js', 'Angular', 'TypeScript', 'HTML/CSS', 'Material UI', 'AG-Grid', 'RxJS'],
  },
  {
    id: 'architecture',
    label: 'APIs & Architecture',
    color: '#8b5cf6',
    skills: ['REST APIs', 'Microservices', 'Event-Driven Architecture', 'CQRS', 'gRPC', 'GraphQL', 'Domain-Driven Design'],
  },
  {
    id: 'cloud',
    label: 'Cloud & Infrastructure',
    color: '#f2994a',
    skills: ['Azure', 'GCP', 'AWS', 'Docker', 'Kubernetes', 'Terraform', 'Infrastructure as Code'],
  },
  {
    id: 'data',
    label: 'Databases',
    color: '#27ae60',
    skills: ['PostgreSQL', 'SQL Server', 'Oracle', 'MySQL', 'MongoDB', 'Redis', 'Entity Framework Core', 'Query Optimization'],
  },
  {
    id: 'devops',
    label: 'DevOps & CI/CD',
    color: '#eb5757',
    skills: ['GitHub Actions', 'GitLab CI/CD', 'Azure DevOps', 'Jenkins', 'Git'],
  },
  {
    id: 'observability',
    label: 'Observability',
    color: '#f2c94c',
    skills: ['ELK Stack', 'Grafana', 'Prometheus', 'Application Insights', 'Datadog', 'OpenTelemetry', 'Jaeger'],
  },
  {
    id: 'testing',
    label: 'Testing',
    color: '#9bc53d',
    skills: ['Unit Testing', 'Integration Testing', 'xUnit', 'Jest', 'TDD', 'Playwright'],
  },
  {
    id: 'domain',
    label: 'Domain',
    color: '#ec5c9b',
    skills: ['FHIR', 'HL7 v2', 'Healthcare IT', 'FinTech'],
  },
  {
    id: 'practices',
    label: 'Practices',
    color: '#8d99ae',
    skills: [
      'Agile/Scrum',
      'SOLID Principles',
      'Clean Code',
      'Code Reviews',
      'Technical Leadership',
      'Mentoring',
      'AI-Assisted Development',
      'GitHub Copilot',
      'Performance Optimization',
      'Distributed Systems',
    ],
  },
]

export const focusAreas = [
  {
    title: 'Backend & Cloud',
    text: 'Backend services on Docker and Kubernetes, distributed microservices on Azure, and REST APIs under sustained load.',
  },
  {
    title: 'Full Stack',
    text: 'C# and Node on multi-database backends (PostgreSQL, SQL Server, Oracle), with TypeScript across React and Angular on the frontend.',
  },
  {
    title: 'Complex Domains',
    text: 'My work sits in regulated and process-heavy environments including fintech, insurance, healthcare, and industrial software.',
  },
]

export const projects = [
  {
    name: 'Entlass-Manager',
    company: 'Verbund Pflegehilfe',
    domain: 'Healthcare',
    link: 'https://entlassmanager.pflegehilfe.org/',
    impact: 'Delivered the AHB feature and supported digital discharge-management workflows.',
    description:
      'Built healthcare workflows for social services and clinic coordination, with a focus on reliable backend behavior, practical UI flows, and domain-heavy integrations.',
  },
  {
    name: 'Instant Mortgage',
    company: 'PRYPCO',
    domain: 'Mortgage',
    link: 'https://prypco.com/mortgage',
    impact: 'Backend engineering on PRYPCO’s instant digital mortgage pre-approval product.',
    description:
      'InstaMortgage is designed to help eligible buyers get mortgage pre-approval in just 2 minutes, completely online, with no paperwork or branch visits.',
  },
  {
    name: 'Orca Insurance Platform',
    company: 'Imaginera',
    domain: 'Insurance',
    link: 'https://www.imaginera.co.uk/product',
    impact: 'Worked on insurance workflows with strong emphasis on backend reliability and maintainability.',
    description:
      'Contributed to insurance product workflows and internal platform modules, with emphasis on backend reliability, SQL performance, and maintainable business logic.',
  },
  {
    name: 'Konnect by HBL',
    company: 'HBL',
    domain: 'Banking',
    link: 'https://www.hbl.com/personal/konnect/agent',
    impact: 'Supported digital banking and wallet flows for transfers, payments, and customer-facing transaction journeys.',
    description:
      'Worked in fintech on branchless banking capabilities and transaction-driven experiences where correctness, performance, and integration quality matter.',
  },
  {
    name: 'TimePay & Payroll',
    company: 'Starsys Solutions',
    domain: 'Industrial IT',
    link: 'https://starsyssolutions.com/',
    impact: 'Built software around attendance, payroll, GPS tracking, and hardware-adjacent business automation.',
    description:
      'Developed product modules in an industrial IT setting that combined business workflows, operational reporting, and SDK-style integration work.',
  },
]

type Stop = {
  company: string
  period: string
  stop: string
  type: string
  domain?: string
  role: string
  earlierRole?: string
  summary?: string
  bullets: string[]
}

// Oldest first, so the route map reads from the first stop to the current one.
export const experience: Stop[] = [
  {
    company: 'Starsys Solutions',
    period: 'Jul 2020 – Feb 2022',
    stop: 'Jul 2020',
    type: 'Full-time · Karachi, on-site',
    domain: 'Industrial IT',
    role: 'Full Stack Engineer',
    summary: 'Built workforce-management and operational software with payroll, GPS tracking, and integration-heavy modules.',
    bullets: [
      'Developed product modules for attendance, payroll, and workforce automation.',
      'Worked close to business processes and reporting-oriented product requirements.',
      'Built software in an environment that included hardware-adjacent integration work.',
    ],
  },
  {
    company: 'HBL',
    period: 'Mar 2022 – Aug 2023',
    stop: 'Mar 2022',
    type: 'Full-time · Karachi, on-site',
    domain: 'Banking',
    role: 'Product Development Engineer',
    earlierRole: 'Joined as Software Engineer (Mar – Dec 2022), then Product Development Engineer (Jan – Aug 2023).',
    summary: 'Contributed to transaction-oriented banking systems supporting customer-facing financial flows.',
    bullets: [
      'Worked on banking and wallet-related product workflows.',
      'Built software around correctness, integration quality, and operational reliability.',
      'Supported payments and transaction-heavy systems in a fintech environment.',
    ],
  },
  {
    company: 'Imaginera',
    period: 'Sep 2023 – Jul 2025',
    stop: 'Sep 2023',
    type: 'Full-time · Oxford, remote',
    domain: 'Insurance',
    role: 'Software Engineer',
    summary: 'Worked on insurance software where clean backend structure, SQL performance, and delivery consistency mattered.',
    bullets: [
      'Contributed to insurance workflows with emphasis on backend reliability and maintainable business logic.',
      'Improved SQL-facing application behavior and supported stable feature delivery.',
      'Worked in a product context where architecture and operational quality both mattered.',
    ],
  },
  {
    company: 'PRYPCO',
    period: 'Jul 2025 – Dec 2025',
    stop: 'Jul 2025',
    type: 'Contract · Remote',
    domain: 'Mortgage',
    role: 'Backend Engineer',
    summary: 'Backend engineering on Instant Mortgage, PRYPCO’s instant digital mortgage pre-approval product.',
    bullets: [],
  },
  {
    company: 'Verbund Pflegehilfe',
    period: 'Nov 2025 – Apr 2026',
    stop: 'Nov 2025',
    type: 'Contract · Germany, on-site',
    domain: 'Healthcare',
    role: 'Software Engineer',
    summary: 'Built digital discharge-management workflows with strong backend ownership and integration-heavy product delivery.',
    bullets: [
      'Delivered the AHB feature and supported domain-heavy clinic workflows.',
      'Worked across backend services, APIs, database changes, and practical UI flows.',
      'Handled healthcare integrations shaped by FHIR R4, HL7 v2, and KIS-related requirements.',
    ],
  },
  {
    company: 'Freelance',
    period: 'May 2026 – Present',
    stop: 'May 2026',
    type: 'Self-employed · Berlin',
    role: 'Freelance Software Development Engineer',
    bullets: [],
  },
]

export const certifications = [
  // No completion date supplied for these two. The first is an exam-prep course, not the exam certificate.
  {
    title: 'Anthropic Claude Certified Developer Foundations (CCDV-F) Cert Prep',
    issuer: 'Course by Tutorials Dojo · LinkedIn',
    date: '',
  },
  {
    title: 'Career Essentials in Generative AI by Microsoft and LinkedIn',
    issuer: 'Learning path · Microsoft and LinkedIn',
    date: '',
  },
  { title: '.NET UI Big Picture: Desktop, ASP.NET and Cross-Platform', issuer: 'LinkedIn', date: 'Nov 2026' },
  { title: 'Software Architecture: Patterns for Developers', issuer: 'LinkedIn', date: 'Nov 2026' },
  { title: 'Mastering Observability with OpenTelemetry', issuer: 'LinkedIn', date: 'Nov 2026' },
  { title: 'Build a Microservice with Go', issuer: 'LinkedIn', date: 'Jun 2026' },
  { title: 'Learning Go', issuer: 'LinkedIn', date: 'Jun 2026' },
  { title: 'Building RESTful APIs with Node.js and Express', issuer: 'LinkedIn', date: 'Apr 2025' },
  { title: 'Docker on Azure', issuer: 'LinkedIn', date: 'Mar 2025' },
  { title: 'Learning RxJS', issuer: 'LinkedIn', date: 'Jan 2025' },
  { title: 'Learn to build e-commerce app with .Net Core and Angular', issuer: 'Udemy', date: 'Jul 2023' },
]

export const awards = [
  {
    title: 'ICPC, GIKI Islamabad',
    result: '21st of 110 teams',
    date: 'Nov 2019',
    text: 'International Collegiate Programming Contest, competing as TeamCuber.',
  },
  {
    title: 'PAF-KIET FLAIR’19 Pro Battle',
    result: 'Runner-up',
    date: 'Oct 2019',
    text: 'Competed as TeamCuber.',
  },
  {
    title: 'PAF-KIET OOP Pro Battle',
    result: 'Runner-up',
    date: 'Oct 2019',
    text: 'Competed as TeamCuber.',
  },
]

export const languages = [
  { name: 'English', level: 'Professional working proficiency' },
  { name: 'German', level: 'Elementary proficiency' },
]

export const sections = [
  { id: 'reviews', label: 'Reviews', status: `${recommendations.length} voices` },
  { id: 'about', label: 'About', status: `${focusAreas.length} focus areas` },
  { id: 'experience', label: 'Experience', status: `${experience.length} stops` },
  { id: 'projects', label: 'Projects', status: `${projects.length} tickets` },
  { id: 'skills', label: 'Skills', status: `${skillLines.length} lines` },
  { id: 'credentials', label: 'Credentials', status: `${certifications.length} certificates` },
  { id: 'contact', label: 'Contact', status: 'Open' },
]

export const contactItems = [
  {
    icon: 'email',
    label: 'Email',
    value: 'wajahat.career@gmail.com',
    href: 'mailto:wajahat.career@gmail.com',
  },
  {
    icon: 'phone',
    label: 'Phone',
    value: '+49 155 633 98 329',
    href: 'tel:+4915563398329',
  },
  {
    icon: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/dev-wajahat',
    href: linkedin,
  },
  {
    icon: 'location',
    label: 'Location',
    value: 'Am Maselakepark, 13587 Berlin',
    href: 'https://www.google.com/maps/search/?api=1&query=Am+Maselakepark%2C+13587+Berlin%2C+Germany',
  },
]
