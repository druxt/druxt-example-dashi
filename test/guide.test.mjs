import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (file) => readFileSync(join(root, file), 'utf8')
const steps = JSON.parse(read('guide.json'))

// A step that names a file or a line that is gone sends a first-time reader
// nowhere, so every one is checked against the files as they are.
describe('the steps', () => {
  test.each(steps.map((step) => [step.title, step]))('%s', (title, step) => {
    expect(step.body).toEqual(expect.any(String))
    if (step.file) expect(existsSync(join(root, step.file))).toBe(true)
    // Once: a comment with the same line in it is where a reader would change it.
    if (step.find) expect(read(step.file).split(step.find)).toHaveLength(2)
    if (step.change || step.remove) expect(step.find).toEqual(expect.any(String))
    expect(step.change && step.remove).toBeFalsy()
    if (step.copy) expect(existsSync(join(root, step.copy))).toBe(false)
    if (step.to || step.href) expect(step.go).toEqual(expect.any(String))
    expect(step.to && step.href).toBeFalsy()
  })

  test('DEMO.md gives each one, with its file and its lines', () => {
    const guide = read('DEMO.md')
    steps.forEach((step, index) => {
      expect(guide).toContain(`### ${index + 1}. ${step.title}`)
      for (const part of [step.file, step.find, step.change, step.copy, step.href]) {
        if (part) expect(guide).toContain(part)
      }
      // An edit is a diff there too: - before the line to take out, + before its replacement.
      if (step.change || step.remove) expect(guide).toContain(`- ${step.find}`)
      if (step.change) expect(guide).toContain(`+ ${step.change}`)
    })
  })

  test('the files that open first say what to try', () => {
    expect(read(steps[0].file)).toContain('TRY IT')
    expect(read(steps[1].file)).toContain('TRY IT')
  })
})

describe('the notes', () => {
  // The note's button shows the file it names, so the file has to be there.
  test.each([
    'components/druxt/canvas/canvas/Page.vue',
    'components/druxt/entity/node/article/Default.vue',
    'components/druxt/entity/node/recipe/Default.vue',
    'components/druxt/view/Recipes.vue',
  ])('%s names itself', (file) => {
    expect(read(file)).toContain(`file="${file}"`)
  })
})
