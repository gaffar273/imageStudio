// Run manually against a trusted local checkout. Builds use the checked-in snapshot.
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

if (!process.argv[2]) throw new Error('Pass the path to a Runix checkout')
const root = resolve(process.argv[2])
const output = fileURLToPath(new URL('../content/runix/', import.meta.url))
function copy(from, to) {
  const target = join(output, to)
  mkdirSync(dirname(target), { recursive: true })
  copyFileSync(join(root, from), target)
}
// Planning notes in docs/roadmap are for the repository, not the site.
for (const path of readdirSync(join(root, 'docs'), { recursive: true })) {
  if (path.endsWith('.md') && !path.startsWith('roadmap')) copy(join('docs', path), path)
}
copy('infra/cicd.md', 'cicd.md')
copy('infra/docker/runix.env.example', 'runix.env.example')
