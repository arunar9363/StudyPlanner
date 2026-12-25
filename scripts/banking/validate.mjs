/**
 * Checks banking course content against the syllabus and the authoring rules.
 *
 *   node scripts/banking/validate.mjs                 every file
 *   node scripts/banking/validate.mjs chapters/x.json one file, relative to content/banking
 */
import { readdir, readFile } from 'node:fs/promises'
import { readSyllabus, root } from './syllabus.mjs'

export const SUBJECTS = ["Reasoning", "Banking awareness", "Static GK"]
const syllabus = await readSyllabus()
const problems = []
const fail = (where, message) => problems.push(where + ': ' + message)
const isText = (value, min = 1) => typeof value === 'string' && value.trim().length >= min && value === value.trim()
const words = (value) => value.trim().split(/\s+/).length

function checkQuestion(where, question, optionCount) {
  if (!isText(question.q, 8)) fail(where, 'q is missing')
  if (!Array.isArray(question.options) || question.options.length !== optionCount || !question.options.every((option) => isText(String(option)))) {
    return fail(where, 'needs exactly ' + optionCount + ' options')
  }
  if (new Set(question.options.map((option) => String(option).toLowerCase())).size !== optionCount) fail(where, 'options repeat')
  if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer >= optionCount) fail(where, 'answer must be an option index')
  if (!isText(question.why, 15)) fail(where, 'why is missing')
  if (question.passage !== undefined && !isText(question.passage, 20)) fail(where, 'passage is empty')
}

export function checkChapters(name, course, chapters) {
  if (!Array.isArray(chapters)) return fail(name, 'must be an array of chapters')
  for (const chapter of chapters) {
    const where = name + ' ch ' + chapter.n
    const plan = syllabus[course]?.find((entry) => entry.n === chapter.n)
    if (!plan) {
      fail(where, 'no such chapter in the ' + course + ' syllabus')
      continue
    }
    if (!isText(chapter.goal, 30) || /^by the end/i.test(chapter.goal)) fail(where, 'goal must finish the sentence "By the end, you can ..."')
    if (!Array.isArray(chapter.lesson) || chapter.lesson.length !== 3 || !chapter.lesson.every((paragraph) => isText(paragraph) && words(paragraph) >= 35)) {
      fail(where, 'lesson needs 3 paragraphs of at least 35 words')
    }
    const names = (chapter.topics ?? []).map((topic) => topic.name)
    if (names.join('|') !== plan.topics.join('|')) fail(where, 'topic names must match the syllabus exactly, in order: ' + plan.topics.join(' | '))
    for (const topic of chapter.topics ?? []) {
      if (!isText(topic.what, 10) || words(topic.what) > 16) fail(where, topic.name + ': "what" is one line of up to 16 words')
      if (!isText(topic.explain) || words(topic.explain) < 25) fail(where, topic.name + ': "explain" needs at least 25 words')
      if (!isText(topic.tip, 20)) fail(where, topic.name + ': "tip" is missing')
    }
    if (!isText(chapter.example?.intro, 15) || !isText(chapter.example?.text, 80)) fail(where, 'example needs intro and text')
    else if (chapter.example.text.split('\n').some((line) => line.length > 62)) fail(where, 'example lines must be 62 characters or fewer')
    if (chapter.table) {
      const { title, head, rows } = chapter.table
      if (!isText(title) || !Array.isArray(head) || head.length < 2 || head.length > 4) fail(where, 'table needs a title and 2 to 4 columns')
      else if (!Array.isArray(rows) || rows.length < 6 || rows.some((row) => row.length !== head.length || !row.every((cell) => isText(String(cell))))) {
        fail(where, 'table rows must match the columns, with at least 6 rows')
      }
    } else if (course === 'gk') {
      fail(where, 'Static GK chapters need a facts table')
    }
    if (!Array.isArray(chapter.shortcuts) || chapter.shortcuts.length < 3 || chapter.shortcuts.length > 5) fail(where, 'needs 3 to 5 shortcuts')
    if (!Array.isArray(chapter.mistakes) || chapter.mistakes.length !== 3) fail(where, 'needs 3 mistakes')
    if (!isText(chapter.task, 30)) fail(where, 'task is missing')
    if (!isText(chapter.prompt, 30)) fail(where, 'prompt is missing')
    if (!Array.isArray(chapter.questions) || chapter.questions.length !== 5) fail(where, 'needs 5 questions')
    else chapter.questions.forEach((question, index) => checkQuestion(where + ' q' + (index + 1), question, 4))
    const answers = (chapter.questions ?? []).map((question) => question.answer)
    if (answers.length === 5 && new Set(answers).size < 3) fail(where, 'spread the correct answers over at least 3 option positions')
  }
}

export function checkMock(name, mock) {
  for (const key of ['id', 'title', 'about']) if (!isText(mock[key])) fail(name, key + ' is missing')
  if (!SUBJECTS.includes(mock.subject)) fail(name, 'subject must be one of ' + SUBJECTS.join(', '))
  if (!['Prelims', 'Mains'].includes(mock.level)) fail(name, 'level must be Prelims or Mains')
  if (!Number.isInteger(mock.minutes) || mock.minutes < 5) fail(name, 'minutes is missing')
  if (!Array.isArray(mock.groups) || !mock.groups.length) return fail(name, 'groups are missing')
  let count = 0
  const positions = [0, 0, 0, 0, 0]
  for (const group of mock.groups) {
    if (!isText(group.topic)) fail(name, 'every group needs a topic')
    if (group.passage !== undefined && !isText(group.passage, 20)) fail(name, 'empty passage in ' + group.topic)
    for (const question of group.questions ?? []) {
      count += 1
      checkQuestion(name + ' q' + count, question, 5)
      positions[question.answer] += 1
    }
  }
  if (count !== mock.count) fail(name, 'has ' + count + ' questions but count says ' + mock.count)
  if (Math.max(...positions) > count * 0.32) fail(name, 'correct answers are not spread evenly over the 5 positions: ' + positions.join(', '))
}

export async function readContent() {
  const read = async (folder) => Promise.all((await readdir(new URL(folder + '/', root))).filter((file) => file.endsWith('.json')).sort()
    .map(async (file) => [folder + '/' + file, JSON.parse(await readFile(new URL(folder + '/' + file, root), 'utf8'))]))
  return { chapters: await read('chapters'), mocks: await read('mocks') }
}

function checkFile(name, value) {
  if (name.startsWith('chapters/')) checkChapters(name, name.match(/chapters\/([a-z]+)-/)?.[1], value)
  else checkMock(name, value)
}

export function report() {
  for (const problem of problems) console.error(problem)
  return problems.length
}

if (process.argv[1]?.endsWith('validate.mjs')) {
  const only = process.argv[2]
  if (only) {
    checkFile(only, JSON.parse(await readFile(new URL(only, root), 'utf8')))
  } else {
    const { chapters, mocks } = await readContent()
    for (const [name, value] of [...chapters, ...mocks]) checkFile(name, value)
    for (const [course, plan] of Object.entries(syllabus)) {
      const written = new Set(chapters.filter(([name]) => name.startsWith('chapters/' + course + '-')).flatMap(([, value]) => value.map((chapter) => chapter.n)))
      const missing = plan.filter((chapter) => !written.has(chapter.n)).map((chapter) => chapter.n)
      if (missing.length) fail(course, 'chapters not written yet: ' + missing.join(', '))
    }
  }
  const count = report()
  console.log(count ? count + ' problems' : 'Content is valid')
  process.exitCode = count ? 1 : 0
}
