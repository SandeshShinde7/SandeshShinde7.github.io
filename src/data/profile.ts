// ─────────────────────────────────────────────────────────────────────────────
// All personal content lives here. Edit, commit, push — CI rebuilds and
// redeploys the site automatically. Empty arrays / strings hide their section.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: 'Sandesh Shinde',
  initials: 'SS',
  role: 'Full-Stack & AI Engineer',
  tagline:
    'I build AI-powered products end to end — LLM agents and RAG pipelines, typed React frontends, Node and Python services, and the cloud they run on.',
  location: '', // e.g. 'Pune, India'
  availability: 'Open to interesting problems',

  links: {
    github: 'https://github.com/SandeshShinde7',
    githubWork: 'https://github.com/Sandeshshinde77',
    linkedin: 'https://www.linkedin.com/in/sandesh-shinde-ba180b330',
    email: '', // e.g. 'you@example.com'
    resume: '', // e.g. '/resume.pdf' (put the file in /public)
  },

  about: [
    'I like the part of engineering where an idea becomes something people can actually use. Most of my recent work sits where AI meets product: agents that call real tools, retrieval pipelines grounded in documents, and the full-stack plumbing that makes them reliable.',
    'Day to day I ship across the stack — React and TypeScript on the front, NestJS / FastAPI services behind it, MongoDB, PostgreSQL and Redis for data, and Azure + Kubernetes in production — with Playwright and Vitest keeping it honest.',
  ],
}

export const focusAreas = [
  {
    title: 'AI agents & LLM apps',
    body: 'Tool-calling agents, Model Context Protocol servers, RAG over PDFs and knowledge bases, structured outputs with Azure OpenAI and Claude.',
    icon: 'spark',
  },
  {
    title: 'Full-stack product',
    body: 'React + TypeScript interfaces, NestJS / Fastify and FastAPI services, queues and workers, clean data models.',
    icon: 'layers',
  },
  {
    title: 'Quality & automation',
    body: 'Playwright crawling and E2E, Vitest, accessibility and UI-compliance checks that run on every change.',
    icon: 'check',
  },
  {
    title: 'Cloud & delivery',
    body: 'Azure, Kubernetes (AKS), OpenTelemetry tracing and CI/CD pipelines — this site deploys itself on every commit.',
    icon: 'cloud',
  },
] as const

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'PHP'] },
  { group: 'Frontend', items: ['React', 'Vite', 'TanStack Router & Query', 'Tailwind CSS', 'Zustand', 'React Hook Form'] },
  { group: 'Backend', items: ['Node.js', 'NestJS', 'Fastify', 'FastAPI', 'Flask', 'BullMQ'] },
  { group: 'AI / LLM', items: ['Azure OpenAI', 'Claude API', 'MCP', 'RAG & embeddings', 'Qdrant', 'CopilotKit'] },
  { group: 'Data', items: ['MongoDB', 'PostgreSQL', 'Redis', 'Pandas', 'Matplotlib'] },
  { group: 'Cloud & DevOps', items: ['Azure', 'Kubernetes / AKS', 'Docker', 'GitHub Actions', 'OpenTelemetry', 'App Insights'] },
  { group: 'Testing', items: ['Playwright', 'Vitest', 'Testing Library', 'axe-core'] },
]

export const experience: {
  role: string
  org: string
  period: string
  points: string[]
  stack: string[]
}[] = [
  {
    role: 'Full-Stack & AI Engineer',
    org: '', // add your company name here if you want it public
    period: 'Current',
    points: [
      'Build full-stack product features with React, TypeScript and Node.js.',
      'Develop LLM-powered features and agent tooling on top of modern AI APIs.',
      'Deploy and run services on Azure and Kubernetes, with tracing and monitoring.',
      'Keep changes safe with unit and end-to-end test suites.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Azure', 'Kubernetes', 'LLMs'],
  },
]

export type Project = {
  name: string
  summary: string
  highlights: string[]
  stack: string[]
  repo: string
  demo?: string
  accent: 'violet' | 'cyan' | 'emerald' | 'amber'
}

export const featuredProjects: Project[] = [
  {
    name: 'UI Compliance Verification',
    summary:
      'An end-to-end pipeline that checks whether a live web app conforms to its design and functional guidelines — fully configurable, not tied to one site.',
    highlights: [
      'Parses guideline PDFs into a vector store with Azure OpenAI embeddings (TF-IDF fallback)',
      'Playwright crawler: login, BFS route discovery, screenshots, structured UI extraction',
      'RAG-grounded GPT comparison returns cited discrepancies as JSON + Markdown report',
    ],
    stack: ['Python', 'Playwright', 'Azure OpenAI', 'RAG'],
    repo: 'https://github.com/SandeshShinde7/AI_Document_Compliance',
    accent: 'violet',
  },
  {
    name: 'Agentic PostgreSQL MCP Chatbot',
    summary:
      'Talk to a PostgreSQL database in plain English. An agent uses the Model Context Protocol to inspect schemas and run queries for you.',
    highlights: [
      'MCP tool server exposing database operations to the model',
      'Azure OpenAI GPT-4o-mini agent loop with natural-language answers',
      'React chat UI + Node backend, in-memory demo DB or a real connection string',
    ],
    stack: ['Node.js', 'React', 'MCP', 'PostgreSQL', 'Azure OpenAI'],
    repo: 'https://github.com/SandeshShinde7/postgres-agent',
    accent: 'cyan',
  },
  {
    name: 'Recall — AI Flashcards',
    summary:
      'Upload any study PDF and get an active-recall flashcard deck. Cards you miss come back until you hit 100% session accuracy.',
    highlights: [
      'AI-generated Q&A cards with difficulty and chapter context',
      '3D card flips, keyboard controls and a session mastery loop',
      'Tracks miss frequency to resurface hard cards across sessions',
    ],
    stack: ['FastAPI', 'React', 'TypeScript', 'OpenAI'],
    repo: 'https://github.com/SandeshShinde7/Flashcard',
    accent: 'emerald',
  },
  {
    name: 'Google Drive Access Portal',
    summary:
      'A web portal for managing Google Drive permissions and auditing who can see what — across files, folders, users and domains.',
    highlights: [
      'OAuth 2.0 + service-account auth with token refresh',
      'Grant, revoke and update roles with audit logging',
      'Recursive folder analysis and per-user access mapping',
    ],
    stack: ['Python', 'Flask', 'Google Drive API', 'Bootstrap'],
    repo: 'https://github.com/SandeshShinde7/Google-drive-access-management',
    accent: 'amber',
  },
]

export const moreProjects: { name: string; summary: string; stack: string[]; repo: string }[] = [
  { name: 'Speech Recognition', summary: 'Speech-to-text experiments in Python.', stack: ['Python'], repo: 'https://github.com/SandeshShinde7/Speech-Recognition' },
  { name: 'Language Translation', summary: 'Python translation models with a small web front end.', stack: ['Python'], repo: 'https://github.com/SandeshShinde7/Lang_Translation' },
  { name: 'News Scraper', summary: 'Collects top BBC News headlines with requests + BeautifulSoup.', stack: ['Python'], repo: 'https://github.com/SandeshShinde7/news_scraper' },
  { name: 'Sales Data Analysis', summary: 'Sales analysis and charts with Pandas and Matplotlib.', stack: ['Pandas', 'Matplotlib'], repo: 'https://github.com/SandeshShinde7/data-analysis' },
  { name: 'Social Media App', summary: 'React + Vite social feed UI.', stack: ['React', 'JavaScript'], repo: 'https://github.com/SandeshShinde7/social_media' },
  { name: 'E-Waste Management', summary: 'Web app for organising e-waste collection.', stack: ['PHP', 'JavaScript'], repo: 'https://github.com/SandeshShinde7/e-waste_management' },
  { name: 'To-Do CLI', summary: 'Console task manager with persistent storage.', stack: ['Python'], repo: 'https://github.com/SandeshShinde7/Todo-app' },
  { name: 'CLI Calculator', summary: 'Looping command-line calculator.', stack: ['Python'], repo: 'https://github.com/SandeshShinde7/cli-calculator' },
]

export const education: { degree: string; school: string; period: string }[] = [
  // { degree: 'B.E. Computer Engineering', school: 'Your University', period: '2020 — 2024' },
]
