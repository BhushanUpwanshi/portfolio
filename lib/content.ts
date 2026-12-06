// All page copy that repeats in a pattern lives here, so sections stay small and edits happen in one place.

export const SITE = {
  url: 'https://bhushanupwanshi.vercel.app',
  name: 'Bhushan Upwanshi',
  email: 'shanupb9@gmail.com',
  phone: '+919130125711',
  phoneLabel: '+91 91301 25711',
  github: 'https://github.com/BhushanUpwanshi',
  linkedin: 'https://linkedin.com/in/bhushanupwanshi',
  npm: 'https://www.npmjs.com/package/playwright-standalone',
  resume: '/Bhushan_Upwanshi_SDET.pdf',
};

export const NAV = [
  { href: '#work', label: 'Work' },
  { href: '#awards', label: 'Awards' },
  { href: '#oss', label: 'Open source' },
  { href: '#skills', label: 'Skills' },
  { href: '#journey', label: 'Career' },
];

export type Accent = 'c-terra' | 'c-teal' | 'c-plum' | 'c-mustard';

export const STATS: { to: number; sep?: boolean; prefix?: string; suffix: string; label: string; note: string; accent: Accent }[] = [
  { to: 67, suffix: '%', label: 'faster full regression', note: '2 hours to 40 minutes', accent: 'c-terra' },
  { to: 15000, sep: true, suffix: '+', label: 'data-driven API validations', note: 'across 5 microservices', accent: 'c-teal' },
  { to: 3000, sep: true, suffix: '+', label: 'data-driven UI validations', note: 'Playwright, Page Object Model', accent: 'c-mustard' },
  { to: 80, prefix: '~', suffix: '%', label: 'of the QA team uses', note: 'the RAG portal I took to release', accent: 'c-plum' },
];

export const WORK_TABS: { id: string; n: string; title: string; sub: string; accent: Accent }[] = [
  { id: 'case-1', n: '01', title: 'Selenium to Playwright', sub: 'Framework architecture', accent: 'c-terra' },
  { id: 'case-2', n: '02', title: 'Kafka event validation', sub: 'Built solo', accent: 'c-teal' },
  { id: 'case-3', n: '03', title: 'RAG knowledge portal', sub: 'AI · LLM evaluation', accent: 'c-plum' },
  { id: 'case-4', n: '04', title: 'Agentic QA kit', sub: 'AI agents · Claude Code', accent: 'c-mustard' },
];

export const ALSO: { title: string; text: string; accent: Accent }[] = [
  { title: 'API regression', text: 'Java, TestNG and REST Assured with JSON schema checks, negative paths, and response time, throughput and error rate checks.', accent: 'c-teal' },
  { title: 'CI pipelines', text: 'Azure DevOps YAML pipelines that start temporary VM agents, run suites in parallel shards, and publish Allure and CTRF reports.', accent: 'c-terra' },
  { title: 'Production monitoring', text: 'Scripts for the main user flows in live environments, with ELK alerts on indexed log fields.', accent: 'c-mustard' },
  { title: 'Cloud deploys', text: 'Docker images deployed to AKS with Helm, with ArgoCD and Azure KeyVault in the release path.', accent: 'c-plum' },
  { title: 'Test strategy', text: 'Test plans and cases from requirements, exploratory testing on mobile web and webviews, QA metrics and sign-off emails for releases.', accent: 'c-teal' },
  { title: 'Mentoring', text: 'PR reviews for junior engineers on code quality and framework patterns.', accent: 'c-terra' },
];

export const AWARDS = [
  {
    title: 'The Sharp Shark Award',
    date: '18 Feb 2026',
    img: '/assets/sharp-shark-award.webp',
    alt: 'The Sharp Shark Award certificate, Bhushan Upwanshi, 18 Feb 2026',
    reason: 'For building scalable automation frameworks for distributed systems.',
  },
  {
    title: 'Stellar Squad Award',
    date: '05 May 2025',
    img: '/assets/stellar-squad-award.webp',
    alt: 'Stellar Squad Award certificate, Bhushan Upwanshi, 05 May 2025',
    quote: '"As BFHL pivots to a B2B tech platform, mini squads have delivered a technical solution to group companies marking our first tech-stack revenue and paving the way to serve other insurance firms in India and abroad."',
  },
];

export const PROJECTS: { href: string; tag: string; name: string; text: string; facts: [string, string][]; stack: string; accent: Accent }[] = [
  {
    href: 'https://github.com/BhushanUpwanshi/restassured-api-framework', tag: 'API framework · Java', name: 'restassured-api-framework', accent: 'c-terra',
    text: 'A multi-module Maven framework built as a library, the way a team pulls one from Nexus. One service layer drives both TestNG suites and Cucumber scenarios. WireMock covers 503-then-200 retries, timeouts and malformed bodies, and ArchUnit fails the build on any layer violation.',
    facts: [['129', 'framework tests'], ['55', 'live tests'], ['86%', 'coverage']],
    stack: 'Java 17 · REST Assured · TestNG · Cucumber · WireMock · Docker',
  },
  {
    href: 'https://github.com/BhushanUpwanshi/llm-eval-framework', tag: 'LLM testing · Python', name: 'llm-eval-framework', accent: 'c-plum',
    text: 'Tests a sample support assistant with a RAG bot, a multi-turn chatbot and a tool-calling agent. Cheap deterministic checks run first, then a judge from a different model family scores the rest. CI fails any run whose scores drop below baseline.',
    facts: [['44', 'goldens'], ['94', 'offline tests'], ['CI', 'score gate']],
    stack: 'Python · DeepEval · pytest · GitHub Actions',
  },
  {
    href: 'https://github.com/BhushanUpwanshi/playwright-e2e-framework', tag: 'UI framework · TypeScript', name: 'playwright-e2e-framework', accent: 'c-teal',
    text: "Page objects that don't depend on any test runner. The same screens, locators and test data drive both @playwright/test specs and runner-less journeys through playwright-standalone, and the framework's own core has its own tests.",
    facts: [['2', 'engines'], ['1', 'domain layer'], ['CI', 'green']],
    stack: 'TypeScript · Playwright · Allure · CTRF',
  },
];

export const SKILLS: { group: string; items: string[]; accent: Accent }[] = [
  { group: 'Languages', items: ['Java', 'JavaScript', 'TypeScript', 'SQL', 'Python'], accent: 'c-terra' },
  { group: 'UI automation', items: ['Playwright', 'Selenium WebDriver', 'Page Object Model', 'Screenplay'], accent: 'c-teal' },
  { group: 'API automation', items: ['REST Assured', 'Postman', 'JSON schema', 'WireMock'], accent: 'c-mustard' },
  { group: 'Test frameworks', items: ['TestNG', 'Jest', 'Cucumber', 'pytest'], accent: 'c-plum' },
  { group: 'Messaging and data', items: ['Apache Kafka', 'JMS', 'Oracle', 'MongoDB'], accent: 'c-teal' },
  { group: 'CI/CD and cloud', items: ['Azure DevOps', 'GitHub Actions', 'Jenkins', 'Docker', 'AKS', 'Helm', 'ArgoCD', 'Maven'], accent: 'c-terra' },
  { group: 'AI and LLM testing', items: ['RAG', 'LangChain', 'ChromaDB', 'DeepEval', 'LLM-as-judge', 'Langfuse', 'Claude Code'], accent: 'c-plum' },
  { group: 'Reporting and monitoring', items: ['Allure', 'CTRF', 'ELK Stack'], accent: 'c-mustard' },
];

export const TIMELINE = [
  { when: '2019 – 2023', title: 'B.E. Mechanical Engineering, Minor in Information Technology', text: 'Shri Ramdeobaba College of Engineering and Management, Nagpur.' },
  { when: 'Feb – Aug 2024', title: 'PG Diploma in Advanced Computing', text: 'C-DAC.' },
  { when: 'Sep 2024', title: 'SDET Intern, Bajaj Finserv Health', text: 'Selenium WebDriver suites in Java and API tests in TestNG and REST Assured. Moved static suites to data-driven design. That legacy work made the case for the Playwright rewrite.' },
  { when: 'Mar 2025', title: 'Promoted to SDET', text: 'Playwright migration, the Kafka framework, the RAG portal and the agentic QA kit.' },
  { when: 'May 2025', title: 'Stellar Squad Award', text: "Our squad delivered a technical solution to group companies, the company's first tech-stack revenue." },
  { when: 'Feb 2026', title: 'The Sharp Shark Award', text: 'For building scalable automation frameworks for distributed systems.' },
  { when: '2026', title: 'Shipped playwright-standalone to npm', text: 'My first published package, plus three public framework repos with green CI.' },
];

export const NEXT_UP = [
  'An open-source version of my Kafka event-validation framework',
  'Load and performance testing with k6',
];
