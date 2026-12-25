/**
 * Checks the engineering course content against the syllabus and the authoring rules.
 *
 *   node scripts/engineering/validate.mjs                 every file
 *   node scripts/engineering/validate.mjs chapters/x.json one file, relative to content/engineering
 */
import { readdir, readFile } from 'node:fs/promises'
import { LEVELS, readSyllabus, root } from './syllabus.mjs'

const LANGUAGES = ['python', 'javascript', 'typescript', 'tsx', 'html', 'css', 'java', 'sql', 'bash', 'json', 'yaml', 'xml', 'dockerfile', 'properties', 'text']
const syllabus = await readSyllabus()
const problems = []
const fail = (where, message) => problems.push(where + ': ' + message)
const isText = (value, min = 1) => typeof value === 'string' && value.trim().length >= min && value === value.trim()
const words = (value) => value.trim().split(/\s+/).length
const between = (value, min, max) => Array.isArray(value) && value.length >= min && value.length <= max
const texts = (value, min, max) => between(value, min, max) && value.every((item) => isText(item, 10))

/** Prose only: code may use any symbol. */
function checkProse(where, value) {
  if (Array.isArray(value)) return value.forEach((item) => checkProse(where, item))
  if (value && typeof value === 'object') return Object.entries(value).forEach(([key, item]) => ['code', 'output', 'url'].includes(key) || checkProse(where, item))
  if (typeof value !== 'string') return
  if (/[—–]/.test(value)) fail(where, 'use a plain hyphen, not a dash: ' + value.slice(0, 60))
  if (/\binterview/i.test(value)) fail(where, 'this is a course, so do not mention interviews: ' + value.slice(0, 60))
  if (/```|\*\*/.test(value)) fail(where, 'plain text only, no Markdown: ' + value.slice(0, 60))
}

function checkChapter(where, chapter, plan) {
  checkProse(where, chapter)
  if (!isText(chapter.goal, 25) || /^by the end|^[A-Z][a-z]/.test(chapter.goal) || !chapter.goal.endsWith('.')) fail(where, 'goal must finish "By the end, you can ..." in lower case, with a full stop')
  if (!between(chapter.lesson, 3, 4) || !chapter.lesson.every((item) => isText(item) && words(item) >= 40 && words(item) <= 115)) fail(where, 'lesson needs 3 or 4 paragraphs of 45 to 100 words')
  if ((chapter.topics ?? []).map(({ name }) => name).join('|') !== plan.topics.join('|')) fail(where, 'topic names must match the syllabus in order: ' + plan.topics.join(' | '))
  for (const { name, what, explain, tip } of chapter.topics ?? []) {
    if (!isText(what, 10) || words(what) > 18) fail(where, name + ': "what" is one line of up to 18 words')
    if (!isText(explain) || words(explain) < 35 || words(explain) > 105) fail(where, name + ': "explain" needs 40 to 90 words, has ' + words(explain ?? ''))
    if (!isText(tip, 20)) fail(where, name + ': "tip" is missing')
  }
  if (!between(chapter.examples, 2, 3)) fail(where, 'needs 2 or 3 examples')
  for (const { title, lang, code, output, explain } of chapter.examples ?? []) {
    if (!isText(title, 5) || !isText(explain, 40)) fail(where, 'every example needs a title and an explanation')
    if (!LANGUAGES.includes(lang)) fail(where, title + ': unknown lang ' + lang)
    if (typeof code !== 'string' || code.split('\n').length < 4 || code.split('\n').length > 45) fail(where, title + ': code should be 8 to 40 lines')
    for (const line of [...String(code).split('\n'), ...String(output ?? '').split('\n')]) if (line.length > 70) fail(where, title + ': line over 70 characters: ' + line.slice(0, 40))
  }
  if (chapter.table) {
    const { title, head, rows } = chapter.table
    if (!isText(title) || !between(head, 2, 4) || !between(rows, 4, 10) || rows.some((row) => row.length !== head.length || !row.every((cell) => isText(String(cell))))) fail(where, 'table needs a title, 2 to 4 columns and 4 to 10 full rows')
  }
  if (!isText(chapter.lab?.title, 5) || !texts(chapter.lab?.steps, 4, 8) || !isText(chapter.lab?.result, 20)) fail(where, 'lab needs a title, 4 to 8 steps and a result')
  if (!texts(chapter.remember, 3, 5)) fail(where, 'needs 3 to 5 things to remember')
  if (!texts(chapter.mistakes, 3, 3)) fail(where, 'needs 3 mistakes')
  if (!isText(chapter.task, 40) || !isText(chapter.prompt, 30)) fail(where, 'task or prompt is missing')
  if (!between(chapter.questions, 5, 5)) fail(where, 'needs 5 questions')
  for (const [index, { q, options, answer, why }] of (chapter.questions ?? []).entries()) {
    const at = where + ' q' + (index + 1)
    if (!isText(q, 10) || !isText(why, 15)) fail(at, 'q or why is missing')
    if (!between(options, 4, 4) || !options.every((option) => isText(String(option))) || new Set(options.map((option) => String(option).toLowerCase())).size !== 4) fail(at, 'needs 4 different options')
    if (!Number.isInteger(answer) || answer < 0 || answer > 3) fail(at, 'answer must be an option index')
  }
  if (new Set((chapter.questions ?? []).map(({ answer }) => answer)).size < 3) fail(where, 'spread the correct answers over at least 3 positions')
  if (!between(chapter.links, 2, 4) || !chapter.links.every(({ name, url }) => isText(name, 3) && /^https:\/\//.test(url))) fail(where, 'needs 2 to 4 links')
}

export function checkFile(name, value) {
  const [, folder, course] = name.match(/^(chapters|projects)\/([a-z]+)/) ?? []
  if (!syllabus[course] || !Array.isArray(value)) return fail(name, 'unknown course or not an array')
  if (folder === 'projects') {
    checkProse(name, value)
    if (value.map(({ level }) => level).join() !== LEVELS.join()) fail(name, 'needs one project for each level, in order')
    for (const project of value) {
      if (!isText(project.title, 5) || !isText(project.brief, 80) || !texts(project.steps, 6, 8) || !texts(project.done, 4, 5) || !isText(project.stretch, 20)) fail(name, 'incomplete project: ' + project.title)
    }
    return undefined
  }
  for (const chapter of value) {
    const plan = syllabus[course].find(({ n }) => n === chapter.n)
    if (plan) checkChapter(name + ' ch ' + chapter.n, chapter, plan)
    else fail(name, 'no chapter ' + chapter.n + ' in the syllabus')
  }
  return undefined
}

export async function readContent() {
  const files = (await Promise.all(['chapters', 'projects'].map(async (folder) => (await readdir(new URL(folder + '/', root)))
    .filter((file) => file.endsWith('.json')).sort().map((file) => folder + '/' + file)))).flat()
  return Promise.all(files.map(async (file) => [file, JSON.parse(await readFile(new URL(file, root), 'utf8'))]))
}

export function report() {
  for (const problem of problems) console.error(problem)
  return problems.length
}

if (process.argv[1]?.endsWith('validate.mjs')) {
  const only = process.argv[2]
  for (const [name, value] of only ? [[only, JSON.parse(await readFile(new URL(only, root), 'utf8'))]] : await readContent()) checkFile(name, value)
  const count = report()
  console.log(count ? count + ' problems' : 'Content is valid')
  process.exitCode = count ? 1 : 0
}
