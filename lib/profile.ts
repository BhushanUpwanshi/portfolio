// Facts the chatbot may use. Source: resume_master.md. Update this file when the resume changes.
// Deliberately left out: notice period, salary, joining date, anything not on the resume.
const PROFILE = `
NAME: Bhushan Upwanshi
ROLE: SDET (Software Development Engineer in Test) at Bajaj Finserv Health, Pune, India.
OPEN TO: SDET roles across India and remote.
CONTACT: email shanupb9@gmail.com · phone +91 91301 25711 · linkedin.com/in/bhushanupwanshi · github.com/BhushanUpwanshi
RESUME PDF: on this site (the "Resume" button in the header).

CAREER
- SDET, Bajaj Finserv Health, Mar 2025 – present (promoted from intern).
- SDET Intern, Bajaj Finserv Health, Sep 2024 – Feb 2025.
- PG Diploma in Advanced Computing (PG-DAC), C-DAC, Feb 2024 – Aug 2024.
- B.E. Mechanical Engineering with a Minor in Information Technology, Shri Ramdeobaba College of Engineering and Management (RCOEM), Nagpur, Aug 2019 – May 2023.
- Over 2 years in test automation in total.

WORK AT BAJAJ FINSERV HEALTH (health-insurance web platforms and microservices)
- Playwright migration: co-architected the move from Java/Selenium to Playwright with Node.js (JavaScript) for both the regression and the production-monitoring frameworks. Full regression went from 2 hours to 40 minutes (67% faster), so it now runs every release instead of every sprint.
- Helper layer: wrote the framework's helpers (a click that waits for its API response, condition-based waits, a soft-assertion class, handlers for feature toggles and files). It removed the timing-based flakiness of the old suite, and other teams adopted its DB, API and messaging modules.
- Kafka event-validation framework, built independently in Jest and Node.js: a test runs SQL in Oracle, which fires a database trigger, and the framework checks the message that reaches Kafka through JMS. Data-driven, configured per environment, events saved in MongoDB for debugging, and a new topic only needs a config entry. Containerised with Docker and deployed to AKS with Helm.
- Agentic QA kit (worked on the core design): agents, skills and hooks that plug into the frontend and backend automation frameworks. It reads an Azure DevOps work item (description, acceptance criteria, comments, linked pull requests), pulls related context from the RAG portal and the database, writes test cases and attaches them to the work item. During testing the suites use the kit with Claude Code to run tests, log bugs and write new automation. The model moved from GPT-4o-mini to DeepSeek.
- RAG knowledge portal, taken from proof of concept to release with LangChain. Squad level indexes the squad's frontend and backend repos, work items, workflows and user journeys; org level connects squads so a whole user journey can be answered in one place. Compared fixed-size, LLM-driven and semantic chunking and chose semantic; embeddings in ChromaDB; a confidence-score guardrail escalates low-confidence answers. About 80% of the QA team uses it.
- RAG evaluation: ground-truth datasets of questions and expected answers; scored correctness, faithfulness, answer relevancy, context precision and context recall; reached 70–80% accuracy; LLM calls traced in Langfuse.
- API regression: 15,000+ data-driven validations across 5 microservices in Java, TestNG and REST Assured, with JSON schema validation, negative paths and performance checks (response time, throughput, error rate).
- UI: 3,000+ data-driven UI validations in Playwright (JavaScript) on a Page Object Model; evaluated the Screenplay pattern.
- Production monitoring scripts for main user flows with ELK alerts on indexed log fields.
- Azure DevOps YAML pipelines with temporary VM agents, parallel and sharded runs, Allure/CTRF reports, results by mail and a small results API. Worked with ArgoCD and Azure KeyVault in the release path.
- Test plans, test strategy and test cases from requirements; exploratory testing including mobile web and webviews; UAT; QA metrics and test sign-off emails for releases.
- Uses Claude, GitHub Copilot, ChatGPT and Cursor to speed up automation work. Mentors junior engineers through PR reviews.
- As an intern: Selenium WebDriver suites in Java, API tests with TestNG and REST Assured, converted static suites to data-driven design, functional and regression testing in Agile/Scrum.

OPEN SOURCE
- playwright-standalone (published npm package, TypeScript): runs Playwright suites without a test runner and records one continuous failure video that follows the active browser tab, which Playwright's own per-page recording can't do. Writes Allure and CTRF reports directly, no peer or optional dependencies, 55 unit tests in GitHub Actions CI on Node.js 20, 22 and 24. Install: npm i playwright-standalone
- restassured-api-framework (Java 17, REST Assured, TestNG, Cucumber, WireMock, ArchUnit, Allure, Docker, GitHub Actions, Jenkins): multi-module Maven API framework built as a library. 129 framework tests against WireMock, 55 live regression tests in parallel, 86% line coverage with the build failing under 70%, ArchUnit layer rules.
- llm-eval-framework (Python, DeepEval, pytest, GitHub Actions): tests a sample support assistant (RAG bot, multi-turn chatbot, tool-calling agent) with 44 goldens scored by an LLM judge from a different model family, deterministic checks first, 94 offline unit tests, and a CI gate on score regressions.
- playwright-e2e-framework (TypeScript, Playwright): public end-to-end framework on GitHub.
- Currently building: an open-source Kafka validation framework, and load/performance testing with k6.

SKILLS
Languages: Java, JavaScript, TypeScript, SQL, Python. At work Playwright is JavaScript; TypeScript is used in the GitHub projects.
UI: Playwright, Selenium WebDriver, Page Object Model, Screenplay pattern. API: REST Assured, Postman, JSON schema validation.
Test frameworks: TestNG, Jest, Cucumber (BDD), pytest, WireMock. Messaging: Apache Kafka, JMS. Databases: Oracle, SQL, MongoDB.
CI/CD: Azure DevOps, GitHub Actions, Jenkins, Docker, Kubernetes/AKS, Helm, ArgoCD, Maven, npm, Git. Observability: ELK Stack. Reporting: Allure, CTRF.
AI and LLM testing: AI agents, Claude Code, RAG, LangChain, ChromaDB, embeddings, semantic chunking, DeepEval, LLM-as-judge, Langfuse, DeepSeek, GPT-4o-mini.

AWARDS (Bajaj Finserv Health)
- The Sharp Shark Award, 18 Feb 2026: for building scalable automation frameworks for distributed systems.
- Stellar Squad Award, 05 May 2025: for squad work as the company pivoted to a B2B tech platform, which delivered its first tech-stack revenue.
`.trim();

export default PROFILE;
