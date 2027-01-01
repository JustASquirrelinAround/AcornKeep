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
const actions = demo.querySelector('.demo-actions')
const advance = demo.querySelector('.advance')
const back = demo.querySelector('.back')
const save = demo.querySelector('.save')
const edit = demo.querySelector('.edit')
actions.hidden = edit.hidden = false
let named = false

function suggestTitle() {
  const text = purpose.value.trim()
  if (!named) title.value = text.charAt(0).toUpperCase() + text.slice(1)
}
function showName(active) {
  demo.querySelector('.sentence').hidden = active
  demo.querySelector('.naming').hidden = !active
  advance.hidden = active
  back.hidden = !active
  save.classList.toggle('next-action', active)
  if (active) {
    suggestTitle()
    title.select()
  } else purpose.focus()
}
function valid(field) {
  field.setCustomValidity(field.value.trim() ? '' : 'Enter a value to continue.')
  return field.reportValidity()
}
function renderSaved(name) {
  saved.querySelector('h2').textContent = name
  const description = saved.querySelector('.purpose')
  description.textContent = purpose.value
  description.hidden = name.toLowerCase() === purpose.value.trim().toLowerCase()
  saved.querySelector('code').textContent = command.value
  saved.querySelector('.check').hidden = !check.value.trim()
  saved.querySelector('.check p').textContent = check.value
}
title.oninput = () => { named = true }
let customCheck = false
check.oninput = () => { customCheck = true }
command.oninput = () => {
  if (!customCheck) check.value = command.value === command.defaultValue ? check.defaultValue : ''
}
advance.onclick = () => {
  if (valid(purpose) && valid(command)) showName(true)
}
back.onclick = () => showName(false)
save.onclick = () => {
  if (!back.hidden && !valid(title)) return
  if (back.hidden && (!valid(purpose) || !valid(command))) return
  suggestTitle()
  if (!title.value.trim()) return showName(true)
  renderSaved(title.value.trim())
  selectEntry(1)
  saved.focus()
}
edit.onclick = () => {
  selectEntry(0)
  showName(false)
}
demo.querySelector('.reset').onclick = () => {
  for (const field of [title, purpose, command, check]) {
    field.value = field.defaultValue
    field.setCustomValidity('')
  }
  named = customCheck = false
  suggestTitle()
  renderSaved(title.value)
  showName(false)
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

for (const code of document.querySelectorAll('pre code')) {
  const copy = document.createElement('button')
  copy.textContent = 'Copy'
  copy.setAttribute('aria-live', 'polite')
  let reset
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(code.textContent)
      copy.textContent = 'Copied'
    } catch {
      window.getSelection().selectAllChildren(code)
      copy.textContent = 'Use device copy'
    }
    clearTimeout(reset)
    reset = setTimeout(() => copy.textContent = 'Copy', 3000)
  }
  code.parentNode.append(copy)
}
