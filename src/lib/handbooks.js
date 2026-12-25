import {
  AI_TRACK, BACKEND_TRACK, BANKING_TRACK, BUSINESS_ANALYSIS_TRACK, DATA_ANALYSIS_TRACK,
  DATA_ENGINEERING_TRACK, DEVOPS_TRACK, DIGITAL_MARKETING_TRACK, FRONTEND_TRACK, QA_TRACK, SOFTWARE_TRACK,
} from './tracks.js'

export const HANDBOOKS = [
  {
    id: 'ai-engineer',
    title: 'AI Engineer',
    track: AI_TRACK,
    description: 'Python, machine learning, LLMs, RAG and evaluation.',
    practice: '50 coding exercises · 25 AI build tasks',
    storageKey: 'ai-engineer-handbook-v1',
    checks: 243,
  },
  {
    id: 'ai-full-stack-engineer',
    title: 'AI Full Stack Engineer',
    track: AI_TRACK,
    description: 'TypeScript, React, backend APIs and streaming AI interfaces.',
    practice: '50 coding exercises · 25 build and SQL tasks',
    storageKey: 'ai-fullstack-handbook-v1',
    checks: 238,
  },
  {
    id: 'java-software-engineer',
    title: 'Java Software Engineer',
    track: SOFTWARE_TRACK,
    description: 'Core Java, Spring Boot, DSA, SQL and backend design.',
    practice: '50 coding exercises · 20 SQL exercises',
    storageKey: 'java-software-engineer-handbook-v1',
    checks: 210,
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    track: DATA_ANALYSIS_TRACK,
    description: 'Excel, SQL, pandas, statistics, experimentation and BI dashboards.',
    practice: '50 analytics exercises · 25 SQL exercises',
    storageKey: 'data-analyst-handbook-v1',
    checks: 217,
  },
  {
    id: 'data-engineer',
    title: 'Data Engineer',
    track: DATA_ENGINEERING_TRACK,
    description: 'SQL, Python, warehouse modeling, Airflow, Spark, Kafka and reliable data pipelines.',
    practice: '50 data engineering exercises · 25 SQL exercises',
    storageKey: 'data-engineer-handbook-v1',
    checks: 217,
  },
  {
    id: 'qa-engineer',
    title: 'QA Engineer',
    track: QA_TRACK,
    description: 'Manual testing, API and SQL validation, Playwright, Selenium and release quality.',
    practice: '50 QA exercises · 25 SQL exercises',
    storageKey: 'qa-engineer-handbook-v1',
    checks: 217,
  },
  {
    id: 'devops-cloud-engineer',
    title: 'DevOps / Cloud Engineer',
    track: DEVOPS_TRACK,
    description: 'Linux, cloud infrastructure, CI/CD, Docker, Kubernetes, Terraform and site reliability.',
    practice: '50 hands-on exercises · 25 troubleshooting drills',
    storageKey: 'devops-cloud-engineer-handbook-v1',
    checks: 217,
  },
  {
    id: 'frontend-engineer',
    title: 'Frontend Engineer',
    track: FRONTEND_TRACK,
    description: 'Browser fundamentals, responsive CSS, TypeScript, React, accessibility and web performance.',
    practice: '50 hands-on exercises · 25 UI interview drills',
    storageKey: 'frontend-engineer-handbook-v1',
    checks: 217,
  },
  {
    id: 'backend-engineer',
    title: 'Backend Engineer',
    track: BACKEND_TRACK,
    description: 'Node.js, TypeScript, API contracts, SQL, transactions, caching and backend system design.',
    practice: '50 hands-on exercises · 25 service design drills',
    storageKey: 'backend-engineer-handbook-v1',
    checks: 217,
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    track: BUSINESS_ANALYSIS_TRACK,
    description: 'Stakeholder discovery, process mapping, requirements, traceability and UAT.',
    practice: '50 hands-on exercises · 25 business case drills',
    storageKey: 'business-analyst-handbook-v1',
    checks: 217,
  },
  {
    id: 'course-ai-engineering',
    kind: 'course',
    title: 'AI Engineering',
    track: AI_TRACK,
    description: 'Python, machine learning, LLMs, RAG, agents and evals, from zero to a live AI product.',
    practice: '24 chapters · 24 labs · 4 projects · 120 questions',
    levels: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
    chapters: 24,
    plans: {
      full: { title: '60-day course plan', length: 60, label: '60-day plan' },
      short: { title: '14-day fast track', length: 14, label: '14-day fast track' },
    },
    storageKey: 'course-ai-engineering-v1',
    checks: 223,
  },
  {
    id: 'course-ai-full-stack',
    kind: 'course',
    title: 'AI Full Stack Developer',
    track: AI_TRACK,
    description: 'TypeScript, React, Next.js, databases and AI features, from your first web page to launch.',
    practice: '24 chapters · 24 labs · 4 projects · 120 questions',
    levels: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
    chapters: 24,
    plans: {
      full: { title: '60-day course plan', length: 60, label: '60-day plan' },
      short: { title: '14-day fast track', length: 14, label: '14-day fast track' },
    },
    storageKey: 'course-ai-full-stack-v1',
    checks: 224,
  },
  {
    id: 'course-java',
    kind: 'course',
    title: 'Java Software Engineering',
    track: SOFTWARE_TRACK,
    description: 'Java 25, SQL, Spring Boot, testing, Docker and Spring AI, from basics to a real backend.',
    practice: '24 chapters · 24 labs · 4 projects · 120 questions',
    levels: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
    chapters: 24,
    plans: {
      full: { title: '60-day course plan', length: 60, label: '60-day plan' },
      short: { title: '14-day fast track', length: 14, label: '14-day fast track' },
    },
    storageKey: 'course-java-v1',
    checks: 223,
  },
  {
    id: 'digital-marketing',
    kind: 'course',
    title: 'Digital Marketing',
    track: DIGITAL_MARKETING_TRACK,
    description: 'SEO, AI search, content, ads, analytics and growth strategy, from first lesson to expert level.',
    practice: '20 assignments · 40 labs · 20 decision cases · capstone',
    levels: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
    plans: {
      full: { title: '60-day course plan', length: 60, label: '60-day plan' },
      short: { title: '14-day quick start', length: 14, label: '14-day quick start' },
    },
    storageKey: 'digital-marketing-course-v1',
    checks: 222,
  },
  {
    id: 'bank-reasoning',
    kind: 'course',
    area: 'banking',
    title: 'Reasoning Ability',
    track: BANKING_TRACK,
    description: 'Puzzles, seating, syllogism, coding and critical reasoning for IBPS and SBI exams.',
    practice: '20 chapters · 100 questions · 13 timed mocks',
    levels: ['Prelims', 'Mains'],
    chapters: 20,
    plans: {
      full: { title: '60-day course plan', length: 60, label: '60-day plan' },
      short: { title: '14-day revision plan', length: 14, label: '14-day revision' },
    },
    storageKey: 'bank-reasoning-course-v1',
    checks: 195,
  },
  {
    id: 'bank-awareness',
    kind: 'course',
    area: 'banking',
    title: 'Banking Awareness',
    track: BANKING_TRACK,
    description: 'Banking, RBI, monetary policy, markets, laws, payments and government schemes.',
    practice: '30 chapters · 150 questions · 7 timed mocks',
    levels: ['Mains', 'Interview'],
    chapters: 30,
    plans: {
      full: { title: '45-day course plan', length: 45, label: '45-day plan' },
      short: { title: '14-day revision plan', length: 14, label: '14-day revision' },
    },
    storageKey: 'bank-awareness-course-v1',
    checks: 380,
  },
  {
    id: 'bank-static-gk',
    kind: 'course',
    area: 'banking',
    title: 'Static GK and Current Affairs',
    track: BANKING_TRACK,
    description: 'Geography, culture, sports, defence and organisations, with a daily method for the news.',
    practice: '48 chapters · 240 questions · 5 timed mocks',
    levels: ['Mains'],
    chapters: 48,
    plans: {
      full: { title: '40-day course plan', length: 40, label: '40-day plan' },
      short: { title: '14-day revision plan', length: 14, label: '14-day revision' },
    },
    storageKey: 'bank-static-gk-course-v1',
    checks: 286,
  },
]

export function isBanking(book) {
  return book?.area === 'banking'
}

export function isCourse(book) {
  return book?.kind === 'course'
}

export function isCourseTitle(title) {
  return isCourse(HANDBOOKS.find((book) => book.title === title))
}

export function handbookAssetPath(filename) {
  return import.meta.env.BASE_URL + 'handbooks/' + filename
}

export async function fetchHandbook(id, signal) {
  const response = await fetch(handbookAssetPath(id + '.html'), { signal })
  if (!response.ok) throw new Error('Handbook unavailable')
  return response.text()
}
