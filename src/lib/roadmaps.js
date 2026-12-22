const DEFAULT_PLANS = {
  full: { title: '21-day plan', length: 21, label: '21-day plan' },
  short: { title: 'Emergency 7-day plan', length: 7, label: '7-day plan' },
}

export function roadmapPlans(book) {
  return book.plans ?? DEFAULT_PLANS
}

function readPlan(headings, { title, length }) {
  const heading = headings.find((element) => element.textContent.trim() === title)
  const next = heading?.nextElementSibling
  const note = next?.matches('p') ? next.textContent.trim() : ''
  const table = (note ? next.nextElementSibling : next)?.querySelector('table')
  const days = Array.from(table?.rows || []).slice(1).map(({ cells }) => ({
    number: Number(cells[0]?.textContent.trim()),
    focus: cells[1]?.textContent.trim(),
  }))

  if (days.length !== length || days.some((day, index) => day.number !== index + 1 || !day.focus)) {
    throw new Error('Incomplete handbook schedule: ' + title)
  }
  return { title, length, note, days }
}

export function readHandbookSchedule(source, plans = DEFAULT_PLANS) {
  const document = new DOMParser().parseFromString(source, 'text/html')
  const headings = Array.from(document.querySelectorAll('#schedule > h3'))
  const routine = headings.find((heading) => heading.textContent.trim() === 'Daily routine')?.nextElementSibling
  return {
    full: readPlan(headings, plans.full),
    short: readPlan(headings, plans.short),
    routine: routine?.textContent.trim() || '',
  }
}
