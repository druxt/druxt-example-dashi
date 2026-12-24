// Points git at the committed hooks in .githooks/, when the tools are
// installed. `core.hooksPath` is a setting of each clone, not something the
// repository carries, so without this a clone has the hooks on disk and none
// of them running.
//
// A clone that already runs hooks keeps them, whether git finds them in its own
// directory or by a setting of the clone or the machine.
//
// Quiet on failure: a CI install runs this too, in a container that will
// never make a commit, and an install from a copy with no git has no hooks to
// enable.
import { execFileSync } from 'node:child_process'
import { readdirSync } from 'node:fs'

const git = (...args) => execFileSync('git', args, { stdio: ['ignore', 'pipe', 'ignore'] })

try {
  git('rev-parse', '--git-dir')
} catch {
  process.exit(0)
}

let current = ''
try {
  current = String(git('config', 'core.hooksPath')).trim()
} catch {
  // Git answers a setting nobody made with a failure. Its own directory is
  // then the one in use, where the samples it comes with do nothing.
  try {
    const own = String(git('rev-parse', '--git-path', 'hooks')).trim()
    if (readdirSync(own).some((file) => !file.endsWith('.sample'))) current = own
  } catch {
    // No directory, so no hooks.
  }
}
if (current && current !== '.githooks') {
  console.warn(`Git already runs hooks from ${current}, so they stay.`)
  console.warn("For this repository's: git config core.hooksPath .githooks")
  process.exit(0)
}

try {
  git('config', 'core.hooksPath', '.githooks')
  console.log('Git hooks enabled from .githooks/')
} catch (error) {
  console.warn(`Could not enable the git hooks: ${error.message}`)
  console.warn('Run `npm run hooks:install` by hand before you commit.')
}
