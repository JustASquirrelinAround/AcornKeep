const preference = matchMedia('(prefers-color-scheme: dark)')
let theme = 'system'
try {
  const saved = localStorage.getItem('acornkeep.site.theme')
  if (['light', 'dark'].includes(saved)) theme = saved
} catch {}

function applyTheme() {
  const resolved = theme === 'system' ? (preference.matches ? 'dark' : 'light') : theme
  document.documentElement.dataset.theme = resolved
  document.querySelector('meta[name="theme-color"]').content = resolved === 'dark' ? '#291913' : '#46251c'
  const control = document.querySelector('.theme')
  if (!control) return
  control.querySelector('select').value = theme
  control.querySelector('span').textContent = control.querySelector('option:checked').textContent
  control.querySelector('use').setAttribute('href', '#' + {light:'sun', dark:'moon', system:'system'}[theme])
  document.querySelectorAll('.shot').forEach(link => {
    const src = link.getAttribute('href').replace(/(-dark)?\.png$/, resolved === 'dark' ? '-dark.png' : '.png')
    link.href = src
    link.querySelector('img').src = src
  })
}

applyTheme()
preference.addEventListener('change', applyTheme)
document.addEventListener('DOMContentLoaded', () => {
  const control = document.querySelector('.theme')
  control.hidden = false
  applyTheme()
  control.querySelector('select').onchange = event => {
    theme = event.target.value
    try { localStorage.setItem('acornkeep.site.theme', theme) } catch {}
    applyTheme()
  }
})
