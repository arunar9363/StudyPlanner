# Writing the banking exam courses

These files are the source for three StudyDesk courses for Indian bank exams (IBPS PO, IBPS Clerk, SBI PO, SBI Clerk), aimed at the 2027 exams. A build script turns them into the course pages and the timed mock tests. `syllabus.txt` lists every chapter and its topics.

## Reader and voice

The reader is a first-time aspirant, often studying in a second language, on a phone. Take them from zero to the level that Mains asks for.

- Simple English. Short sentences. Common words. Define a term the first time you use it.
- Speak to the reader as "you". No filler, no motivation talk, no "in this chapter we will".
- Teach the method, then the trap. Say what the examiner changes at Mains level.
- Indian context: rupees, Indian names, Indian places.
- Plain text only. No Markdown, no HTML, no emoji. Use plain hyphens, never an em dash.
- Every answer must be correct and unique. Solve each question again from scratch after writing it. For arrangement, puzzle, coding, inequality, syllogism, ranking and direction questions, write a small throwaway Node script that brute-forces the conditions and confirms exactly one arrangement fits and the stated option is right. Keep such scripts in your scratch folder, not in this repo.

## Facts that change

The course ships inside an offline app, so stale facts stay wrong for a long time.

- Do not name current office holders (governors, chief ministers, chairpersons, CEOs, ministers), current ranks in an index, or the latest winner of anything. Teach what to track and where to check it.
- Give a number only when you are sure of it and it is stable (an Act's year, a headquarters city, a founding year, a long-standing limit). When a figure is revised from time to time (policy rates, limits, targets, scheme amounts), give the structure and write that the current figure must be checked on the official site, naming the site (rbi.org.in, sebi.gov.in, npci.org.in, india.gov.in and so on).
- Policy rates as of December 2026, the only dated figures you may quote, always with that date: repo rate 6.00%, Standing Deposit Facility 5.75%, Marginal Standing Facility and Bank Rate 6.25%.
- If you are not sure a fact is right, leave it out. A shorter correct table beats a longer doubtful one.

## Chapter files

Path: `chapters/<course>-<from>-<to>.json`, where course is `reasoning`, `awareness` or `gk`. The file is a JSON array of chapters:

```json
{
  "n": 6,
  "goal": "place people in a row or circle from clues and answer five questions on it in under six minutes.",
  "lesson": ["paragraph", "paragraph", "paragraph"],
  "topics": [
    { "name": "Single linear seating arrangement", "what": "People sit in one row and all face the same way.", "explain": "...", "tip": "..." }
  ],
  "example": { "intro": "One sentence that says what the example shows.", "text": "Lines of plain text.\nSolved step by step." },
  "table": { "title": "Tiger reserves to remember", "head": ["Reserve", "State", "Known for"], "rows": [["Corbett", "Uttarakhand", "India's first national park"]] },
  "shortcuts": ["...", "...", "..."],
  "mistakes": ["...", "...", "..."],
  "task": "A practice assignment the reader does on paper.",
  "questions": [{ "q": "...", "options": ["...", "...", "...", "..."], "answer": 2, "why": "..." }],
  "prompt": "An instruction for an AI tutor, written as the learner."
}
```

- `n`: the chapter number from `syllabus.txt`. The title, part and exam level come from the syllabus, so do not repeat them.
- `goal`: finishes the sentence "By the end, you can". Starts lower case, ends with a full stop.
- `lesson`: exactly 3 paragraphs, 45 to 90 words each. First: what this question type is and why it is asked. Second: the method, step by step. Third: what gets harder in Mains and how to handle it.
- `topics`: one for every topic of the chapter in `syllabus.txt`, same names, same order. `what` is one line of up to 16 words. `explain` is 30 to 70 words that teach the idea with a tiny example or the key fact. `tip` is one or two sentences: the exam trick, trap or memory aid.
- `example`: a fully solved exam-style question. `text` is shown in a fixed-width box on a phone, so keep every line to 62 characters or fewer and use line breaks.
- `table`: required in every Static GK chapter (12 to 20 rows of the most asked, stable facts). Optional elsewhere, and worth adding to Banking awareness chapters that compare things (for example the Acts and their years, or NEFT against RTGS). 2 to 4 columns, short cells.
- `shortcuts`: 3 to 5 quick rules or memory aids.
- `mistakes`: exactly 3 common mistakes.
- `questions`: exactly 5 multiple-choice questions with 4 options, moving from easy to Mains level. `answer` is the index of the correct option, starting at 0. Spread the correct answers over the positions. `why` explains the solution in 1 to 3 sentences. A question may carry a `passage` (shared information for a puzzle); repeat the same passage on each question that needs it.
- `prompt`: for example "Give me a floor puzzle with eight people. Wait for my arrangement, then show where my first wrong deduction was."

## Mock test files

Path: `mocks/<id>.json`. One object:

```json
{
  "id": "reasoning-prelims-1",
  "title": "Reasoning Prelims Mock 1",
  "subject": "Reasoning",
  "level": "Prelims",
  "minutes": 20,
  "count": 35,
  "about": "One sentence on what this mock copies from the real paper.",
  "groups": [
    { "topic": "Seating arrangement", "passage": "Eight friends sit in a row ...", "questions": [{ "q": "...", "options": ["a", "b", "c", "d", "e"], "answer": 0, "why": "..." }] }
  ]
}
```

- `subject` is `Reasoning`, `Banking awareness` or `Static GK`. `level` is `Prelims` or `Mains`.
- Every mock question has exactly 5 options, as in the real exams. "None of these" is allowed as an option only when it is wrong or clearly right.
- A group is a set of questions that share a passage (a puzzle with 5 questions), or a run of stand-alone questions on one topic with no passage.
- Spread the correct answers evenly over the five positions.
- Do not reuse questions from the chapter files.

## Check your work

From the repo root:

```
node scripts/banking/validate.mjs chapters/reasoning-1-5.json
node scripts/banking/validate.mjs mocks/reasoning-prelims-1.json
```

It must print "Content is valid".

## The 2026 pattern, which the 2027 exams are expected to follow

Write for the current pattern, not for older books.

- Computer Aptitude was dropped from the IBPS PO and IBPS Clerk Mains reasoning section in the 2026 notifications. Do not teach computer awareness, binary or flowchart-of-hardware topics anywhere.
- Prelims reasoning is 35 questions in 20 minutes. Most marks come from seating arrangements and puzzles, then inequality, syllogism, coding, direction, blood relations and alphanumeric series.
- Mains reasoning in 2026 leaned on critical reasoning (assumption, inference, strengthen and weaken, conclusion), long puzzles (category, square seating, year-based, floor), number-based machine input-output, coded direction and distance, reverse syllogism and data sufficiency. Say so where it helps the reader decide what to practise.
- General awareness in Mains is mostly current affairs of the last six months and banking awareness, with a smaller share of static GK that is usually linked to a news item.
- Every wrong answer costs one fourth of the marks of that question. Teach when to skip.
- When something in the syllabus has been discontinued or replaced (for example ECS by NACH, the Planning Commission by NITI Aayog), say that plainly and teach what replaced it.
