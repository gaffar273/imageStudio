import { createRoot } from 'react-dom/client'
import { Download, FolderOpen, GraduationCap, Pencil } from 'lucide-react'
import { LandingHero, LabsFooter } from './Labs'
import { Button, Em } from './components/ui'
import { rillboardAndroidVersion, rillboardDownloads, rillboardRepository, rillboardVersion } from './products'
import './rillboard.css'

const features = [
  { Icon: Pencil, title: 'Draw and diagram', detail: 'Write with a pen or mouse and build diagrams with shapes, arrows, and blank graph paper.' },
  { Icon: FolderOpen, title: 'Keep editable boards', detail: 'Organize boards into folders on your device. Export a drawing as PNG, SVG, or PDF when you need to share it.' },
  { Icon: GraduationCap, title: 'Work through lessons', detail: 'Live teaching is available only on Windows. On Android, open a saved lesson to review its steps and captions offline.' },
]

function Rillboard() {
  return <>
    <a className="page-skip" href="#main">Skip to content</a>
    <main id="main" className="rillboard-page">
      <LandingHero
        label={<><img className="rillboard-mark" src="/rillboard-icon.svg" alt="" width="44" height="44" /> Rillboard</>}
        title="Sketch ideas."
        accent="Work them out."
        lead="Draw, annotate PDFs and explore graphs and calculus offline on Windows, Linux and Android."
        actions={<>
          <Button variant="primary" size="lg" href={rillboardDownloads.setup} download><Download size={18} aria-hidden="true" /> Download for Windows</Button>
          <Button size="lg" href={rillboardDownloads.android} download>Download for Android (.apk)</Button>
          <Button size="lg" href={rillboardDownloads.deb} download>Download for Ubuntu / Debian (.deb)</Button>
          <Button size="lg" href={rillboardDownloads.zip} download>Windows ZIP</Button>
          <Button size="lg" href={rillboardDownloads.standalone} download>Standalone EXE</Button>
          <Button size="lg" href={rillboardDownloads.portable} download>Portable Linux archive</Button>
        </>}
        note={<><a href="#release-notes">Desktop {rillboardVersion}</a> · <a href="#android">Android {rillboardAndroidVersion}</a> · <a href="#guide">Setup guide</a></>}
      >
        <figure id="workspace" className="rillboard-preview">
          <img
            src="/media/rillboard-workspace.png"
            width="1280"
            height="820"
            alt="Rillboard’s Windows workspace, with drawing tools above the canvas and shortcuts to start drawing or open a board"
          />
        </figure>
      </LandingHero>

      <section id="android" className="landing-section" aria-labelledby="android-title">
        <div className="section-head">
          <h2 id="android-title">Rillboard for <Em>Android.</Em></h2>
          <p>In Android {rillboardAndroidVersion}, tap <strong>More tools (+)</strong> to plot functions, explore calculus or open the symbolic calculator. Select a drawing to rotate it, reorder layers or change its style.</p>
          <p>Import PDF pages, Word documents or PowerPoint slides. Present with a laser pointer and restore earlier work from version history.</p>
          <p><a className="rillboard-install-link" href={rillboardDownloads.android} download>Download Android {rillboardAndroidVersion} (.apk)</a> · <a className="rillboard-install-link" href="#install-android">Installation guide</a></p>
        </div>
        <div className="rillboard-android-previews">
          <img src="/media/rillboard-android-phone.png" width="800" height="1680" loading="lazy"
            alt="Rillboard on an Android phone plotting sin(x) and x on the same axes" />
          <img src="/media/rillboard-android-tablet.png" width="1200" height="850" loading="lazy"
            alt="Rillboard’s editable Project canvas template with a docked toolbar on an Android tablet" />
        </div>
      </section>

      <section id="release-notes" className="landing-section" aria-labelledby="release-title">
        <div className="section-head">
          <h2 id="release-title">What’s new in desktop <Em>{rillboardVersion}</Em></h2>
          <p><time dateTime="2026-12-28">December 28, 2026</time></p>
        </div>
        <div className="rillboard-guide">
          <article>
            <h3>Smooth wheel scrolling</h3>
            <p>Scrolling the board with a mouse wheel now glides instead of jumping. It follows the refresh rate of your screen, so a 120, 144 or 165 Hz display shows the difference, and there is nothing to set up.</p>
          </article>
          <article>
            <h3>Precise when you need it</h3>
            <p>Touchpad scrolling still responds immediately, and pressing the pen or mouse on the board stops the glide so your stroke lands where you draw it. If you turn off animation effects in Windows, the wheel moves the board in single steps.</p>
          </article>
          <article>
            <h3>Safer saving and easier editing</h3>
            <p>Added in 2.4.1: opening a file or resetting the canvas first keeps your drawing in <strong>Version history</strong>, the object eraser catches every line it crosses, <kbd>Esc</kbd> keeps the text you typed, and undo is much faster on large boards.</p>
          </article>
          <article>
            <h3>Earlier in 2.4</h3>
            <p>The <strong>Midnight grid</strong> background, imports of whole PDFs or any page range, boards with more than 2,000 objects, and a repaired <strong>.deb</strong> installer for Ubuntu and Debian.</p>
          </article>
        </div>
        <p className="rillboard-links">Desktop ink tools require Windows. Graphing, symbolic calculations and PDF and Word imports are also available on Android.</p>
      </section>

      <section id="graph-studio" className="landing-section" aria-labelledby="graph-studio-title">
        <div className="section-head">
          <h2 id="graph-studio-title">Inside <Em>Graph Studio.</Em></h2>
          <p>On desktop, open <strong>ƒ(x)</strong> from the board toolbar. Type <kbd>pi</kbd> for π, <kbd>x^4</kbd> for x⁴, or <kbd>int</kbd> for an integral with editable bounds. Use the keyboard icon beside an expression to enter symbols in Graph or Calculate.</p>
        </div>
        <div className="rillboard-math-grid">
          <figure className="rillboard-math-card">
            <img src="/media/rillboard-graph-studio.webp" width="1174" height="727" loading="lazy"
              alt="Graph Studio showing a shaded semicircle, the solid formed by rotating it, and its calculated volume" />
            <figcaption>
              <h3>Graph and explore</h3>
              <p>Compare functions, implicit equations, parametric curves, and polar plots. Find tangent slopes, shade the area between curves, or visualize rotation about the x-axis. Insert the result on your board.</p>
            </figcaption>
          </figure>
          <figure className="rillboard-math-card">
            <img src="/media/rillboard-symbolic-calculator.webp" width="1174" height="727" loading="lazy"
              alt="The Calculate tab displaying the symbolic partial derivative of x squared y plus sine of x" />
            <figcaption>
              <h3>Calculate symbolically</h3>
              <p>Solve equations, simplify expressions, and work with derivatives, integrals, limits, finite sums, and matrices. Plot supported one-variable results from the Calculate tab.</p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="landing-section rillboard-board-tools" aria-labelledby="features-title">
        <div className="section-head"><h2 id="features-title">Tools for <Em>the whole board.</Em></h2></div>
        <div className="feature-grid">
          {features.map(({ Icon, title, detail }) => <article key={title}>
            <span className="feature-icon"><Icon aria-hidden="true" /></span>
            <h3>{title}</h3><p>{detail}</p>
          </article>)}
        </div>
      </section>

      <section id="guide" className="tinted-section" aria-labelledby="guide-title">
        <div className="landing-section">
          <div className="section-head"><h2 id="guide-title">Set up <Em>Rillboard.</Em></h2></div>
          <div className="rillboard-guide">
            <article>
              <h3>Install on Windows</h3>
              <p>Run <a href={rillboardDownloads.setup} download><strong>Rillboard-Setup.exe</strong></a> and follow the wizard. It adds Rillboard to the Start menu and, if you choose, the desktop. To use Rillboard without installing, download the <a href={rillboardDownloads.standalone} download>standalone EXE</a> and open it directly. The <a href={rillboardDownloads.zip} download>ZIP package</a> holds the app with the Live teaching files: extract it and run <strong>Install Drawing.cmd</strong>.</p>
              <p>Windows may show <strong>Windows protected your PC</strong> for a new download. Choose <strong>More info</strong>, then <strong>Run anyway</strong>.</p>
              <p>Requires 64-bit Windows 10 or 11, .NET Framework 4.8, and the Microsoft Edge WebView2 Runtime.</p>
            </article>
            <article>
              <h3>Install on Linux</h3>
              <p>On Ubuntu, Debian or Mint, open the <a href={rillboardDownloads.deb} download>.deb installer</a> with your software installer, choose <strong>Install</strong>, then open Rillboard from Applications.</p>
              <p>Other desktops: extract the <a href={rillboardDownloads.portable} download>portable archive</a> and run <code>sh rillboard/linux/install.sh</code>. Linux requires Python 3 and a desktop browser.</p>
            </article>
            <article id="install-android">
              <h3>Install on Android</h3>
              <a href={rillboardDownloads.android} download>Download Rillboard {rillboardAndroidVersion} (.apk)</a>
              <p>Open the APK on your phone or tablet and follow the installation prompts. If Android asks, allow your browser or file manager to install apps from this source.</p>
              <p>Requires Android 8.0 or later. To keep your boards, install the update over the current app.</p>
            </article>
            <article>
              <h3>Connect live teaching on Windows only</h3>
              <p>With Node.js 18 or later installed, open <strong>Settings</strong> in Rillboard. Under <strong>Add-ons</strong>, choose <strong>Add teaching</strong>, then <strong>Set up</strong> to connect your assistant.</p>
              <a href={rillboardRepository + '/blob/main/TEACHER.md'}>Read the teaching guide</a>
            </article>
          </div>
          <div className="rillboard-links">
            <a href={rillboardRepository}>Source on GitHub</a>
            <a href={rillboardRepository + '/releases'}>GitHub releases</a>
            <a href={rillboardRepository + '/issues'}>Report an issue</a>
            <a href="/rillboard/privacy">Privacy</a>
          </div>
        </div>
      </section>
    </main>
    <LabsFooter />
  </>
}

createRoot(document.getElementById('root')!).render(<Rillboard />)
