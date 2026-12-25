import { readFileSync, mkdirSync, writeFileSync, existsSync, copyFileSync } from 'node:fs'
import { posix } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { ArrowLeft, ArrowRight, BookOpen, Box, Check, ChevronRight, Copy, Database, Globe, Link,
  Menu, Moon, Rocket, Search, Server, Sun, Terminal, X, type LucideIcon } from 'lucide-react'
import { Marked } from 'marked'

// Render the trusted local snapshot at build time. The browser only needs JS for
// search, copy actions, the theme switch and progressive navigation enhancements.
const base = '/product/runix/docs/'
const content = 'content/runix/'
const destination = base.slice(1)
const url = (path: string) => base + (path ? path + '/' : '')
const icon = (component: LucideIcon) => renderToStaticMarkup(createElement(component, { size: 16, 'aria-hidden': true }))
const escape = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/&(?:amp|lt|gt|quot|#39);/g, ' ').replace(/\s+/g, ' ').trim()
const groups: [string, LucideIcon, [string, string][]][] = [
  ['Get started', Rocket, [['', 'Quickstart'], ['compose', 'Install and update'], ['concepts', 'Core concepts']]],
  ['Deploy an app', Box, [
    ['deploy/cli', 'Runix CLI'], ['deploy/github', 'GitHub and previews'], ['deploy/node', 'Node.js and Next.js'],
    ['deploy/python', 'Python'], ['deploy/static', 'Static sites'], ['deploy/compose', 'Compose and one-click apps'],
    ['deploy/monorepo', 'Monorepos'], ['deploy/builds', 'Builds and rollbacks'],
  ]],
  ['Networking', Globe, [
    ['start/lan', 'Local network'], ['start/share', 'Temporary public links'], ['domains', 'Custom domains'],
    ['start/cloudflare', 'Cloudflare Tunnel'], ['start/funnel', 'Tailscale Funnel'], ['start/vps', 'VPS and HTTPS'],
  ]],
  ['Manage Runix', Server, [
    ['databases', 'Databases and backups'], ['accounts', 'Accounts and teams'], ['start/ssh', 'SSH servers'],
    ['logs', 'Logs and hardware usage'], ['troubleshooting', 'Troubleshooting'],
  ]],
  ['Reference', BookOpen, [
    ['architecture', 'Architecture'], ['host-install', 'Native host install'], ['development', 'Local development'], ['cicd', 'Runix CI/CD'],
  ]],
]
const pages = groups.flatMap(([group, , items]) => items.map(([path, label]) => ({ group, path, label })))
const guides = new Set(pages.map(page => page.path))

function localLink(path: string, href: string) {
  if (/^https?:\/\//i.test(href) || href.startsWith('#')) return href
  if (href.endsWith('runix.env.example')) return '/runix.env.example'
  const [file, hash] = href.split('#')
  const slug = file.endsWith('README.md') ? '' : posix.join(posix.dirname(path || 'index'), file).replace(/\.md$/, '')
  if (!guides.has(slug)) throw new Error('Unknown guide link in ' + path + ' → ' + href)
  return url(slug) + (hash ? '#' + hash : '')
}

function sectioned(path: string, input: string) {
  // Promote the existing bold topic labels in long guides to linkable sections.
  let md = input.replace(/\r\n/g, '\n').replace(/^\[Runix guides\]\(.+\)$/gm, '')
  if (path === 'deploy/builds' || path === 'databases') {
    md = md.replace(/^(?:- )?\*\*([^*]+)\.\*\* /gm, '\n## $1\n\n')
  }
  if (path === 'databases') {
    md = md.replace('Select an engine', '\n\n## Create a database\n\nSelect an engine')
      .replace('In **Maintenance**', '\n\n## Restart or delete\n\nIn **Maintenance**')
  }
  if (path === 'domains') {
    md = md.replace('Caddy obtains', '\n\n## HTTPS and DNS\n\nCaddy obtains')
      .replace('Domains added by an account', '\n\n## Verify ownership\n\nDomains added by an account')
      .replace('Select **Edit domain**', '\n\n## Redirect www\n\nSelect **Edit domain**')
  }
  return md
}

function renderArticle(path: string) {
  const headings: { id: string, label: string, depth: number }[] = []
  const md = sectioned(path, readFileSync(content + (path || 'index') + '.md', 'utf8'))
  const title = md.match(/^# (.+)/m)?.[1] ?? path
  const renderer = new Marked({ renderer: {
    heading({ depth, tokens }) {
      const html = this.parser.parseInline(tokens)
      if (depth === 1) return '<h1>' + html + '</h1>'
      const label = text(html)
      const id = label.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-')
      headings.push({ id, label, depth })
      return '<h' + depth + ' id="' + id + '">' + html + '<a class="hash" href="#' + id + '" aria-label="Link to ' + escape(label) + '">' + icon(Link) + '</a></h' + depth + '>'
    },
    link({ tokens, href }) {
      return '<a href="' + escape(localLink(path, href)) + '">' + this.parser.parseInline(tokens) + '</a>'
    },
    html({ text: raw }) { return escape(raw) },
    code({ text: code, lang }) {
      const name = lang === 'sh' ? 'Shell' : lang === 'powershell' ? 'PowerShell' : (lang || 'Code').toUpperCase()
      const block = '<div class="snippet" data-lang="' + escape(lang || '') + '"><div>' + icon(Terminal) + escape(name) +
        '<button data-copy aria-label="Copy code">' + icon(Copy) + icon(Check) + '<span>Copy</span></button></div><pre tabindex="0"><code>' +
        escape(code) + '</code></pre></div>'
      if (lang !== 'mermaid') return block
      const flow = code.startsWith('flowchart')
        ? ['Browser', 'Caddy', 'Runix proxy', 'App or static files']
        : ['CLI or GitHub', 'API', 'Redis queue', 'Worker', 'Health check', 'Activate']
      const steps = flow.map(step => '<span>' + step + '</span>').join(icon(ArrowRight))
      return '<div class="flow">' + steps + '</div><details><summary>View complete Mermaid source</summary>' + block + '</details>'
    },
  } })
  const html = renderer.parse(md, { async: false }).replace(/<table>[\s\S]*?<\/table>/g,
    table => '<div class="scroll-table" tabindex="0">' + table + '</div>')
  return { title, html, headings }
}

const shortcuts = [
  ['deploy/cli', Terminal, 'Deploy a folder', 'Upload with the CLI'],
  ['start/share', Globe, 'Share an app', 'Get a temporary URL'],
  ['databases', Database, 'Add a database', 'Connect your project'],
] as const
const cards = '<div class="shortcuts">' + shortcuts.map(([path, symbol, title, hint]) =>
  '<a href="' + url(path) + '">' + icon(symbol) + icon(ArrowRight) + '<b>' + title + '</b><span>' + hint + '</span></a>').join('') + '</div>'

function navigation(current: string) {
  return groups.map(([name, symbol, items]) => '<section><h2>' + icon(symbol) + name + '</h2>' +
    items.map(([path, title]) => '<a href="' + url(path) + '"' + (path === current ? ' aria-current="page"' : '') + '>' +
      title + '</a>').join('') + '</section>').join('')
}

function pager(index: number) {
  return [-1, 1].map(step => {
    const page = pages[index + step]
    if (!page) return ''
    return '<a rel="' + (step < 0 ? 'prev' : 'next') + '" href="' + url(page.path) + '"><span>' +
      (step < 0 ? icon(ArrowLeft) + ' Previous' : 'Next ' + icon(ArrowRight)) + '</span>' + page.label + '</a>'
  }).join('')
}

function write(path: string, data: string) {
  if (!existsSync(path) || readFileSync(path, 'utf8') !== data) writeFileSync(path, data)
}

export function buildRunixDocs() {
  const index = pages.map(({ group, path, label }, i) => {
    const { title, html, headings } = renderArticle(path)
    const article = path ? html : html.replace('</p>', '</p>' + cards)
    const toc = headings.map(({ id, label, depth }) =>
      '<a class="level-' + depth + '" href="#' + id + '">' + escape(label) + '</a>').join('')
    const canonical = 'https://agslabs.tech' + url(path)
    const folder = destination + path
    mkdirSync(folder, { recursive: true })
    const summary = text(html.match(/<p>([\s\S]*?)<\/p>/)?.[1] || title)
    const description = summary.length <= 160 ? summary : summary.slice(0, 157).replace(/\s+\S*$/, '') + '…'
    const template = readFileSync('scripts/runix-docs.html', 'utf8')
    const slots: Record<string, string> = {
      title: escape(title), description: escape(description), canonical, base, article, group, label,
      menu: navigation(path), pager: pager(i), toc: toc && '<h2>On this page</h2>' + toc,
      menuIcon: icon(Menu), next: icon(ChevronRight), search: icon(Search), sun: icon(Sun), moon: icon(Moon),
      close: icon(X), link: icon(Link),
    }
    write(folder + '/index.html', template.replace(/\{\{(\w+)\}\}/g, (_, key) => slots[key]))
    return { group, label, href: url(path), title, text: text(html), headings }
  })
  write('public/runix-search.json', JSON.stringify(index))
  copyFileSync(content + 'runix.env.example', 'public/runix.env.example')
  return pages.map(({ path }) => url(path).slice(1, -1))
}
