/**
 * Builds the banking exam courses from content/banking.
 *
 *   node scripts/banking/build.mjs
 *
 * Writes public/handbooks/bank-*.html and src/lib/bankingPrompts.js. Run the mobile app's
 * "npm run handbooks" afterwards to copy the courses and the mock tests into the app.
 */
import { readFile, writeFile } from 'node:fs/promises'
import { HANDBOOKS } from '../../src/lib/handbooks.js'
import { escape, letters, list, pageScript, paragraph, planTable, questionItem, table, twoDigits } from '../shared/course-page.mjs'
import { COURSES, PATTERN, RULES, TIMELINE } from './courses.mjs'
import { readSyllabus } from './syllabus.mjs'
import { checkChapters, checkMock, readContent, report } from './validate.mjs'

const repo = new URL('../../', import.meta.url)
const read = async (path) => (await readFile(new URL(path, repo), 'utf8')).replaceAll('\r\n', '\n')
// Five parts share the four level colours of the course styles.
const partColor = (part) => letters.indexOf(part) % 4 + 1

const syllabus = await readSyllabus()
const { chapters: chapterFiles, mocks } = await readContent()
const courseOf = (file) => file.match(/^chapters\/([a-z]+)-/)[1]
for (const [file, value] of chapterFiles) checkChapters(file, courseOf(file), value)
for (const [file, value] of mocks) checkMock(file, value)
if (report()) process.exit(1)

function chapterSection(plan, chapter) {
  const id = 's' + plan.n
  return `<section class="module" id="${id}" data-priority="${escape(plan.partTitle)}" style="--level:var(--level-${partColor(plan.part)})">
<header class="chapter-banner"><span class="chapter-level">Part ${plan.part} · ${escape(plan.partTitle)} · ${escape(plan.exam)}</span><h2>${twoDigits(plan.n)} · ${escape(plan.title)}</h2><p><strong>By the end, you can</strong> ${escape(chapter.goal)}</p></header>
<div class="course-lesson">${chapter.lesson.map(paragraph).join('\n')}</div>
<h3>Topics</h3>
<div class="concept-grid">
${chapter.topics.map((topic, index) => `<div class="topic"><label class="check"><input type="checkbox" data-id="${id}-${index + 1}"><span>${escape(topic.name)}</span></label><p>${escape(topic.what)}</p><p class="concept-definition">${escape(topic.explain)}</p><p class="concept-practice"><strong>Exam tip</strong> ${escape(topic.tip)}</p></div>`).join('\n')}
</div>
${chapter.table ? '<h3>' + escape(chapter.table.title) + '</h3>\n' + table(chapter.table) + '\n' : ''}<h3>Solved example</h3>
${paragraph(chapter.example.intro)}
<pre><code class="language-example">${escape(chapter.example.text)}</code></pre>
<h3>Shortcuts</h3>
${list(chapter.shortcuts)}
<div class="course-mistakes"><h3>Common mistakes</h3>${list(chapter.mistakes)}</div>
<div class="course-task"><h3>Assignment</h3><label class="check"><input type="checkbox" data-id="${id}-task"><span>${escape(chapter.task)}</span></label></div>
<div class="questions"><h3>Practice questions</h3><ol>${chapter.questions.map(questionItem).join('')}</ol></div>
</section>`
}

const css = await read('src/handbook-reader.css') + '\n' + await read('src/course-reader.css')
const prompts = {}

for (const [key, course] of Object.entries(COURSES)) {
  const book = HANDBOOKS.find(({ id }) => id === course.id)
  const plan = syllabus[key]
  const written = new Map(chapterFiles.filter(([file]) => courseOf(file) === key).flatMap(([, value]) => value.map((chapter) => [chapter.n, chapter])))
  const missing = plan.filter(({ n }) => !written.has(n)).map(({ n }) => n)
  if (missing.length) throw new Error(book.title + ': missing chapters ' + missing.join(', '))
  if (plan.length !== book.chapters) throw new Error(book.title + ': handbooks.js says ' + book.chapters + ' chapters, the syllabus has ' + plan.length)

  const parts = [...new Map(plan.map(({ part, partTitle }) => [part, partTitle]))]
  const after = [...course.extra, { id: 'schedule', title: 'Study plans' }]
  const number = (index) => plan.length + index + 1
  const days = Object.fromEntries(['full', 'short'].map((name) => [name, course.plans[name].days({ chapters: plan })]))
  for (const name of ['full', 'short']) {
    if (days[name].length !== book.plans[name].length || course.plans[name].title !== book.plans[name].title) {
      throw new Error(`${book.title}: the ${name} plan has ${days[name].length} days and does not match handbooks.js`)
    }
  }

  const html = `<!doctype html>
<html lang="en" data-kind="course">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(book.title)} | Bank Exam Course 2027</title>
<style>
${css.trim()}
</style>
</head>
<body>
<aside><h2>Course contents</h2><p>${escape(book.title.toUpperCase())} · BANK EXAMS 2027</p>
<nav aria-label="Course contents">
<a href="#overview">Course overview</a>
${parts.map(([part, title]) => `<span class="nav-level">Part ${part} · ${escape(title)}</span>\n`
    + plan.filter((entry) => entry.part === part).map(({ n, title: name }) => `<a href="#s${n}">${twoDigits(n)} · ${escape(name)}</a>`).join('\n')).join('\n')}
<span class="nav-level">Practice and plans</span>
${after.map(({ id, title }, index) => `<a href="#${id}">${number(index)} · ${escape(title)}</a>`).join('\n')}
</nav></aside>
<main>
<header class="hero">
<div class="eyebrow">IBPS PO · IBPS Clerk · SBI PO · SBI Clerk · Checked December 2026</div>
<h1>${course.headline}</h1>
${paragraph(course.lead)}
${paragraph(course.start)}
</header>
<section id="overview">
<h2>How this course works</h2>
<p class="notice">${escape(course.how)}</p>
<div class="stats">
  <div><strong>${plan.length}</strong>chapters</div>
  <div><strong>${plan.reduce((sum, { topics }) => sum + topics.length, 0)}</strong>topics</div>
  <div><strong>${plan.length * 5}</strong>practice questions</div>
  <div><strong id="percent">0%</strong>course complete</div>
</div>
<div class="progress" role="progressbar" aria-label="Course progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="bar"></i></div>
<p id="count" class="muted" aria-live="polite"></p>
<div class="toolbar">
  <input type="search" id="search" placeholder="Search the course" aria-label="Search the course">
  <select id="priority" aria-label="Filter by part"><option value="">All parts</option>${parts.map(([, title]) => `<option>${escape(title)}</option>`).join('')}</select>
  <button id="reset" type="button">Reset progress</button><button id="print" type="button">Print / Save PDF</button>
</div>
<p class="muted" id="results" aria-live="polite"></p>
<h3>Where should you start?</h3>
${table(course.startTable)}
<h3>${escape(course.share.title)}</h3>
${table(course.share)}
<h3>${escape(PATTERN.title)}</h3>
${table(PATTERN)}
<p class="muted">${escape(PATTERN.note)}</p>
<h3>${escape(RULES.title)}</h3>
${list(RULES.items)}
<h3>${escape(TIMELINE.title)}</h3>
${table(TIMELINE)}
<p class="muted">${escape(TIMELINE.note)}</p>
</section>
${plan.map((entry) => chapterSection(entry, written.get(entry.n))).join('\n')}
${course.extra.map(({ id, title, html: body }, index) => `<section id="${id}">\n<h2>${number(index)} · ${escape(title)}</h2>\n${body({ escape, list, paragraph, table })}\n</section>`).join('\n')}
<section id="schedule">
<h2>${number(course.extra.length)} · Study plans</h2>
${planTable(course.plans.full, days.full)}
${planTable(course.plans.short, days.short)}
<h3>Daily routine</h3>
${paragraph(course.plans.routine)}
</section>
<p class="muted"><a href="#overview">Back to overview</a></p>
</main>
<script>
${pageScript(book)}
</script>
</body>
</html>
`
  const checks = html.match(/<input type="checkbox" data-id=/g).length
  if (checks !== book.checks) throw new Error(`${book.title}: handbooks.js says ${book.checks} checks, the page has ${checks}`)
  await writeFile(new URL(`public/handbooks/${book.id}.html`, repo), html)
  prompts[book.id] = Object.fromEntries(plan.map(({ n }) => ['s' + n, written.get(n).prompt]))
  console.log(book.id.padEnd(18), plan.length + ' chapters', checks + ' checks', Math.round(html.length / 1024) + ' KB')
}

await writeFile(new URL('src/lib/bankingPrompts.js', repo),
  '// Generated by scripts/banking/build.mjs. Edit content/banking instead.\nexport const bankingPrompts = ' + JSON.stringify(prompts, null, 2) + '\n')
console.log(mocks.length + ' mock tests checked')
