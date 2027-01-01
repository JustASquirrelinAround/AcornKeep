const menu = document.querySelector('.menu')
const nav = document.querySelector('nav')
const narrow = matchMedia('(max-width: 66rem)')
function closeMenu() {
  menu.hidden = !narrow.matches
  menu.setAttribute('aria-expanded', 'false')
}
closeMenu()
narrow.addEventListener('change', closeMenu)
menu.onclick = () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) closeMenu()
})
nav.addEventListener('focusout', event => {
  if (!nav.contains(event.relatedTarget)) closeMenu()
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu()
    menu.focus()
  }
})

// Keep the content readable as ordinary sections when scripting is unavailable.
function tabs(list, panels, label) {
  list.setAttribute('role', 'tablist')
  const buttons = panels.map((panel, index) => {
    const button = document.createElement('button')
    button.textContent = label(panel)
    button.id = list.className + '-' + index
    panel.id = button.id + '-panel'
    button.setAttribute('role', 'tab')
    button.setAttribute('aria-controls', panel.id)
    panel.setAttribute('role', 'tabpanel')
    panel.setAttribute('aria-labelledby', button.id)
    panel.tabIndex = 0
    button.onclick = () => select(index)
    button.onkeydown = event => {
      const vertical = list.getAttribute('aria-orientation') === 'vertical'
      const keys = {Home: 0, End: panels.length - 1, ArrowRight: index + 1, ArrowLeft: index - 1}
      if (vertical) Object.assign(keys, {ArrowDown: index + 1, ArrowUp: index - 1})
      if (!Object.hasOwn(keys, event.key)) return
      event.preventDefault()
      const next = (keys[event.key] + panels.length) % panels.length
      select(next)
      buttons[next].focus()
    }
    list.append(button)
    return button
  })
  function select(index) {
    panels.forEach((panel, i) => {
      panel.hidden = index !== i
      buttons[i].tabIndex = index === i ? 0 : -1
      buttons[i].setAttribute('aria-selected', index === i)
    })
  }
  select(0)
  return select
}

const selectEntry = tabs(document.querySelector('.choices'), [...document.querySelectorAll('.example section')], panel => {
  const heading = panel.querySelector('h3')
  heading.hidden = true
  return heading.textContent
})

// A disposable demo. Keep the last saved example separate from the draft.
const demo = document.querySelector('.example')
const purpose = demo.querySelector('#purpose')
const command = demo.querySelector('#command')
const title = demo.querySelector('#title')
const check = demo.querySelector('#check')
const saved = demo.querySelector('.saved')
const steps = [...demo.querySelectorAll('.flow li')]
const go = demo.querySelector('.go')
const advance = demo.querySelector('.advance')
const save = demo.querySelector('.save')
const details = demo.querySelector('.details')
const edit = demo.querySelector('.edit')
const noteMode = demo.querySelector('.note-mode')
const suggestion = demo.querySelector('.fields small')
const copy = saved.querySelector('.copy')
const end = saved.querySelector('.end')
const archived = saved.querySelector('.archived')
go.hidden = edit.hidden = noteMode.hidden = copy.hidden = end.hidden = false
let named = false
let customCheck = false
let note = false
let step = 0

function suggestTitle() {
  const text = purpose.value.trim().replace(/\s+/g, ' ')
  if (!named) title.value = text.charAt(0).toUpperCase() + text.slice(1)
  suggestion.hidden = named
}
function showStep(index, focus = true) {
  step = index
  steps.forEach((item, i) => {
    if (i === index) item.setAttribute('aria-current', 'step')
    else item.removeAttribute('aria-current')
    item.querySelector('.summary').hidden = i === index
    item.querySelector('.fields').hidden = i !== index
  })
  steps[0].querySelector('strong').textContent = purpose.value
  steps[0].querySelector('code').textContent = command.value
  steps[1].querySelector('.summary span').textContent = index === 2 ? title.value : 'Name it'
  steps[1].querySelector('.change').hidden = index !== 2
  steps[index].querySelector('.fields').append(go)
  advance.hidden = index !== 0
  save.classList.toggle('solid', index !== 0)
  details.hidden = index !== 1
  if (index === 1) suggestTitle()
  if (focus) {
    const field = [purpose, title, check][index]
    field.focus()
    if (index === 1) field.select()
  }
}
function valid(field) {
  field.setCustomValidity(field.value.trim() ? '' : 'Enter a value to continue.')
  return field.reportValidity()
}
function changeMode(isNote) {
  note = isNote
  purpose.previousElementSibling.textContent = note ? 'Topic' : 'To'
  command.previousElementSibling.textContent = note ? 'Note' : 'run'
  command.placeholder = note ? 'such as use port 8443' : 'such as df -h'
  command.spellcheck = note
  noteMode.textContent = note ? 'I have a command' : 'No command, just a note'
}
function renderSaved() {
  saved.querySelector('h2').textContent = title.value.trim()
  const description = saved.querySelector('.purpose')
  description.textContent = purpose.value
  description.hidden = title.value.trim().toLowerCase() === purpose.value.trim().toLowerCase()
  saved.querySelector('code').textContent = command.value
  saved.querySelector('.command').classList.toggle('note', note)
  saved.querySelector('.check').hidden = !check.value.trim()
  saved.querySelector('.check p').textContent = check.value
  archived.hidden = true
  end.hidden = false
}
title.oninput = () => { named = suggestion.hidden = true }
check.oninput = () => { customCheck = true }
command.oninput = () => {
  if (!customCheck) check.value = command.value === command.defaultValue && !note ? check.defaultValue : ''
}
advance.onclick = () => {
  if (valid(purpose) && valid(command)) showStep(1)
}
details.onclick = () => { if (valid(title)) showStep(2) }
steps[0].querySelector('.change').onclick = () => showStep(0)
steps[1].querySelector('.change').onclick = () => showStep(1)
let otherText = ''
noteMode.onclick = () => {
  const next = otherText
  otherText = command.value
  changeMode(!note)
  command.value = next
  command.oninput()
  command.focus()
}
save.onclick = () => {
  if (step === 0 && (!valid(purpose) || !valid(command))) return
  suggestTitle()
  if (!title.value.trim()) {
    showStep(1)
    valid(title)
    return
  }
  renderSaved()
  demo.querySelector(".editor h2").textContent = "New Entry"
  showStep(0, false)
  selectEntry(1)
  saved.focus()
}
function editSaved(duplicate) {
  changeMode(saved.querySelector('.command').classList.contains('note'))
  purpose.value = saved.querySelector('.purpose').textContent
  command.value = saved.querySelector('code').textContent
  check.value = saved.querySelector('.check p').textContent
  title.value = (duplicate ? 'Copy of ' : '') + saved.querySelector('h2').textContent
  named = customCheck = true
  otherText = ''
  demo.querySelector('.editor h2').textContent = duplicate ? 'New Entry' : 'Edit entry'
  selectEntry(0)
  showStep(duplicate ? 1 : 0)
}
edit.onclick = () => editSaved(false)
demo.querySelector('.duplicate').onclick = () => editSaved(true)
demo.querySelector('.archive').onclick = () => {
  end.hidden = true
  archived.hidden = false
  archived.querySelector('button').focus()
}
demo.querySelector('.restore').onclick = () => {
  archived.hidden = true
  end.hidden = false
  end.querySelector('button').focus()
}
demo.querySelector('.reset').onclick = () => {
  for (const field of [title, purpose, command, check]) {
    field.value = field.defaultValue
    field.setCustomValidity('')
  }
  named = customCheck = false
  otherText = ''
  changeMode(false)
  demo.querySelector('.editor h2').textContent = 'New Entry'
  showStep(0)
}
demo.addEventListener('keydown', event => {
  if (event.key !== 'Enter' || event.isComposing || event.shiftKey) return
  if (![purpose, command, title, check].includes(event.target)) return
  event.preventDefault()
  if (event.target === purpose) command.focus()
  else if (event.target === command) advance.click()
  else save.click()
})

const views = document.querySelector('.view-list')
const figures = [...document.querySelectorAll('.shots figure')]
const selectShot = tabs(views, figures, figure => figure.querySelector('strong').textContent)
function orientViews() {
  views.setAttribute('aria-orientation', narrow.matches ? 'horizontal' : 'vertical')
}
orientViews()
narrow.addEventListener('change', orientViews)

const viewer = document.querySelector('dialog')
const canvas = viewer.querySelector('.canvas')
const zoom = viewer.querySelector('.zoom')
let current = 0
function showImage(index) {
  current = (index + figures.length) % figures.length
  const figure = figures[current]
  const image = figure.querySelector('img').cloneNode()
  image.loading = 'eager'
  viewer.querySelector('strong').textContent = figure.querySelector('strong').textContent
  canvas.replaceChildren(image)
  canvas.scrollTo(0, 0)
  canvas.classList.remove('zoomed')
  zoom.setAttribute('aria-pressed', 'false')
}
figures.forEach((figure, index) => {
  const link = figure.querySelector('.shot')
  link.setAttribute('aria-haspopup', 'dialog')
  link.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    showImage(index)
    viewer.showModal()
    viewer.querySelector('.close').focus()
  }
})
viewer.querySelector('.previous').onclick = () => showImage(current - 1)
viewer.querySelector('.next').onclick = () => showImage(current + 1)
viewer.querySelector('.close').onclick = () => viewer.close()
viewer.onclose = () => {
  selectShot(current)
  figures[current].querySelector('a').focus({preventScroll:true})
}
viewer.onkeydown = event => {
  if (canvas.classList.contains('zoomed')) return
  if (event.key === 'ArrowLeft') showImage(current - 1)
  if (event.key === 'ArrowRight') showImage(current + 1)
}
zoom.onclick = () => {
  const expanded = canvas.classList.toggle('zoomed')
  zoom.setAttribute('aria-pressed', expanded)
  if (expanded) canvas.focus()
}

function revealTesting() {
  if (location.hash === '#testing') document.querySelector('#testing').open = true
}
document.querySelector('.status a').onclick = () => { document.querySelector('#testing').open = true }
window.addEventListener('hashchange', revealTesting)
revealTesting()

const copyLabel = copy.querySelector('span')
let resetCopy
copy.onclick = async () => {
  const code = saved.querySelector('code')
  try {
    await navigator.clipboard.writeText(code.textContent)
    copyLabel.textContent = 'Copied'
  } catch {
    window.getSelection().selectAllChildren(code)
    copyLabel.textContent = 'Use device copy'
  }
  clearTimeout(resetCopy)
  resetCopy = setTimeout(() => copyLabel.textContent = 'Copy', 3000)
}
