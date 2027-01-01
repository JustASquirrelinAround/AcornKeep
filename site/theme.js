const preference = matchMedia('(prefers-color-scheme: dark)')
let theme
try { theme = localStorage.getItem('acornkeep.site.theme') } catch {}
function applyTheme() {
  document.documentElement.dataset.theme = theme || (preference.matches ? 'dark' : 'light')
  document.querySelector('.theme')?.setAttribute('aria-pressed', document.documentElement.dataset.theme === 'dark')
}
applyTheme()
preference.addEventListener('change', applyTheme)
document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.theme')
  button.hidden = false
  applyTheme()
  button.onclick = () => {
    theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    applyTheme()
    try { localStorage.setItem('acornkeep.site.theme', theme) } catch {}
  }
})
