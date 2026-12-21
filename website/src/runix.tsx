import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Activity, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown, ChevronRight, Copy,
  Database, GitPullRequest, Globe, LayoutDashboard, Maximize2, Menu, RotateCcw,
  Server, Terminal, Users, X, Play, Volume2, VolumeX,
} from 'lucide-react'
import { products } from './products'
import './index.css'
import './runix.css'

const repo = products.find(product => product.slug === 'runix')!.repository
const docs = '/product/runix/docs/'
const media = '/media/runix/'
const screens = [
  { name: 'Overview', Icon: LayoutDashboard, text: 'Check deployment activity and see which projects are live, sleeping or inactive.' },
  { name: 'Deployments', Icon: Activity, text: 'Filter builds by project, commit or status to find a specific release.' },
  { name: 'Databases', Icon: Database, text: 'Choose an engine, link a project and schedule backups to a folder or S3.' },
  { name: 'Servers', Icon: Server, text: 'Run projects locally or connect a Linux server over SSH.' },
]
const stack = [
  ['Node.js', 'nodejs', 'deploy/node'],
  ['Next.js', 'nextjs', 'deploy/node'],
  ['Python', 'python', 'deploy/python'],
  ['Go', 'go', 'deploy/builds'],
  ['Docker', 'docker', 'deploy/compose'],
]
const features = [
  { Icon: GitPullRequest, title: 'Preview a pull request', text: 'Connect GitHub to deploy on push. Give each pull request from your repository its own URL until it closes.', path: 'deploy/github' },
  { Icon: Globe, title: 'Share a local app', text: 'Send someone a temporary HTTPS link, even without a domain. Stop sharing from the dashboard when the demo ends.', path: 'start/share' },
  { Icon: RotateCcw, title: 'Roll back a release', text: 'Runix checks that a new app starts before switching traffic. If a change goes wrong, switch back to a saved build.', path: 'deploy/builds' },
  { Icon: Database, title: 'Keep data close', text: 'Run PostgreSQL, MySQL, MariaDB, Redis or MongoDB. Link a project to pass it the connection URL automatically.', path: 'databases' },
  { Icon: Server, title: 'Add another server', text: 'Connect a Linux host over SSH. Choose the machine for each new project and check disk space from the dashboard.', path: 'start/ssh' },
  { Icon: Users, title: 'Work as a team', text: 'Share specific projects and decide who can change settings, deploy code or view status and metrics.', path: 'accounts' },
]
const questions = [
  ['Do I need a VPS?', 'You can start on a laptop with Docker and Compose. Keep it awake while others use your app. A VPS is a better fit if the app needs to stay online when you close your laptop.', 'start/vps'],
  ['Can I deploy without GitHub?', 'Yes. Install the Runix CLI from your dashboard, sign in and run runix deploy from your project folder. You can also paste a public Git repository URL in New project.', 'deploy/cli'],
  ['Can I use my own domain?', 'Yes. Use a domain on a public server with automatic HTTPS, or connect a Cloudflare Tunnel when hosting behind a router.', 'domains'],
  ['How do I deploy a monorepo?', 'Create a project for each app. Set its root directory and watch paths so changes to a shared package can trigger the right builds.', 'deploy/monorepo'],
  ['What happens to my data when I update Runix?', 'The Compose launcher reuses your existing volumes. Back up the Runix database and your application data separately before making changes.', 'compose'],
  ['Can I use Runix for my business?', 'Runix is source-available for education. You can read the code, study it and run unmodified copies to learn. Modifying, selling or using it commercially needs written permission from the author.', repo + '/blob/main/LICENSE'],
]

function Brand() {
  return <a className="rx-brand" href="#top"><img src="/runix-icon.svg" alt="" width="40" height="40" />Runix</a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  return <header className="rx-header" onKeyDown={e => {
    if (e.key === 'Escape') { setOpen(false); trigger.current?.focus() }
  }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
    onClick={e => { if ((e.target as Element).closest('a')) setOpen(false) }}>
    <div className="rx-wrap">
      <Brand />
      <nav id="rx-links" aria-label="Runix" className={open ? 'is-open' : ''}>
        <a href="#tour">Product tour</a><a href="#features">Features</a>
        <a href="#guide">Installation</a><a href="#faq">FAQ</a>
        <a href={docs}>Docs</a>
      </nav>
      <a className="rx-git" href={repo}><img src={media + 'github.svg'} alt="" /> GitHub</a>
      <button ref={trigger} aria-label="Navigation" aria-expanded={open} aria-controls="rx-links"
        className="rx-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>
}

function Tour() {
  const [index, select] = useState(0)
  const screen = screens[index]
  const dialog = useRef<HTMLDialogElement>(null)
  const src = media + screen.name.toLowerCase() + '.png'
  const controls = <div className="rx-switch" role="group" aria-label="Dashboard views">
    {screens.map(({ name, Icon }, i) => <button key={name} aria-pressed={i === index} onClick={() => select(i)}>
      <Icon />{name}</button>)}
  </div>
  return <figure className="rx-tour rx-wrap" id="tour">
    <button className="rx-frame" aria-label="Enlarge dashboard preview" onClick={() => dialog.current?.showModal()}>
      <img src={src} alt={'Runix ' + screen.name + ' with example projects'} width="1800" height="1050" fetchPriority="high" />
      <span><Maximize2 /></span>
    </button>
    <figcaption>{controls}<p aria-live="polite">{screen.text}</p></figcaption>
    <dialog ref={dialog} aria-label="Runix dashboard preview" onClick={e => {
      if (e.target === e.currentTarget) dialog.current?.close()
    }}>
      <div><button className="rx-close" aria-label="Close preview" onClick={() => dialog.current?.close()}><X /></button>
        <div className="rx-full" tabIndex={0} aria-label="Scrollable screenshot" role="region"><img src={src} alt={screen.text} /></div>
        {controls}
      </div>
    </dialog>
  </figure>
}

function Install() {
  const [windows, setWindows] = useState(/Windows/i.test(navigator.userAgent))
  const [result, setResult] = useState('')
  const commands = ['git clone ' + repo + '.git', 'cd runix', windows ? '.\\install.ps1' : 'sh install.sh']
  useEffect(() => {
    const timer = setTimeout(() => setResult(''), 3000)
    return () => clearTimeout(timer)
  }, [result])
  async function copy() {
    try {
      await navigator.clipboard.writeText(commands.join('\n'))
      setResult('Copied')
    } catch { setResult('Select the commands below to copy manually.') }
  }
  return <section id="guide" className="rx-section rx-split rx-wrap">
    <div>
      <span className="rx-label">Installation</span>
      <h2>Start on your machine.</h2>
      <p>Install Git and start Docker with Compose and Linux containers. Run the commands in a terminal on the host.</p>
      <p>Open the dashboard URL printed by the installer, create the first admin account, then choose <strong>New project</strong> to import a repository.</p>
      <a href={docs + 'start/vps/'}>Setting up a VPS? <ArrowRight /></a>
    </div>
    <div>
      <div className="rx-terminal">
        <div className="rx-bar" role="group" aria-label="Installation platform">
          <button aria-pressed={!windows} onClick={() => { setWindows(false); setResult('') }}>Linux / macOS</button>
          <button aria-pressed={windows} onClick={() => { setWindows(true); setResult('') }}>Windows</button>
          <button onClick={copy} aria-label="Copy commands" title="Copy commands">{result === 'Copied' ? <Check /> : <Copy />}</button>
        </div>
        <div className="rx-code">{commands.map(line => <code key={line}>{line}</code>)}</div>
        <div className="rx-shell"><Terminal />{windows ? 'PowerShell' : 'Shell'} <span role="status">{result}</span></div>
      </div>
      <small>Runix has access to the Docker socket. Only deploy code you trust. <a href={docs + 'compose/'}>Full install guide <ArrowRight /></a></small>
    </div>
  </section>
}

function Film() {
  const video = useRef<HTMLVideoElement>(null)
  const [music, setMusic] = useState(false)
  const resume = useRef<{ time: number, playing: boolean } | null>(null)
  function switchVersion(withMusic: boolean) {
    const player = video.current!
    if (music === withMusic) return
    resume.current = { time: player.ended ? 0 : player.currentTime, playing: !player.paused }
    setMusic(withMusic)
  }
  useLayoutEffect(() => {
    if (!resume.current) return
    const player = video.current!
    player.currentTime = resume.current.time
    if (resume.current.playing) void player.play().catch(() => {})
    resume.current = null
  }, [music])
  return <section id="video" className="rx-section rx-wrap rx-split rx-film" aria-labelledby="film-title">
    <div>
      <span className="rx-label">Runix in 15 seconds</span>
      <h2 id="film-title">From code to a live app.</h2>
      <p>See how Runix turns a laptop or VPS into a place to build, deploy and host your apps.</p>
      <div className="rx-switch" role="group" aria-label="Video version">
        <button aria-pressed={!music} onClick={() => switchVersion(false)}><VolumeX /> Silent · 720p</button>
        <button aria-pressed={music} onClick={() => switchVersion(true)}><Volume2 /> Music · 900p</button>
      </div>
    </div>
    <video ref={video} controls playsInline preload="none" poster={media + 'Runix-Motion-v7-60fps.webp'}
      width="1600" height="900" aria-label="Runix introduction" src={media + (music ? 'Runix-Motion-v7-60fps.mp4' : 'Runix-Motion-v7-60fps-Web.mp4')}>
      <a href={media + 'Runix-Motion-v7-60fps-Web.mp4'}>Watch the introduction</a>
    </video>
  </section>
}

function Runix() {
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [])
  return <>
    <a href="#main" className="rx-skip">Skip to content</a>
    <Header />
    <main id="main">
      <section className="rx-hero">
        <div className="rx-intro rx-wrap">
          <a className="rx-news" href={docs + 'start/share/'}><b>Runix v5</b> Public links without a domain <ChevronRight /></a>
          <h1>Your code. <span>Your server.</span></h1>
          <p>Deploy apps from Git or a local folder, manage databases, and share live URLs from your own laptop or VPS.</p>
          <div className="rx-actions">
            <a className="rx-primary" href="#guide">Get started <ArrowRight /></a>
            <a className="rx-secondary" href={docs}><BookOpen /> Read the docs</a>
          </div>
          <a href="#video" className="rx-play" onClick={() => {
            const video = document.querySelector<HTMLVideoElement>('#video video')
            if (video) void video.play().catch(() => {})
          }}><Play fill="currentColor" /> Watch the film <span>0:15</span></a>
        </div>
        <Tour />
      </section>
      <div className="rx-stack rx-wrap">
        {stack.map(([name, icon, path]) =>
          <a key={icon} href={docs + path + '/'}>
            <img src={media + icon + '.svg'} alt="" loading="lazy" />{name}</a>)}
      </div>
      <Film />
      <section id="features" className="rx-section rx-wrap">
        <span className="rx-label">Features</span>
        <h2>From the first push to production.</h2>
        <div className="rx-grid">{features.map(({ title, text, Icon, path }) =>
          <a href={docs + path + '/'} key={title}><Icon /><ArrowRight /><h3>{title}</h3><p>{text}</p></a>)}</div>
      </section>
      <Install />
      <section id="faq" className="rx-section rx-split rx-wrap">
        <div><span className="rx-label">FAQ</span><h2>Common questions</h2>
          <a href={repo + '/issues'}>Ask on GitHub <ArrowUpRight /></a></div>
        <div>{questions.map(([title, text, path]) => <details key={title}>
          <summary>{title}<ChevronDown /></summary><p>{text} {path.startsWith('https:')
            ? <a href={path}>Read the license <ArrowUpRight /></a>
            : <a href={docs + path + '/'}>Read the guide <ArrowRight /></a>}</p>
        </details>)}</div>
      </section>
    </main>
    <footer className="rx-wrap rx-footer">
      <Brand /><a href={docs}>Documentation</a><a href="/">AGS Labs</a><a href="/#products">All products</a>
      <a href={repo}>GitHub</a><a href={repo + '/blob/main/LICENSE'}>License</a><a href="/support/">Support</a><a href="#guide">Install Runix <ArrowRight /></a>
    </footer>
  </>
}

createRoot(document.getElementById('root')!).render(<Runix />)
