export {}

const one = <T extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<T>(selector)!
const nav = one('#guides')
const toggle = one('#toggle-nav')
const theme = one('#theme')
const dialog = one<HTMLDialogElement>('#search')
const input = one<HTMLInputElement>('#search input')
const matches = one('#search .matches')
const active = one('#guides [aria-current=page]')
if (active.offsetTop > nav.clientHeight - 64) nav.scrollTop = active.offsetTop - 110

function setMenu(open: boolean) {
  toggle.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
  if (open) active.focus()
}
toggle.onclick = () => setMenu(!nav.classList.contains('open'))
document.addEventListener('click', event => {
  if (!(event.target as Element).closest('#guides, #toggle-nav')) setMenu(false)
})
nav.addEventListener('focusout', event => {
  if (event.relatedTarget && !nav.contains(event.relatedTarget as Node) && event.relatedTarget !== toggle) setMenu(false)
})
theme.onclick = () => {
  const root = document.documentElement
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
  try { localStorage.setItem('runix-docs-theme', root.dataset.theme) } catch { /* use the current page */ }
}

async function copy(button: HTMLElement, value: string) {
  if (button.dataset.result) return
  const label = button.querySelector('span')!
  const previous = label.textContent
  button.dataset.result = 'pending'
  try {
    await navigator.clipboard.writeText(value)
    label.textContent = 'Copied'
    button.dataset.result = 'copied'
  } catch {
    label.textContent = 'Copy unavailable'
  }
  setTimeout(() => { label.textContent = previous; delete button.dataset.result }, 1800)
}
one('#copy-page').onclick = () => copy(one('#copy-page'), location.href.split('#')[0])
document.querySelectorAll<HTMLElement>('[data-copy]').forEach(button => {
  button.onclick = () => copy(button, button.closest('.snippet')!.querySelector('code')!.textContent!)
})

// The two commands remain visible as ordinary examples when scripting is off.
if (active.getAttribute('href') === '/product/runix/docs/') {
  const blocks = [...document.querySelectorAll<HTMLElement>('.snippet')]
  const tabs = document.createElement('div')
  tabs.className = 'platforms'
  tabs.setAttribute('role', 'group')
  tabs.setAttribute('aria-label', 'Installation platform')
  blocks[0].before(tabs)
  const choices = blocks.map((_, i) => {
    const button = document.createElement('button')
    button.textContent = i ? 'Windows' : 'Linux / macOS'
    button.onclick = () => select(i)
    tabs.append(button)
    return button
  })
  function select(index: number) {
    choices.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(index === i))
      blocks[i].hidden = index !== i
    })
  }
  select(/Windows/i.test(navigator.userAgent) ? 1 : 0)
}

const sections = [...document.querySelectorAll<HTMLAnchorElement>('aside nav a')]
function highlight() {
  const here = sections.filter(a => document.getElementById(a.hash.slice(1))!.getBoundingClientRect().top <= 125).at(-1)
  for (const link of sections) {
    if (link === here) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
highlight()
window.addEventListener('scroll', highlight, { passive: true })

type Guide = { group: string, label: string, title: string, href: string, text: string, headings: { id: string, label: string }[] }
let index: Guide[] = []
let selected = 0
function move(to: number) {
  const links = [...matches.querySelectorAll('a')]
  if (!links.length) return
  selected = (to + links.length) % links.length
  links.forEach((link, i) => link.classList.toggle('active', selected === i))
  links[selected].scrollIntoView({ block: 'nearest' })
}
function results() {
  const query = input.value.trim().toLowerCase()
  const words = query.split(/\s+/)
  const rows = index.flatMap(page => {
    const label = page.label.toLowerCase()
    const title = page.title.toLowerCase()
    const body = (page.group + ' ' + page.text).toLowerCase()
    const heading = query && page.headings.find(h => h.label.toLowerCase().includes(query))
    if (!words.every(word => label.includes(word) || body.includes(word))) return []
    const score = !query ? 0 : label === query ? 10 : label.includes(query) ? 7 : title.includes(query) ? 5 : heading ? 4 : 1
    return [{ page, heading, score }]
  }).sort((a, b) => b.score - a.score)
  matches.replaceChildren()
  if (!rows.length) matches.textContent = 'No matching guides. Try “deploy”, “DNS” or “backups”.'
  for (const { page, heading } of rows) {
    const link = document.createElement('a')
    link.href = page.href + (heading ? '#' + heading.id : '')
    const group = document.createElement('small')
    group.textContent = page.group
    link.append(group, document.createTextNode(page.label + (heading ? ' › ' + heading.label : '')))
    link.onclick = () => dialog.close()
    matches.append(link)
  }
  move(0)
}
async function search() {
  setMenu(false)
  dialog.showModal()
  input.value = ''
  input.focus()
  if (!index.length) {
    matches.textContent = 'Loading guides…'
    try {
      const response = await fetch('/runix-search.json')
      if (!response.ok) throw new Error('Unavailable')
      index = await response.json()
    } catch {
      matches.textContent = 'Search unavailable. Browse the guides in the navigation menu.'
      return
    }
  }
  results()
}
if (/Mac/.test(navigator.platform)) one('kbd').textContent = '⌘ K'
one('#open-search').onclick = search
one('#search button').onclick = () => dialog.close()
dialog.onclick = event => { if (event.target === dialog) dialog.close() }
input.oninput = results
input.onkeydown = event => {
  if (event.key === 'Enter') matches.querySelector<HTMLAnchorElement>('.active')?.click()
  if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
    event.preventDefault()
    move(selected + (event.key === 'ArrowDown' ? 1 : -1))
  }
}
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    if (dialog.open) dialog.close()
    else void search()
  } else if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    toggle.focus()
  }
})
