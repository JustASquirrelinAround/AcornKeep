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

const choices = document.querySelector('.choices')
const sections = document.querySelectorAll('.example section')
sections.forEach((section, index) => {
  const button = document.createElement('button')
  const heading = section.querySelector('h3')
  button.textContent = heading.textContent
  heading.hidden = true
  button.onclick = () => {
    sections.forEach((item, i) => {
      item.hidden = i !== index
      choices.children[i].setAttribute('aria-pressed', i === index)
    })
  }
  choices.append(button)
})
choices.firstElementChild.click()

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
