import { readFile } from 'node:fs/promises'

export const root = new URL('../../content/engineering/', import.meta.url)
export const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert']

/** Reads syllabus.txt into { course: [{ n, title, level, topics }] }. */
export async function readSyllabus() {
  const courses = {}
  let course
  let level
  for (const raw of (await readFile(new URL('syllabus.txt', root), 'utf8')).split(/\r?\n/)) {
    const line = raw.trim()
    if (!line) continue
    if (line.startsWith('= ')) course = courses[line.slice(2)] = []
    else if (line.startsWith('## ')) level = line.slice(3)
    else if (line.startsWith('- ')) course.at(-1).topics.push(line.slice(2))
    else {
      const [n, title] = line.split(' | ')
      course.push({ n: Number(n), title, level, topics: [] })
    }
  }
  return courses
}
