/** Overview, routine and page titles of the engineering courses. */
export const COURSES = {
  ai: {
    id: 'course-ai-engineering',
    eyebrow: 'Python · LLMs · RAG · Agents · Checked December 2026',
    headline: 'AI Engineering<br>from zero to production',
    lead: 'Learn to build apps that use AI models: from your first Python program to search over documents, agents, testing and running it all for real users.',
    start: 'No background needed. You need a laptop with internet. An AI model key helps from chapter 9, and chapter 20 shows free models that run on your own computer.',
    startTable: {
      head: ['If you are', 'Start here', 'Then'],
      rows: [
        ['New to programming', 'Chapter 1, in order', 'Type every example yourself'],
        ['Already writing Python', 'Chapters 1, 5 and 6', 'Chapters 8 to 12'],
        ['Already calling an AI model', 'Chapters 10 to 16', 'Agents and production, chapters 17 to 23'],
      ],
    },
    stack: {
      title: 'What you will use', head: ['Job', 'Tool', 'First used in'],
      rows: [
        ['Language and setup', 'Python and uv', 'Chapter 1'], ['Data', 'NumPy, pandas and SQL', 'Chapter 4'],
        ['Classic machine learning', 'scikit-learn', 'Chapter 6'], ['Neural networks', 'PyTorch', 'Chapter 7'],
        ['Language models', 'A provider SDK behind your own wrapper', 'Chapter 9'], ['Search by meaning', 'Embeddings and pgvector', 'Chapter 12'],
        ['Agents and tools', 'MCP and LangGraph', 'Chapter 18'], ['Serving', 'FastAPI and Docker', 'Chapter 21'],
      ],
    },
    routine: 'Read the lesson for 20 minutes, type the examples for 30 minutes without copying, then do one step of the lab. Before you stop, write two lines on what broke and how you fixed it.',
  },
  fullstack: {
    id: 'course-ai-full-stack',
    eyebrow: 'TypeScript · React · Next.js · PostgreSQL · AI · Checked December 2026',
    headline: 'AI Full Stack Developer<br>from first page to launch',
    lead: 'Learn to build complete web apps with AI inside: screens, server, database, login, streaming chat, search, agents, testing and deployment.',
    start: 'No background needed. You need a laptop with internet and a browser. Chapter 1 sets up the free tools.',
    startTable: {
      head: ['If you are', 'Start here', 'Then'],
      rows: [
        ['New to web development', 'Chapter 1, in order', 'Build each lab before moving on'],
        ['Comfortable with HTML, CSS and JavaScript', 'Chapter 6', 'React and Next.js, chapters 8 to 10'],
        ['Already building web apps', 'Chapters 15 to 18', 'Agents, evals and security, chapters 19 to 21'],
      ],
    },
    stack: {
      title: 'What you will use', head: ['Job', 'Tool', 'First used in'],
      rows: [
        ['Pages and style', 'HTML, CSS and Tailwind', 'Chapter 2'], ['Language', 'JavaScript, then TypeScript', 'Chapter 4'],
        ['Screens', 'React', 'Chapter 8'], ['Full app', 'Next.js', 'Chapter 10'], ['Database', 'PostgreSQL and Drizzle', 'Chapter 12'],
        ['Tests', 'Vitest and Playwright', 'Chapter 14'], ['AI features', 'AI SDK', 'Chapter 15'], ['Search by meaning', 'pgvector', 'Chapter 18'],
      ],
    },
    routine: 'Read the lesson for 20 minutes, build for 40 minutes, then change one thing in the example on purpose and predict what will happen. Commit your work before you stop.',
  },
  java: {
    id: 'course-java',
    eyebrow: 'Java 25 · Spring Boot 4 · SQL · Docker · Checked December 2026',
    headline: 'Java Software Engineering<br>from basics to backend',
    lead: 'Learn Java properly and use it to build real backend services: the language, collections, testing, databases, Spring Boot, security, messaging and deployment.',
    start: 'No background needed. You need a laptop with 8 GB of memory. Chapter 1 installs the free Java kit and an editor.',
    startTable: {
      head: ['If you are', 'Start here', 'Then'],
      rows: [
        ['New to programming', 'Chapter 1, in order', 'Type every example yourself'],
        ['Know older Java', 'Chapters 9 and 10', 'Threads and memory, chapters 13 and 14'],
        ['Comfortable with Java', 'Chapters 15 to 18', 'Security, testing and deployment, chapters 19 to 23'],
      ],
    },
    stack: {
      title: 'What you will use', head: ['Job', 'Tool', 'First used in'],
      rows: [
        ['Language', 'Java 25 LTS', 'Chapter 1'], ['Build and tests', 'Maven, JUnit and Mockito', 'Chapter 12'],
        ['Database', 'SQL and JDBC', 'Chapter 15'], ['Web services', 'Spring Boot 4', 'Chapter 16'], ['Data access', 'Spring Data JPA and Flyway', 'Chapter 18'],
        ['Real database in tests', 'Testcontainers', 'Chapter 20'], ['Cache and events', 'Redis and Kafka', 'Chapter 21'], ['AI features', 'Spring AI', 'Chapter 24'],
      ],
    },
    routine: 'Read the lesson for 20 minutes, type and run the examples for 30 minutes, then solve one small problem without looking. Read every error message fully before you change the code.',
  },
}

export const HOW = 'Every chapter follows the same path: a short lesson, each topic explained in simple words, working code, a lab you do step by step, a small assignment, then five questions to check yourself. After every six chapters you build a project.'

const steps = (level) => ['Projects section: read the ' + level + ' project and finish its first two steps.', 'Continue the ' + level + ' project and finish the main steps.', 'Finish the ' + level + ' project and tick every check under "It is done when".']

/** Two days a chapter and three days for the project of each level: 60 days. */
export const fullPlan = (chapters, levels) => levels.flatMap((level) => [
  ...chapters.filter((chapter) => chapter.level === level).flatMap(({ n, title }) => [
    'Chapter ' + n + ': study ' + title + ' and type the examples.', 'Chapter ' + n + ' practice: do the lab, the assignment and the five questions.',
  ]),
  ...steps(level),
])

/** Two chapters a day, then two days on one project. */
export const shortPlan = (chapters) => [
  ...Array.from({ length: chapters.length / 2 }, (_, index) => chapters.slice(index * 2, index * 2 + 2))
    .map(([first, second]) => 'Chapters ' + first.n + ' and ' + second.n + ': read the lessons, run the first example of each and answer the questions.'),
  'Projects section: choose the project that fits your level and finish its first four steps.',
  'Finish the project and list the three chapters you must study again.',
]
