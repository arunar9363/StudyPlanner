import { readFile } from 'node:fs/promises'

export const root = new URL('../../content/banking/', import.meta.url)

/** Reads syllabus.txt into { course: [{ n, title, part, partTitle, exam, topics }] }. */
export async function readSyllabus() {
  const courses = {}
  let course
  let part
  let chapter
  for (const raw of (await readFile(new URL('syllabus.txt', root), 'utf8')).split(/\r?\n/)) {
    const line = raw.trim()
    if (!line) continue
    if (line.startsWith('= ')) {
      course = courses[line.slice(2)] = []
    } else if (line.startsWith('## ')) {
      const [letter, title, exam] = line.slice(3).split(' | ')
      part = { letter, title, exam }
    } else if (line.startsWith('- ')) {
      chapter.topics.push(line.slice(2))
    } else {
      const [n, title, exam] = line.split(' | ')
      chapter = { n: Number(n), title, part: part.letter, partTitle: part.title, exam: exam ?? part.exam, topics: [] }
      course.push(chapter)
    }
  }
  return courses
}
