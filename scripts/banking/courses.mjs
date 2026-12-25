// The parts of each banking course that sit around its chapters: introduction, exam pattern, plans and extra sections.

const PATTERN = {
  title: 'Exam pattern to prepare for',
  note: 'This is the 2026 pattern, taken from coaching portals in December 2026. The 2027 notifications decide the final pattern, so compare this table with the official PDF on ibps.in or sbi.bank.in as soon as it is published.',
  head: ['Exam', 'Prelims', 'Mains', 'After Mains'],
  rows: [
    ['IBPS PO', '100 questions, 60 minutes: English 30, Quant 35, Reasoning 35', '170 questions, 200 marks, 160 minutes, plus a descriptive paper of 25 marks', 'Personality test and interview. Merit is 80% Mains and 20% interview'],
    ['IBPS Clerk (CSA)', '100 questions, 60 minutes: English 30, Numerical 35, Reasoning 35', '160 questions, 200 marks, 125 minutes', 'No interview. Local language test where it applies'],
    ['SBI PO', '100 questions, 60 minutes: English 40, Quant 30, Reasoning 30', 'Objective paper of 200 marks, plus a descriptive paper of 30 marks', 'Psychometric test, group exercise and interview'],
    ['SBI Clerk (JA)', '100 questions, 60 minutes: English 30, Numerical 35, Reasoning 35', '190 questions, 200 marks, 160 minutes', 'No interview. Local language test where it applies'],
  ],
}

const SHARE = {
  reasoning: {
    title: 'What this subject is worth',
    head: ['Exam', 'Prelims', 'Mains'],
    rows: [
      ['IBPS PO', '35 questions, 20 minutes', '40 questions, 60 marks'],
      ['IBPS Clerk', '35 questions, 20 minutes', '40 questions, 60 marks, 35 minutes'],
      ['SBI PO', '30 questions, 20 minutes', '40 questions, 60 marks, 50 minutes'],
      ['SBI Clerk', '35 questions, 20 minutes', '50 questions, 60 marks, 45 minutes'],
    ],
  },
  general: {
    title: 'What general awareness is worth',
    head: ['Exam', 'Prelims', 'Mains'],
    rows: [
      ['IBPS PO', 'Not asked', '50 questions, 60 marks, 35 minutes'],
      ['IBPS Clerk', 'Not asked', '40 questions, 50 marks, 20 minutes'],
      ['SBI PO', 'Not asked', '60 questions, 60 marks, 45 minutes'],
      ['SBI Clerk', 'Not asked', '50 questions, 50 marks, 35 minutes'],
    ],
  },
}

const TIMELINE = {
  title: 'Your 2027 preparation calendar',
  note: 'The exam months are estimates based on the 2026 cycle. IBPS had not published its 2027-28 calendar when this page was checked. When it appears, move these phases so that the last one ends at your exam.',
  head: ['When', 'Main goal', 'What to do'],
  rows: [
    ['January to March', 'Build the base', 'Finish the Reasoning course. Read one Banking awareness chapter every second day. Start daily news notes.'],
    ['April and May', 'Cover the syllabus', 'Finish Banking awareness and Static GK. Solve one timed reasoning set every day.'],
    ['June and July', 'Get faster for Prelims', 'Take two or three mocks a week. Spend as long on reviewing a mock as on taking it.'],
    ['August to October', 'Prelims, then Mains', 'PO Prelims are expected around August and Clerk Prelims around October. Move to Mains puzzles, critical reasoning and awareness the day after each Prelims.'],
    ['October to December', 'Mains', 'Revise six months of current affairs twice. Take full Mains mocks and practise the descriptive paper for PO.'],
  ],
}

const RULES = {
  title: 'Rules that decide your score',
  items: [
    'A wrong answer costs one fourth of the marks of that question. An unanswered question costs nothing.',
    'If you can remove three of the five options, answering is worth the risk. If you cannot remove any, skip it.',
    'Each section has its own clock in Prelims. You cannot carry spare minutes to the next section.',
    'Quantitative Aptitude and English are also tested in every one of these exams. This course does not cover them, so study them alongside.',
  ],
}

const mockSection = (titles, extra) => ({
  id: 'mocks',
  title: 'Timed mock tests',
  html: ({ list, table, paragraph }) => [
    paragraph('Open Mock tests in the StudyDesk mobile app to take these against the clock. The test submits itself when the time ends, applies negative marking and shows the solution to every question. Each attempt is a new paper, shuffled from all the tests of its type, and the questions you have not seen come first.'),
    table({ head: ['Type', 'Tests', 'Questions in each', 'Time'], rows: titles }),
    '<h3>How to review a mock</h3>',
    list([
      'Write your score, attempts and accuracy the same day.',
      'Put every wrong answer in one of three groups: did not know, misread, or ran out of time.',
      'Solve the wrong and skipped questions again without a clock before you read the solution.',
      'Reopen the chapter of your weakest topic and redo its five questions the next day.',
      'Take another test of the same type after a week and compare the two scores.',
    ]),
    ...(extra ? [paragraph(extra)] : []),
  ].join('\n'),
})

const REASONING_MOCKS = [
  ['Reasoning Prelims', '8', '35', '20 minutes'],
  ['Reasoning Mains', '5', '30', '35 minutes'],
]
const AWARENESS_MOCKS = [['Banking awareness', '7', '40', '20 minutes']]
const GK_MOCKS = [['Static GK', '5', '40', '20 minutes']]

const CURRENT_AFFAIRS = [
  ['National current affairs', 'Decision, ministry, place and date', 'pib.gov.in'],
  ['International current affairs', 'Country, capital, currency and what changed', 'mea.gov.in and a national newspaper'],
  ['Banking current affairs', 'Bank, product or decision, and its partner', 'rbi.org.in and bank press releases'],
  ['Financial and economic current affairs', 'Figure, period it covers and who released it', 'mospi.gov.in and rbi.org.in'],
  ['RBI circulars and policy updates', 'What changed, who it applies to and from when', 'rbi.org.in, Notifications'],
  ['Government schemes and initiatives', 'Ministry, purpose, beneficiary and launch year', 'pib.gov.in and myscheme.gov.in'],
  ['Union Budget and Economic Survey', 'Theme, main targets and new schemes', 'indiabudget.gov.in'],
  ['Appointments and resignations', 'Person, post and organisation', 'pib.gov.in'],
  ['Awards and honours', 'Winner, field and who gives the award', 'The website of the award body'],
  ['Sports current affairs', 'Event, winner, runner-up and host', 'The website of the sports federation'],
  ['Summits and conferences', 'Host city, theme and member group', 'mea.gov.in'],
  ['Agreements and MoUs', 'Both parties and the purpose', 'pib.gov.in'],
  ['Reports and international indices', 'Publisher, rank of India and the top country', 'The website of the publisher'],
  ['Defence and military exercises', 'Exercise name, partner country and place', 'pib.gov.in, Ministry of Defence'],
  ['Science and technology', 'What was developed and by which institute', 'dst.gov.in'],
  ['Space missions', 'Mission, launch vehicle, agency and purpose', 'isro.gov.in'],
  ['Environment and climate change', 'New protected areas, Ramsar sites and conferences', 'moef.gov.in'],
  ['Books and authors', 'Title, author and subject', 'The publisher'],
  ['Important days and themes', 'Date, theme of the year and who observes it', 'un.org and pib.gov.in'],
  ['Obituaries', 'Person and the field they were known for', 'A national newspaper'],
  ['State-specific current affairs', 'State, scheme or project, and its capital', 'The website of the state government'],
  ['Business and corporate developments', 'Companies, type of deal and its value', 'The stock exchange filings'],
  ['Banking and financial technology', 'New payment feature, operator and limit', 'npci.org.in and rbi.org.in'],
  ['International relations', 'Countries, agreement and its purpose', 'mea.gov.in'],
  ['Static GK related to current events', 'Park, dam, city or dance named in the news', 'The matching chapter of this course'],
]

export const COURSES = {
  reasoning: {
    id: 'bank-reasoning',
    headline: 'Reasoning Ability<br>for bank exams 2027',
    lead: 'Learn every reasoning topic of the IBPS and SBI exams, from the first letter series to Mains puzzles and critical reasoning.',
    start: 'No background needed. Start at chapter 1 and keep a rough notebook beside you.',
    how: 'Every chapter follows the same path: a short lesson, each topic with an exam tip, a solved example, shortcuts, common mistakes, an assignment, then five questions. Try each question before you open its answer.',
    startTable: {
      head: ['If you are', 'Start here', 'Aim for'],
      rows: [
        ['New to bank exams', 'Chapter 1, in order', 'All of Part A and Part B before your first mock'],
        ['Stuck in Prelims', 'Chapters 6, 7, 9 and 10', '25 or more correct answers in 20 minutes'],
        ['Through to Mains', 'Chapters 7, 8, 11 and 13 to 19', 'Two long puzzles and the critical reasoning block in every mock'],
        ['Short on time', 'The 14-day revision plan', 'The highest-scoring topics first'],
      ],
    },
    share: SHARE.reasoning,
    plans: {
      full: {
        title: '60-day course plan', note: 'Two days for each chapter, then 20 days of timed practice. Plan about two hours a day.',
        days: ({ chapters }) => [
          ...chapters.flatMap(({ n, title }) => [
            'Chapter ' + n + ': study ' + title + '.',
            'Chapter ' + n + ' practice: do the assignment and the five questions, then note your mistakes.',
          ]),
          'Take Reasoning Prelims Mock 1 with the timer on.', 'Review Mock 1 and redo every wrong question.',
          'Solve five seating arrangements, eight minutes each.', 'Solve five puzzles of different types, eight minutes each.',
          'Solve 20 inequality and 20 syllogism questions in 20 minutes.', 'Revise coding, direction and blood relations with 30 mixed questions.',
          'Take Reasoning Prelims Mock 2 with the timer on.', 'Review Mock 2 and list your three slowest topics.',
          'Redo the chapters of your three slowest topics.', 'Solve 20 questions on assumptions, arguments and inferences.',
          'Solve 20 questions on strengthening, weakening and course of action.', 'Solve four machine input-output sets and write every step.',
          'Solve three category and two square seating puzzles.', 'Solve 15 data sufficiency questions without finding the full answer.',
          'Take Reasoning Mains Mock 1 with the timer on.', 'Review the Mains mock and redo each puzzle from the start.',
          'Take Reasoning Prelims Mock 3 and compare it with your first score.', 'Revise all shortcuts and your list of mistakes.',
          'Take Reasoning Mains Mock 2 and compare it with your first score.', 'Write your order of attempt for Prelims and for Mains.',
        ],
      },
      short: {
        title: '14-day revision plan', note: 'For someone who has studied before. The topics with the most marks come first.',
        days: () => [
          'Revise chapter 6 and solve four seating arrangements.', 'Revise chapter 7 and solve four puzzles.',
          'Revise chapters 9 and 10 with 30 questions.', 'Revise chapters 1 and 2 with 25 questions.',
          'Revise chapters 3, 4 and 5 with 25 questions.', 'Take Reasoning Prelims Mock 1 and review it.',
          'Solve six more puzzles of the types you got wrong.', 'Revise chapters 8 and 11.',
          'Revise chapters 13 to 16.', 'Revise chapters 17 to 19.', 'Take Reasoning Prelims Mock 2 and review it.',
          'Revise chapters 12 and 20 and all shortcuts.', 'Take Reasoning Mains Mock 1 and review it.',
          'Read your list of mistakes and fix your order of attempt.',
        ],
      },
      routine: 'Solve two puzzles first while your mind is fresh, study the topic of the day for 45 minutes, then do 20 mixed questions against the clock and write down every mistake.',
    },
    extra: [mockSection(REASONING_MOCKS)],
  },

  awareness: {
    id: 'bank-awareness',
    headline: 'Banking and Financial<br>Awareness 2027',
    lead: 'Understand how banks, the RBI, the economy and the financial markets work, in simple words and at the level that Mains asks.',
    start: 'No commerce background needed. Learn the idea first and the numbers after it.',
    how: 'Every chapter follows the same path: a short lesson, each topic with an exam tip, a solved example, shortcuts, common mistakes, an assignment, then five questions. Try each question before you open its answer.',
    startTable: {
      head: ['If you are', 'Start here', 'Aim for'],
      rows: [
        ['New to banking', 'Chapter 1, in order', 'Part A and Part B before any mock'],
        ['From a commerce background', 'Chapters 7 to 13', 'RBI, monetary policy, NPA and Basel without notes'],
        ['Preparing for an interview', 'Chapters 7, 9, 12, 21 and 23', 'Explaining each idea aloud in one minute'],
        ['Short on time', 'The 14-day revision plan', 'RBI, monetary policy, payments and schemes'],
      ],
    },
    share: SHARE.general,
    plans: {
      full: {
        title: '45-day course plan', note: 'One chapter a day, then 15 days of revision and mocks. Plan about 75 minutes a day.',
        days: ({ chapters }) => [
          ...chapters.map(({ n, title }) => 'Chapter ' + n + ': study ' + title + ' and answer its five questions.'),
          'Revise chapters 1 to 8 from the tips only.', 'Revise chapters 9 to 13 and explain each term aloud.',
          'Take Banking Awareness Mock 1 with the timer on.', 'Review Mock 1 and reread the topics you missed.',
          'Revise chapters 14 to 18.', 'Revise chapters 19 to 24.', 'Revise chapters 25 to 30.',
          'Make one page of Acts and years, and test yourself on it.', 'Make one page of headquarters and founding years.',
          'Take Banking Awareness Mock 2 with the timer on.', 'Review Mock 2 and reread the topics you missed.',
          'Read the latest RBI monetary policy statement and note the rates.', 'Read the highlights of the latest Budget and Economic Survey.',
          'Take Banking Awareness Mock 3 and compare it with your first score.', 'Revise your two one-page sheets and your list of mistakes.',
        ],
      },
      short: {
        title: '14-day revision plan', note: 'For the weeks between Prelims and Mains. Read the tips and questions, not every line.',
        days: () => [
          'Revise chapters 7 and 8.', 'Revise chapters 9 and 10.', 'Revise chapters 11 and 12.', 'Revise chapters 13 and 14.',
          'Take Banking Awareness Mock 1 and review it.', 'Revise chapters 1 to 4.', 'Revise chapters 5, 6 and 23.',
          'Revise chapters 19 to 22.', 'Revise chapters 15 to 18.', 'Revise chapters 24 to 26.', 'Revise chapters 27 to 29.',
          'Take Banking Awareness Mock 2 and review it.', 'Update every rate and limit in your notes from rbi.org.in.',
          'Revise chapter 30 and your list of mistakes.',
        ],
      },
      routine: 'Read the banking page of one newspaper for 20 minutes, study the chapter of the day for 40 minutes, then close the book and write five facts from memory.',
    },
    extra: [mockSection(AWARENESS_MOCKS)],
  },

  gk: {
    id: 'bank-static-gk',
    headline: 'Static GK and<br>Current Affairs 2027',
    lead: 'Learn the fixed facts that bank exams repeat, and a daily method for the news that changes.',
    start: 'Study in small pieces. Two short chapters a day beat one long day a week.',
    how: 'Every chapter gives you a short lesson, each topic with an exam tip, a table of facts to memorise, a solved example, an assignment and five questions. Try each question before you open its answer.',
    startTable: {
      head: ['If you are', 'Start here', 'Aim for'],
      rows: [
        ['New to GK', 'Chapter 1, two chapters a day', 'All tables read once in 24 days'],
        ['Weak in current affairs', 'The current affairs section', 'One page of notes every day'],
        ['Between Prelims and Mains', 'Chapters 35 to 48', 'Organisations, days and abbreviations'],
        ['Short on time', 'The 14-day revision plan', 'Tables only, twice'],
      ],
    },
    share: SHARE.general,
    plans: {
      full: {
        title: '40-day course plan', note: 'Two chapters a day, then revision, mocks and current affairs. Plan about one hour a day.',
        days: ({ chapters }) => [
          ...Array.from({ length: 24 }, (_, index) => chapters.slice(index * 2, index * 2 + 2))
            .map(([first, second]) => 'Chapters ' + first.n + ' and ' + second.n + ': study ' + first.title + ', then ' + second.title + '.'),
          'Cover the second column of the tables in chapters 1 to 12 and recall it.', 'Do the same for chapters 13 to 27.',
          'Take Static GK Mock 1 with the timer on.', 'Review Mock 1 and reread the tables you missed.',
          'Do the recall exercise for chapters 28 to 38.', 'Do the recall exercise for chapters 39 to 48.',
          'Set up your current affairs notebook with the 25 headings.', 'Write one month of national and banking news under the headings.',
          'Write a second month and mark the static fact behind each item.', 'Write a third month of news.',
          'Take Static GK Mock 2 with the timer on.', 'Review Mock 2 and reread the tables you missed.',
          'Revise appointments, awards and sports from your notebook.', 'Revise reports, summits and defence exercises from your notebook.',
          'Take Static GK Mock 3 and compare it with your first score.', 'Revise your weakest ten tables.',
        ],
      },
      short: {
        title: '14-day revision plan', note: 'Tables and questions only. Use it between Prelims and Mains.',
        days: () => [
          'Tables of chapters 1 to 4.', 'Tables of chapters 5 to 8.', 'Tables of chapters 9 to 12.', 'Tables of chapters 13 to 17.',
          'Tables of chapters 18 to 21.', 'Take Static GK Mock 1 and review it.', 'Tables of chapters 22 to 27.',
          'Tables of chapters 28 to 31.', 'Tables of chapters 32 to 35.', 'Tables of chapters 36 to 41.', 'Tables of chapters 42 to 48.',
          'Take Static GK Mock 2 and review it.', 'Revise the last three months of current affairs.',
          'Revise the three months before that and your weakest tables.',
        ],
      },
      routine: 'Read the news for 25 minutes and write six one-line notes, study two GK tables for 25 minutes, then recall yesterday’s tables for 10 minutes without looking.',
    },
    extra: [
      {
        id: 'current-affairs',
        title: 'Current affairs: 25 areas to follow',
        html: ({ escape, list, paragraph }) => [
          paragraph('Current affairs carry more marks than static GK in Mains, mostly from the last six months. This page works offline, so it does not list news that would soon be out of date. It shows what to write down for each area and where to check it.'),
          '<h3>The method</h3>',
          list([
            'Every day, write six one-line notes: two banking, two national, one economy, one other.',
            'Every Sunday, read the week once and mark the items that name a place, a person or an organisation.',
            'For each marked item, revise the static fact behind it, such as the capital, headquarters or river.',
            'Every month, reduce the notes to one page. Revise that page three times before Mains.',
            'Check any figure on the official site before you memorise it.',
          ]),
          '<h3>What to note in each area</h3>',
          '<div class="concept-grid">',
          ...CURRENT_AFFAIRS.map(([name, note, source], index) =>
            `<div class="topic"><label class="check"><input type="checkbox" data-id="ca-${index + 1}"><span>${escape(name)}</span></label><p>${escape(note)}</p><p class="concept-practice"><strong>Check it on</strong> ${escape(source)}</p></div>`),
          '</div>',
        ].join('\n'),
      },
      mockSection(GK_MOCKS),
    ],
  },
}

export { PATTERN, RULES, TIMELINE }
