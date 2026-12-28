import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import {
  findPrivateRefs,
  lintPrivateRefs,
  main,
  trackedFiles,
} from '../tools/lint-private-refs.mjs'

const hosts = (text) => findPrivateRefs(text).map(({ host }) => host)

describe('findPrivateRefs', () => {
  test.each([
    ['http://forge.local/group/project', 'forge.local'],
    ['https://build.corp/job/1', 'build.corp'],
    ['http://wiki.team.internal', 'wiki.team.internal'],
    ['ssh://git@nas.lan:2222/repo.git', 'nas.lan'],
    ['git@code.home:group/project.git', 'code.home'],
    ['http://10.0.0.12:8080/', '10.0.0.12'],
    ['http://192.168.1.20/', '192.168.1.20'],
    ['http://172.16.4.1/ and http://172.31.255.254/', '172.16.4.1'],
    ['http://[fd12:3456:789a::1]:3000/', 'fd12:3456:789a::1'],
    ['http://[fe80::1]/', 'fe80::1'],
    ['http://[fd00::]/', 'fd00::'],
    ['http://[fe80::]/', 'fe80::'],
    ['HTTPS://forge.local/path', 'forge.local'],
    ['Http://10.0.0.12/', '10.0.0.12'],
    ['http://[::ffff:10.0.0.12]/', '::ffff:10.0.0.12'],
    ['http://[::ffff:a00:c]/', '::ffff:a00:c'],
    ['http://[::FFFF:c0a8:114]/', '::FFFF:c0a8:114'],
    ['http://[0:0:0:0:0:ffff:a00:c]/', '0:0:0:0:0:ffff:a00:c'],
    ['http://[0:0:0:0:0:ffff:10.0.0.12]/', '0:0:0:0:0:ffff:10.0.0.12'],
    ['http://0x0a00000c/', '0x0a00000c'],
    ['http://167772172/', '167772172'],
    ['http://012.0.0.014/', '012.0.0.014'],
    ['http://169.254.1.20/', '169.254.1.20'],
    ['http://forge.home.arpa/', 'forge.home.arpa'],
    ['https://user@example.org@forge.local/project', 'forge.local'],
    ['http://forge%2elocal/', 'forge.local'],
    ['http://%66orge.local/', 'forge.local'],
    ['http://forge\u3002local/', 'forge.local'],
    ['http://10.0.0.12\\@example.org/', '10.0.0.12'],
    ['http://user@example.org@forge.local, and more', 'forge.local'],
    ['http://forge.local?contact=user@example.org', 'forge.local'],
    ['http://127.cms.internal/', '127.cms.internal'],
    ['1http://forge.local/', 'forge.local'],
    ['http://forge.local#user@example.org', 'forge.local'],
  ])('finds the private host in %s', (text, host) => {
    expect(hosts(text)).toContain(host)
  })

  test('finds the host behind a user and a token', () => {
    expect(hosts('https://oauth2:secret@forge.local/group/project.git')).toEqual(['forge.local'])
  })

  test('finds a URL inside another, and each once', () => {
    expect(hosts('https://example.org/?next=http://forge.local/ http://nas.lan')).toEqual([
      'forge.local',
      'nas.lan',
    ])
  })

  test('finds the host when a full stop ends the sentence', () => {
    expect(hosts('See http://forge.local.')).toEqual(['forge.local'])
  })

  test.each([
    'http://localhost:3000/components',
    'http://127.0.0.1:3005/jsonapi',
    'http://[::1]:3000/',
    'http://[::ffff:127.0.0.1]:3000/',
    'http://[::ffff:7f00:1]:3000/',
    'http://[::ffff:b00:1]/',
    'http://[0:0:0:0:0:0:0:1]:3000/',
    'http://[0:0:0:0:0:ffff:7f00:1]:3000/',
    'http://0x7f000001:3000/',
    'http://169.253.1.20/',
    'https://home.arpa.example.org/',
    'https://github.com/druxt/druxt.js',
    'https://druxtjs.org',
    'http://172.32.0.1/',
    'http://11.0.0.1/',
    'A sentence about forge.local with no address.',
    'node:path and data:image/svg+xml;base64,AAAA',
  ])('lets %s through', (text) => {
    expect(hosts(text)).toEqual([])
  })

  test.each(['http://[', 'http://[::ffff:zz]/', 'http://a%zz/'])('%s is no URL', (text) => {
    expect(findPrivateRefs(text)).toEqual([])
  })

  test('gives the line each reference is on', () => {
    expect(findPrivateRefs('one\nhttp://a.local\nthree\nhttp://b.local http://c.local')).toEqual([
      { line: 2, host: 'a.local' },
      { line: 4, host: 'b.local' },
      { line: 4, host: 'c.local' },
    ])
  })
})

test("a git hook's variables do not reach the tests", () => {
  // With GIT_DIR set, the repositories made below would be the one a hook is
  // committing to. tools/jest.setup.cjs takes the variables away.
  expect(Object.keys(process.env).filter((name) => name.startsWith('GIT_'))).toEqual([])
})

describe('in a repository', () => {
  let root
  const git = (...args) => execFileSync('git', ['-C', root, ...args], { stdio: 'pipe' })
  const output = (method) => {
    const lines = []
    const original = console[method]
    console[method] = (line) => lines.push(line)
    return () => {
      console[method] = original
      return lines.join('\n')
    }
  }
  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'demo-private-'))
    git('init', '--quiet')
    writeFileSync(join(root, 'clean.md'), 'See https://druxtjs.org and http://localhost:3000.\n')
    writeFileSync(join(root, 'image.bin'), Buffer.from('http://forge.local\0binary'))
    git('add', '.')
  })
  afterEach(() => rmSync(root, { recursive: true, force: true }))

  test('reads the tracked files', () => {
    writeFileSync(join(root, 'untracked.md'), 'http://forge.local\n')
    expect(trackedFiles(root).sort()).toEqual(['clean.md', 'image.bin'])
  })

  test('passes a repository with no private host, and says so', () => {
    const logged = output('log')
    expect(main(root)).toBe(0)
    expect(logged()).toBe('No private hosts referenced by tracked files.')
  })

  test('passes over files that are not tracked, not text or not there', () => {
    writeFileSync(join(root, 'untracked.md'), 'http://forge.local\n')
    writeFileSync(join(root, 'gone.md'), 'http://forge.local\n')
    git('add', 'gone.md')
    rmSync(join(root, 'gone.md'))
    expect(lintPrivateRefs(root)).toEqual([])
  })

  test('fails on a tracked file that names a private host, with where it is', () => {
    writeFileSync(join(root, 'notes.md'), 'First line.\nClone http://forge.local/group/project.\n')
    git('add', 'notes.md')
    expect(lintPrivateRefs(root)).toEqual(['notes.md:2: forge.local'])
    const logged = output('error')
    expect(main(root)).toBe(1)
    const message = logged()
    expect(message).toContain('  notes.md:2: forge.local')
    expect(message).toContain('This repository is public.')
  })

  test("exempts only the rule's own source and test", () => {
    execFileSync('mkdir', ['-p', join(root, 'tools'), join(root, 'test')])
    for (const file of [
      'tools/lint-private-refs.mjs',
      'test/private-refs.test.mjs',
      'tools/other.mjs',
    ]) {
      writeFileSync(join(root, file), '// http://forge.local\n')
    }
    git('add', '.')
    expect(lintPrivateRefs(root)).toEqual(['tools/other.mjs:1: forge.local'])
  })

  test('reads this repository unless given another', () => {
    expect(trackedFiles()).toContain('package.json')
    expect(lintPrivateRefs()).toEqual([])
  })
})
