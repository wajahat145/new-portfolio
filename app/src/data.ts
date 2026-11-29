export const linkedin = 'https://www.linkedin.com/in/dev-wajahat/'

// A file in app/public/. Set to '' to hide the photo.
export const profilePhoto: string = '/me.png'

export const heroTags = ['Backend Engineering', '.NET & C#', 'Azure', 'Microservices']

// Scale figures describe the companies and platforms, not personal totals.
export const stats = [
  { value: '6+', label: 'Years of software engineering experience' },
  { value: '75,000+', label: 'Banking agents on platforms I worked on' },
  { value: '430,000+', label: 'Monthly API requests on an insurance platform I built for' },
  { value: '500', label: 'Rehabilitation clinics in healthcare workflow scope' },
]

export const skillLines = [
  {
    id: 'backend',
    label: 'Backend Engineering',
    color: '#2f80ed',
    skills: ['C#', '.NET', 'ASP.NET Core', 'Node.js', 'TypeScript', 'NestJS', 'JavaScript', 'Python', 'Express.js', 'Entity Framework Core'],
  },
  {
    id: 'frontend',
    label: 'Frontend Development',
    color: '#12b5cb',
    skills: ['React', 'Next.js', 'Angular', 'Blazor', 'HTML', 'CSS', 'Material UI', 'AG-Grid', 'RxJS'],
  },
  {
    id: 'architecture',
    label: 'Architecture & APIs',
    color: '#8b5cf6',
    skills: ['REST APIs', 'Microservices', 'Distributed Systems', 'Event-Driven Architecture', 'CQRS', 'Domain-Driven Design', 'gRPC', 'GraphQL'],
  },
  {
    id: 'cloud',
    label: 'Cloud & Infrastructure',
    color: '#f2994a',
    skills: ['Microsoft Azure', 'Docker', 'AWS', 'GCP', 'Kubernetes', 'Terraform', 'Infrastructure as Code'],
  },
  {
    id: 'data',
    label: 'Databases & Data',
    color: '#27ae60',
    skills: ['PostgreSQL', 'SQL Server', 'Oracle', 'MySQL', 'MongoDB', 'Redis', 'Query Optimization', 'Database Design'],
  },
  {
    id: 'quality',
    label: 'Quality & Observability',
    color: '#eb5757',
    skills: ['xUnit', 'Jest', 'Playwright', 'Unit Testing', 'Integration Testing', 'TDD', 'OpenTelemetry', 'Prometheus', 'Grafana', 'ELK Stack', 'Application Insights'],
  },
]

// Shown below the main categories.
export const extraSkills = [
  {
    id: 'domain',
    label: 'Industry Expertise',
    color: '#ec5c9b',
    skills: ['Healthcare IT', 'FHIR', 'HL7 v2', 'FinTech', 'Insurance', 'Industrial IoT'],
  },
  {
    id: 'practices',
    label: 'Engineering Practices',
    color: '#8d99ae',
    skills: [
      'SOLID Principles',
      'Clean Code',
      'Code Reviews',
      'Technical Leadership',
      'Mentoring',
      'Performance Optimization',
      'AI-Assisted Development',
    ],
  },
]

// The skills best supported by the work history get a stronger badge.
export const coreSkills = new Set([
  'C#',
  '.NET',
  'ASP.NET Core',
  'Node.js',
  'TypeScript',
  'Microsoft Azure',
  'SQL Server',
  'PostgreSQL',
  'Microservices',
  'REST APIs',
  'Docker',
  'Distributed Systems',
])

export const focusAreas = [
  {
    title: 'Backend & Cloud Engineering',
    text: 'Design and develop scalable backend services using C#/.NET and Node.js, building REST APIs, distributed microservices, and cloud-native workloads with Azure, Docker, and Kubernetes.',
  },
  {
    title: 'Full-Stack Development',
    text: 'Build end-to-end enterprise applications, from backend services and database architecture to responsive interfaces using React, Angular, and TypeScript.',
  },
  {
    title: 'Complex Business Domains',
    text: 'Experience working across fintech, insurance, healthcare, and industrial software, where data integrity, integration reliability, security, and complex business workflows matter.',
  },
]

export const projects = [
  {
    name: 'Entlass-Manager',
    company: 'Verbund Pflegehilfe',
    domain: 'Healthcare',
    link: 'https://entlassmanager.pflegehilfe.org/',
    summary: 'Multi-tenant healthcare SaaS supporting German hospital discharge-management workflows.',
    contribution:
      'Delivered the AHB document-generation service supporting 500 clinics and 49,000+ suppliers, implemented backend workflows, and automated document verification to reduce release verification time by 50%.',
    technologies: ['C#', 'ASP.NET Core', 'EF Core', 'Azure SQL', 'Docker', 'React', 'TypeScript'],
  },
  {
    name: 'Instant Mortgage',
    company: 'PRYPCO',
    domain: 'Mortgage / FinTech',
    link: 'https://prypco.com/mortgage',
    summary:
      'Digital mortgage pre-approval platform designed to simplify the home financing process through an online application journey.',
    contribution:
      'Developed backend workflows for buyer mortgage applications from submission through approval, integrated external approval APIs, and connected the application workflows with Salesforce.',
    technologies: ['C#', '.NET Core', 'ASP.NET Core', 'Azure', 'Docker', 'Microservices', 'REST APIs', 'Salesforce'],
  },
  {
    name: 'Orca Insurance Platform',
    company: 'Imaginera',
    domain: 'Insurance',
    link: 'https://www.imaginera.co.uk/product',
    summary:
      'Enterprise insurance platform supporting financial transactions and business workflows for five international insurance companies.',
    contribution:
      'Built REST APIs, validation workflows, and asynchronous sanction-screening pipelines. Improved slow-request response times by 37%.',
    technologies: ['.NET', 'SQL Server', 'Azure Service Bus', 'Redis', 'EF Core', 'Dapper'],
  },
  {
    name: 'Konnect by HBL',
    company: 'HBL',
    domain: 'Banking',
    link: 'https://www.hbl.com/personal/konnect/agent',
    summary: 'Branchless banking platform supporting merchant services, bill payments, and money transfers.',
    contribution:
      'Developed C# and Node.js services, contributed to Kafka-based payment workflows, and optimized Oracle database performance.',
    technologies: ['C#', 'Node.js', 'Angular', 'Kafka', 'Oracle', 'Prometheus'],
  },
  {
    name: 'TimePay & Payroll',
    company: 'Starsys Solutions',
    domain: 'Industrial IT',
    link: 'https://starsyssolutions.com/',
    summary: 'Industrial software combining attendance, payroll, GPS tracking, device connectivity, and operational workflows.',
    contribution:
      'Built background services and APIs collecting live device data from 150+ devices across 12 sites, along with configuration and diagnostic interfaces.',
    technologies: ['C#', '.NET', 'Blazor', 'Angular', 'PostgreSQL'],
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
  highlights?: { value: string; label: string }[]
  bullets: string[]
  technologies?: string[]
  // Name of the matching entry in `projects`, used for the product link.
  project?: string
}

// Oldest first, so the route map reads from the first stop to the current one.
export const experience: Stop[] = [
  {
    company: 'Starsys Solutions',
    project: 'TimePay & Payroll',
    period: 'Jul 2020 – Feb 2022',
    stop: 'Jul 2020',
    type: 'Full-time · Karachi, Pakistan, on-site',
    domain: 'Industrial IoT',
    role: 'Full Stack Engineer',
    summary:
      'Developed industrial IoT applications connecting device-level data collection with business operations, monitoring, and reporting.',
    bullets: [
      'Built C# background services and REST APIs collecting live data from 150+ devices across 12 operational sites into PostgreSQL.',
      'Optimized PostgreSQL schemas and indexes for timestamp-based workloads, improving large-query and reporting performance by 25%.',
      'Developed Blazor and Angular applications for device configuration and diagnostics, replacing manual operator processes.',
      'Introduced the team’s first automated CI build pipeline and unit testing suite to improve release quality.',
    ],
    technologies: ['C#', '.NET', 'Blazor', 'Angular', 'PostgreSQL', 'REST APIs', 'Background Services', 'CI/CD'],
  },
  {
    company: 'HBL Konnect',
    project: 'Konnect by HBL',
    period: 'Mar 2022 – Aug 2023',
    stop: 'Mar 2022',
    type: 'Full-time · Karachi, Pakistan, on-site',
    domain: 'FinTech & Payments',
    role: 'Product Development Engineer',
    earlierRole: 'Joined as Software Engineer (Mar – Dec 2022), then Product Development Engineer (Jan – Aug 2023).',
    summary:
      'Developed backend services and payment workflows for a large-scale branchless banking platform serving millions of customers and 75,000+ agents.',
    bullets: [
      'Built and scaled C# and Node.js services and REST APIs supporting merchant onboarding, bill payments, and money-transfer routing.',
      'Contributed to Kafka-based payment and messaging workflows using CQRS, with Python scripts for pre-processing data validation.',
      'Improved Oracle database performance through schema redesign, indexing, and query-plan optimization, increasing transaction throughput by 25% and reducing average API response time by 37%.',
      'Standardized API contracts with web, mobile, and communications teams and implemented role-based access control to streamline cross-team integrations.',
      'Implemented centralized monitoring and automated health checks using Prometheus and Grafana, supporting 99.9% platform availability.',
    ],
    technologies: ['C#', '.NET', 'Node.js', 'Angular', 'TypeScript', 'REST APIs', 'Kafka', 'CQRS', 'Oracle', 'Python', 'Prometheus', 'Grafana'],
  },
  {
    company: 'Imaginera',
    project: 'Orca Insurance Platform',
    period: 'Sep 2023 – Jul 2025',
    stop: 'Sep 2023',
    type: 'Full-time · Oxford, UK, remote',
    domain: 'Insurance SaaS',
    role: 'Software Engineer',
    summary:
      'Built and optimized backend services for an international insurance platform supporting high-volume financial transactions and business workflows.',
    bullets: [
      'Developed REST APIs across a multi-team platform handling 430,000+ monthly requests and supporting an engine processing 50,000+ monthly bank transactions for five international insurance companies.',
      'Built an Azure Service Bus processing pipeline for 5,000+ monthly sanction-screening submissions, implementing status tracking, safe retries, and duplicate-processing protection.',
      'Developed a configurable validation framework for business workflows, reducing operator error-resolution time by 30%.',
      'Improved slow-request response times by 37% through SQL Server indexing, Redis caching, query batching, and optimized data-access patterns using EF Core and Dapper.',
      'Translated business requirements into scoped engineering tasks and communicated technical decisions across teams.',
    ],
    technologies: ['C#', '.NET', 'ASP.NET Core', 'REST APIs', 'SQL Server', 'Azure Service Bus', 'Redis', 'EF Core', 'Dapper'],
  },
  {
    company: 'PRYPCO',
    project: 'Instant Mortgage',
    period: 'Jul 2025 – Dec 2025',
    stop: 'Jul 2025',
    type: 'Contract · Remote',
    domain: 'PropTech & FinTech',
    role: 'Backend Engineer',
    summary:
      'Worked on backend engineering for PRYPCO’s PropTech and FinTech applications, contributing to an end-to-end buyer mortgage journey using C#, .NET, and microservices.',
    bullets: [
      'Developed backend workflows to capture buyer information and manage mortgage applications from submission through approval.',
      'Integrated external approval APIs to process applications and retrieve approval outcomes.',
      'Connected application workflows with Salesforce, progressing customer records from leads to opportunities.',
      'Supported Emirates ID verification as part of buyer identity validation.',
      'Implemented approval-based document workflows, making relevant documents accessible to buyers after approval.',
      'Contributed to testing, code reviews, debugging, and cloud deployment activities.',
    ],
    technologies: ['C#', '.NET Core', 'ASP.NET Core', 'Azure', 'Docker', 'Microservices', 'REST APIs', 'Salesforce'],
  },
  {
    company: 'Verbund Pflegehilfe',
    project: 'Entlass-Manager',
    period: 'Nov 2025 – Apr 2026',
    stop: 'Nov 2025',
    type: 'Contract · Berlin, Germany, on-site',
    domain: 'Healthcare SaaS',
    role: 'Software Engineer',
    summary:
      'Delivered end-to-end features for Entlassmanager, a multi-tenant SaaS platform supporting hospital discharge-management workflows in Germany.',
    highlights: [
      { value: '50%', label: 'Less release verification time' },
      { value: '500', label: 'Clinics supported' },
      { value: '49K+', label: 'Suppliers supported' },
    ],
    bullets: [
      'Delivered features end to end by translating requirements into technical concepts and implementing REST APIs, data-access solutions, and React interfaces using C#, ASP.NET Core, EF Core, and Azure SQL.',
      'Built a multi-tenant service using Domain-Driven Design and Docker to generate rehabilitation (AHB) documents for 500 clinics and 49,000+ suppliers, supporting regional and insurer-specific templates across GKV, PKV, and DRV.',
      'Automated C5 compliance evidence collection from Azure resources using Azure Functions, supporting GDPR processes, vulnerability remediation, internal security testing, and customer-specific data-residency requirements.',
      'Supported hospital and KIS integrations through Gateway development, hospital-specific configuration, and technical investigations for Product Managers.',
      'Improved release quality by introducing unit and integration tests into the CI/CD pipeline and participating in code reviews.',
    ],
    technologies: ['C#', '.NET', 'ASP.NET Core', 'EF Core', 'Azure SQL', 'Azure Functions', 'Docker', 'React', 'TypeScript', 'Python', 'REST APIs', 'CI/CD'],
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

// Most relevant first: the page shows the first six and keeps the rest behind a button.
// Skills are the ones LinkedIn lists. Entries without a completion date show a note
// instead. The Anthropic entry is an exam-prep course, as its title says.
export const certifications = [
  {
    title: 'Software Architecture: Patterns for Developers',
    issuer: 'LinkedIn',
    date: 'Nov 2026',
    note: '',
    skills: ['Software Design Patterns', 'Software Architectural Design'],
  },
  {
    title: 'Mastering Observability with OpenTelemetry',
    issuer: 'LinkedIn',
    date: 'Nov 2026',
    note: '',
    skills: ['Grafana', 'Jaeger'],
  },
  {
    title: 'Docker on Azure',
    issuer: 'LinkedIn',
    date: 'Mar 2025',
    note: '',
    skills: ['Microsoft Azure', 'Docker Products'],
  },
  {
    title: 'Building RESTful APIs with Node.js and Express',
    issuer: 'LinkedIn',
    date: 'Apr 2025',
    note: '',
    skills: ['Node.js', 'Express.js'],
  },
  {
    title: 'Anthropic Claude Certified Developer Foundations (CCDV-F) Cert Prep',
    issuer: 'Tutorials Dojo · LinkedIn',
    date: 'Nov 2026',
    note: '',
    skills: ['Agentic AI Development', 'Anthropic Claude'],
  },
  {
    title: 'Blazor Hybrid Development with .NET',
    issuer: 'LinkedIn',
    date: 'Nov 2026',
    note: '',
    skills: ['Blazor'],
  },
  {
    title: 'Career Essentials in Generative AI by Microsoft and LinkedIn',
    issuer: 'Microsoft · LinkedIn',
    date: '',
    note: 'Learning path',
    skills: [],
  },
  {
    title: '.NET UI Big Picture: Desktop, ASP.NET and Cross-Platform',
    issuer: 'LinkedIn',
    date: 'Nov 2026',
    note: '',
    skills: ['User Interface Design', '.NET Framework'],
  },
  {
    title: 'Build a Microservice with Go',
    issuer: 'LinkedIn',
    date: 'Jun 2026',
    note: '',
    skills: ['Microservices', 'Go'],
  },
  {
    title: 'Learning Go',
    issuer: 'LinkedIn',
    date: 'Jun 2026',
    note: '',
    skills: ['Go'],
  },
  {
    title: 'Learning RxJS',
    issuer: 'LinkedIn',
    date: 'Jan 2025',
    note: '',
    skills: ['RxJS'],
  },
  {
    title: 'Learn to build e-commerce app with .Net Core and Angular',
    issuer: 'Udemy',
    date: 'Jul 2023',
    note: '',
    skills: ['Reactive Forms', 'Angular'],
  },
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

// Sections switched off for now. Remove an id to bring that section back.
export const hiddenSections = ['about', 'projects', 'skills']

export const isShown = (id: string) => !hiddenSections.includes(id)

// Navigation links. Home, Experience and Recommendations are separate views.
// Contact details sit in the footer and have no link here.
export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'recommendations', label: 'Recommendations' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
].filter((section) => isShown(section.id))

export const contactItems = [
  {
    icon: 'email',
    label: 'Email',
    value: 'wajahat.career@gmail.com',
    href: 'mailto:wajahat.career@gmail.com',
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
    value: 'Berlin, Germany',
    href: 'https://www.google.com/maps/search/?api=1&query=Berlin%2C+Germany',
  },
]
