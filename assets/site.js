const menu = document.querySelector('#menu')
const nav = document.querySelector('nav')
function toggle(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
}
menu.addEventListener('click', () => toggle(!nav.classList.contains('open')))
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggle(false)
    menu.focus()
  }
})

const filters = document.querySelector('.filters')
if (filters) {
  const cards = [...document.querySelectorAll('[data-category]')]
  const links = [...filters.querySelectorAll('a')]
  function filter() {
    const selected = links.find(link => link.hash === location.hash) || links[0]
    for (const link of links) link.setAttribute('aria-current', String(link === selected))
    for (const card of cards) {
      card.hidden = selected !== links[0] && '#' + card.dataset.category !== selected.hash
    }
    document.querySelector('#empty').hidden = cards.some(card => !card.hidden)
  }
  window.addEventListener('hashchange', filter)
  filter()
}
