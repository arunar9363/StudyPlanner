/**
 * Builds the engineering courses from content/engineering.
 *
 *   node scripts/engineering/build.mjs
 *
 * Writes public/handbooks/course-*.html and src/lib/engineeringPrompts.js. Run the mobile app's
 * "npm run handbooks" afterwards to copy the courses into the app.
 */
import { readFile, writeFile } from 'node:fs/promises'
import { HANDBOOKS } from '../../src/lib/handbooks.js'
import { escape, list, pageScript, paragraph, planTable, questionItem, table, twoDigits } from '../shared/course-page.mjs'
import { COURSES, fullPlan, HOW, shortPlan } from './courses.mjs'
import { LEVELS, readSyllabus } from './syllabus.mjs'
import { checkFile, readContent, report } from './validate.mjs'

const repo = new URL('../../', import.meta.url)
const read = async (path) => (await readFile(new URL(path, repo), 'utf8')).replaceAll('\r\n', '\n')
const syllabus = await readSyllabus()
const content = await readContent()
for (const [file, value] of content) checkFile(file, value)
if (report()) process.exit(1)

const code = (lang, value) => `<pre><code class="language-${lang}">${escape(value)}</code></pre>`
const steps = (items) => '<ol>' + items.map((item) => '<li>' + escape(item) + '</li>').join('') + '</ol>'
const check = (id, label) => `<label class="check"><input type="checkbox" data-id="${id}"><span>${escape(label)}</span></label>`

/** The first example stays a direct child of the chapter, where the AI tutor reads its reference code. */
function exampleBlock({ title, lang, code: source, output, explain }, index) {
  const body = `<h3>${escape(title)}</h3>\n${code(lang, source)}`
  const rest = (output ? '<p class="muted">Output</p>\n' + code('output', output) + '\n' : '') + paragraph(explain)
  return index ? `<div class="course-example">${body}\n${rest}</div>` : `${body}\n<div class="course-example">${rest}</div>`
}

function chapterSection({ n, title, level }, chapter) {
  const id = 's' + n
  return `<section class="module" id="${id}" data-priority="${level}">
<header class="chapter-banner"><span class="chapter-level">Level ${LEVELS.indexOf(level) + 1} · ${level}</span><h2>${twoDigits(n)} · ${escape(title)}</h2><p><strong>By the end, you can</strong> ${escape(chapter.goal)}</p></header>
<div class="course-lesson">${chapter.lesson.map(paragraph).join('\n')}</div>
<h3>Topics</h3>
<div class="concept-grid">
${chapter.topics.map((topic, index) => `<div class="topic">${check(id + '-' + (index + 1), topic.name)}<p>${escape(topic.what)}</p><p class="concept-definition">${escape(topic.explain)}</p><p class="concept-practice"><strong>In practice</strong> ${escape(topic.tip)}</p></div>`).join('\n')}
</div>
${chapter.examples.map(exampleBlock).join('\n')}
${chapter.table ? '<h3>' + escape(chapter.table.title) + '</h3>\n' + table(chapter.table) + '\n' : ''}<div class="course-task"><h3>Lab: ${escape(chapter.lab.title)}</h3>${steps(chapter.lab.steps)}<p><strong>You should see:</strong> ${escape(chapter.lab.result)}</p>${check(id + '-lab', 'I finished this lab')}</div>
<h3>Remember</h3>
${list(chapter.remember)}
<div class="course-mistakes"><h3>Common mistakes</h3>${list(chapter.mistakes)}</div>
<div class="course-task"><h3>Assignment</h3>${check(id + '-task', chapter.task)}</div>
<div class="questions"><h3>Check yourself</h3><ol>${chapter.questions.map(questionItem).join('')}</ol></div>
<h3>Official pages</h3>
<ul>${chapter.links.map(({ name, url }) => `<li><a href="${escape(url)}" target="_blank" rel="noopener">${escape(name)}</a></li>`).join('')}</ul>
</section>`
}

function projectBlock({ level, title, brief, steps: work, done, stretch }, index) {
  return `<div class="course-task"><h3>${level} project: ${escape(title)}</h3>${paragraph(brief)}${work.map((step, at) => check(`project-${index + 1}-${at + 1}`, step)).join('')}<p><strong>It is done when</strong></p>${list(done)}<p><strong>Go further:</strong> ${escape(stretch)}</p></div>`
}

const css = await read('src/handbook-reader.css') + '\n' + await read('src/course-reader.css')
const prompts = {}

for (const [key, course] of Object.entries(COURSES)) {
  const book = HANDBOOKS.find(({ id }) => id === course.id)
  const plan = syllabus[key]
  const written = new Map(content.filter(([file]) => file.startsWith(`chapters/${key}-`)).flatMap(([, value]) => value.map((chapter) => [chapter.n, chapter])))
  const missing = plan.filter(({ n }) => !written.has(n)).map(({ n }) => n)
  if (missing.length) throw new Error(book.title + ': missing chapters ' + missing.join(', '))
  if (plan.length !== book.chapters) throw new Error(book.title + ': handbooks.js says ' + book.chapters + ' chapters, the syllabus has ' + plan.length)
  const projects = content.find(([file]) => file === `projects/${key}.json`)[1]
  const days = { full: fullPlan(plan, LEVELS), short: shortPlan(plan) }
  for (const name of ['full', 'short']) {
    if (days[name].length !== book.plans[name].length) throw new Error(`${book.title}: the ${name} plan has ${days[name].length} days and does not match handbooks.js`)
  }
  const examples = plan.reduce((sum, { n }) => sum + written.get(n).examples.length, 0)

  const html = `<!doctype html>
<html lang="en" data-kind="course">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(book.title)} | Course</title>
<style>
${css.trim()}
</style>
</head>
<body>
<aside><h2>Course contents</h2><p>${escape(book.title.toUpperCase())}</p>
<nav aria-label="Course contents">
<a href="#overview">Course overview</a>
${LEVELS.map((level, index) => `<span class="nav-level">Level ${index + 1} · ${level}</span>\n`
    + plan.filter((entry) => entry.level === level).map(({ n, title }) => `<a href="#s${n}">${twoDigits(n)} · ${escape(title)}</a>`).join('\n')).join('\n')}
<span class="nav-level">Projects and plans</span>
<a href="#projects">${plan.length + 1} · Projects</a>
<a href="#schedule">${plan.length + 2} · Study plans</a>
</nav></aside>
<main>
<header class="hero">
<div class="eyebrow">${escape(course.eyebrow)}</div>
<h1>${course.headline}</h1>
${paragraph(course.lead)}
${paragraph(course.start)}
</header>
<section id="overview">
<h2>How this course works</h2>
<p class="notice">${escape(HOW)}</p>
<div class="stats">
  <div><strong>${plan.length}</strong>chapters</div>
  <div><strong>${examples}</strong>code examples</div>
  <div><strong>${projects.length}</strong>projects</div>
  <div><strong id="percent">0%</strong>course complete</div>
</div>
<div class="progress" role="progressbar" aria-label="Course progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="bar"></i></div>
<p id="count" class="muted" aria-live="polite"></p>
<div class="toolbar">
  <input type="search" id="search" placeholder="Search the course" aria-label="Search the course">
  <select id="priority" aria-label="Filter by level"><option value="">All levels</option>${LEVELS.map((level) => `<option>${level}</option>`).join('')}</select>
  <button id="reset" type="button">Reset progress</button><button id="print" type="button">Print / Save PDF</button>
</div>
<p class="muted" id="results" aria-live="polite"></p>
<h3>Where should you start?</h3>
${table(course.startTable)}
<h3>${escape(course.stack.title)}</h3>
${table(course.stack)}
<p class="muted">Tools change often. The ideas stay. When a command does not work, open the official page linked in that chapter.</p>
</section>
${plan.map((entry) => chapterSection(entry, written.get(entry.n))).join('\n')}
<section id="projects">
<h2>${plan.length + 1} · Projects</h2>
${paragraph('Build one project after each level. Keep every project in its own Git repository with a README that says what it does and how to run it.')}
${projects.map(projectBlock).join('\n')}
</section>
<section id="schedule">
<h2>${plan.length + 2} · Study plans</h2>
${planTable({ title: book.plans.full.title, note: 'Two days for each chapter and three days for each project. Plan about 90 minutes a day.' }, days.full)}
${planTable({ title: book.plans.short.title, note: 'For someone who already codes and wants the whole picture quickly.' }, days.short)}
<h3>Daily routine</h3>
${paragraph(course.routine)}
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
  console.log(book.id.padEnd(22), plan.length + ' chapters', examples + ' examples', checks + ' checks', Math.round(html.length / 1024) + ' KB')
}

await writeFile(new URL('src/lib/engineeringPrompts.js', repo),
  '// Generated by scripts/engineering/build.mjs. Edit content/engineering instead.\nexport const engineeringPrompts = ' + JSON.stringify(prompts, null, 2) + '\n')
