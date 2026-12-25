/** Page pieces shared by the course builders. */
export const escape = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
export const paragraph = (value) => '<p>' + escape(value) + '</p>'
export const list = (items) => '<ul>' + items.map((item) => '<li>' + escape(item) + '</li>').join('') + '</ul>'
export const table = ({ head, rows }) => '<div class="tablewrap"><table><thead><tr>' + head.map((cell) => '<th scope="col">' + escape(cell) + '</th>').join('')
  + '</tr></thead><tbody>\n' + rows.map((row) => '<tr>' + row.map((cell) => '<td>' + escape(cell) + '</td>').join('') + '</tr>').join('\n') + '\n</tbody></table></div>'
export const twoDigits = (value) => String(value).padStart(2, '0')
export const letters = ['A', 'B', 'C', 'D', 'E']

export function questionItem({ passage, q, options, answer, why }) {
  return '<li><h4>' + escape(q) + '</h4>'
    + (passage ? '<p class="mcq-passage">' + escape(passage).replaceAll('\n', '<br>') + '</p>' : '')
    + options.map((option, index) => '<p class="mcq-option"><strong>' + letters[index] + '</strong> ' + escape(option) + '</p>').join('')
    + '<details class="mcq-answer"><summary>Show answer</summary><p><strong>' + letters[answer] + '. ' + escape(options[answer]) + '</strong></p><p>' + escape(why) + '</p></details></li>'
}

export function planTable({ title, note }, days) {
  return `<h3>${escape(title)}</h3>\n${paragraph(note)}\n` + table({ head: ['Day', 'Work'], rows: days.map((focus, index) => [index + 1, focus]) })
}

export function pageScript(book) {
  return `(() => {
  const key = ${JSON.stringify(book.storageKey)};
  const boxes = [...document.querySelectorAll('input[type="checkbox"][data-id]')];
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    // Progress remains usable for the current session.
  }

  function updateProgress() {
    const count = boxes.filter((box) => box.checked).length;
    const percent = Math.round(count / boxes.length * 100);
    document.querySelector("#percent").textContent = percent + "%";
    document.querySelector("#bar").style.width = percent + "%";
    document.querySelector(".progress").setAttribute("aria-valuenow", percent);
    document.querySelector("#count").textContent = count + " of " + boxes.length + " checklist items complete";
  }

  function saveProgress() {
    const state = Object.fromEntries(boxes.filter((box) => box.checked).map((box) => [box.dataset.id, true]));
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Browsers can disable or exhaust local storage.
    }
    updateProgress();
  }

  for (const box of boxes) {
    box.checked = saved[box.dataset.id] === true;
    box.addEventListener("change", saveProgress);
  }
  updateProgress();

  document.querySelector("#reset").addEventListener("click", () => {
    if (!window.confirm(${JSON.stringify('Clear saved ' + book.title + ' course progress?')})) return;
    for (const box of boxes) box.checked = false;
    saveProgress();
  });
  document.querySelector("#print").addEventListener("click", () => window.print());

  const search = document.querySelector("#search");
  const priority = document.querySelector("#priority");
  const modules = [...document.querySelectorAll("section.module")];
  function filter() {
    const term = search.value.toLowerCase().trim();
    let visible = 0;
    for (const module of modules) {
      const matches = (!term || module.textContent.toLowerCase().includes(term))
        && (!priority.value || module.dataset.priority === priority.value);
      module.classList.toggle("hidden", !matches);
      if (matches) visible++;
    }
    document.querySelector("#results").textContent = visible + " of " + modules.length + " chapters shown";
  }
  search.addEventListener("input", filter);
  priority.addEventListener("change", filter);
  filter();
})();`
}
