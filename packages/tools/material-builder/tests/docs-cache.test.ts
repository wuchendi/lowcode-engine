import { spawnSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

const SCRIPTS = resolve(import.meta.dirname, '../../../../scripts/materials')

/** The scripts read the docs cache next to them: a copy has its own. */
let root: string

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'docs-cache-'))
  cpSync(SCRIPTS, join(root, 'scripts/materials'), { recursive: true })
})

afterEach(() => {
  rmSync(root, { recursive: true, force: true })
})

const doc = (title: string, desc: string) =>
  `# ${title}\n\n${desc}\n\n## Props\n\n| Name | Description |\n| --- | --- |\n| size | ${desc} |\n`

function write(files: Record<string, string>) {
  for (const [name, text] of Object.entries(files)) {
    const file = join(root, '.cache/material-docs', name)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, text)
  }
}

function remove(name: string) {
  rmSync(join(root, '.cache/material-docs', name), {
    recursive: true,
    force: true,
  })
}

function run(script: string, ...args: string[]) {
  const { status, stderr } = spawnSync(
    process.execPath,
    [join(root, 'scripts/materials', script), ...args],
    // pnpm's NODE_PATH finds the libraries from anywhere
    { encoding: 'utf8', env: { ...process.env, NODE_PATH: '' } },
  )
  return { status, stderr }
}

function parse(...libs: string[]) {
  expect(run('parse.cjs', ...libs)).toMatchObject({ status: 0 })
}

/** What generate.cjs says about the docs; with good ones it goes on and fails. */
function generate(lib: string) {
  const { status, stderr } = run('generate.cjs', lib, '--write')
  expect(status).not.toBe(0)
  return stderr
}

const GO_ON = /Cannot find module 'jsdom'/

/** Docs of two pages in both languages. */
const pages = (lib: string) => ({
  [`${lib}/button.md`]: doc('按钮', '尺寸'),
  [`${lib}/icon.md`]: doc('图标', '大小'),
  [`${lib}/en/button.md`]: doc('Button', 'Size of the button'),
  [`${lib}/en/icon.md`]: doc('Icon', 'Size of the icon'),
})

const elementPlus = {
  'element-plus/component.json': '{}',
  'element-plus/button.md': doc('Button', 'Size of the button'),
  'element-plus/zh/button.html': '<h1>按钮</h1><p>尺寸</p>',
}

describe('the docs cache of generate.cjs', () => {
  it('accepts docs in both languages', () => {
    write({ ...pages('antd4'), ...pages('antd1'), ...elementPlus })
    parse('antd4', 'antd1', 'element-plus')
    for (const lib of ['antd4', 'antd1', 'element-plus'])
      expect(generate(lib)).toMatch(GO_ON)
  })

  it('needs docs', () => {
    const error = generate('antd4')
    expect(error).toContain('antd4')
    expect(error).toContain('node scripts/materials/fetch-docs.cjs antd4')
  })

  it('needs the English docs', () => {
    write(pages('antd4'))
    remove('antd4/en')
    parse('antd4')
    const error = generate('antd4')
    expect(error).toContain('antd4: no English docs of button, icon')
    expect(error).toContain('node scripts/materials/fetch-docs.cjs antd4')
    expect(error).toContain('node scripts/materials/parse.cjs antd4')
  })

  it('needs the English doc of every page', () => {
    write(pages('antd4'))
    remove('antd4/en/icon.md')
    parse('antd4')
    expect(generate('antd4')).toContain('antd4: no English docs of icon')
  })

  it('accepts pages without an English doc upstream', () => {
    write({ ...pages('antd4'), 'antd4/no-en.json': '["icon"]' })
    remove('antd4/en/icon.md')
    parse('antd4')
    expect(generate('antd4')).toMatch(GO_ON)
  })

  it('tells to scrape ant-design-vue 1', () => {
    write({ ...pages('antd4'), ...pages('antd1') })
    remove('antd1/en')
    parse('antd4', 'antd1')
    const error = generate('antd1')
    expect(error).toContain('antd1: no English docs of button, icon')
    expect(error).toContain('node scripts/materials/scrape-antd1.cjs')
  })

  it('needs the ant-design-vue 4 docs for ant-design-vue 1: its categories', () => {
    write({ ...pages('antd4'), ...pages('antd1') })
    remove('antd4/en')
    parse('antd4', 'antd1')
    const error = generate('antd1')
    expect(error).toContain('antd4: no English docs of button, icon')
    expect(error).toContain('node scripts/materials/fetch-docs.cjs antd4')
  })

  it('needs the Chinese pages of element-plus', () => {
    write(elementPlus)
    remove('element-plus/zh')
    parse('element-plus')
    const error = generate('element-plus')
    expect(error).toContain('element-plus: no Chinese docs of button')
    expect(error).toContain(
      'node scripts/materials/fetch-docs.cjs element-plus',
    )
  })

  it('needs a parsed.json', () => {
    write(pages('antd4'))
    const error = generate('antd4')
    expect(error).toContain('antd4: parsed.json is missing or out of date')
    expect(error).toContain('node scripts/materials/parse.cjs antd4')
  })

  it('needs a parsed.json built with the English docs', () => {
    write(pages('antd4'))
    remove('antd4/en')
    parse('antd4')
    write(pages('antd4'))
    const error = generate('antd4')
    expect(error).toContain('antd4: parsed.json is missing or out of date')
    expect(error).not.toContain('fetch-docs.cjs')
  })
})
