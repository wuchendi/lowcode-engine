import { execFileSync } from 'node:child_process'
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const root = fileURLToPath(new URL('../..', import.meta.url))

/** Every tracked `locale/zh-CN.json` under packages/ and apps/. */
const findLocaleDirs = () =>
  execFileSync(
    'git',
    [
      'ls-files',
      '--',
      ':(glob)packages/**/locale/zh-CN.json',
      ':(glob)apps/**/locale/zh-CN.json',
    ],
    { cwd: root, encoding: 'utf8' },
  )
    .split('\n')
    .filter(Boolean)
    .map((file) => join(root, dirname(file)))

/** Flattens nested objects and arrays to dotted keys (`a.list.0.tips`). */
const flatten = (value: unknown, prefix = ''): Map<string, unknown> => {
  const entries = new Map<string, unknown>()
  if (value !== null && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      for (const entry of flatten(child, prefix ? `${prefix}.${key}` : key)) {
        entries.set(...entry)
      }
    }
  } else {
    entries.set(prefix, value)
  }
  return entries
}

/** Problems of the zh-CN / en-US pair in `dir`, one line each. */
const checkLocaleDir = (dir: string, base = root): string[] => {
  const name = (locale: string) => relative(base, join(dir, `${locale}.json`))
  const enPath = join(dir, 'en-US.json')
  if (!existsSync(enPath)) return [`${name('en-US')} is missing`]

  const read = (locale: string) =>
    flatten(JSON.parse(readFileSync(join(dir, `${locale}.json`), 'utf8')))
  const zh = read('zh-CN')
  const en = read('en-US')
  const problems: string[] = []
  for (const [locale, own, other] of [
    ['zh-CN', zh, en],
    ['en-US', en, zh],
  ] as const) {
    for (const [key, value] of own) {
      if (!other.has(key)) {
        const missing = locale === 'zh-CN' ? 'en-US' : 'zh-CN'
        problems.push(`${name(missing)} is missing key "${key}"`)
      }
      // Numbers are option data inside locale lists (font weights)
      if (
        typeof value !== 'number' &&
        (typeof value !== 'string' || value.trim() === '')
      ) {
        problems.push(`${name(locale)} key "${key}" is not a non-empty string`)
      }
    }
  }
  return problems
}

describe('locale parity', () => {
  const dirs = findLocaleDirs()

  it('finds locale files', () => {
    expect(dirs.length).toBeGreaterThan(0)
  })

  it('has the same non-empty keys in zh-CN and en-US', () => {
    expect(dirs.flatMap((dir) => checkLocaleDir(dir))).toEqual([])
  })

  it('reports missing keys, empty values and missing files', () => {
    const tmp = mkdtempSync(join(tmpdir(), 'locale-parity-'))
    try {
      writeFileSync(
        join(tmp, 'zh-CN.json'),
        JSON.stringify({ a: '甲', nested: { b: '乙' }, c: '丙' }),
      )
      writeFileSync(
        join(tmp, 'en-US.json'),
        JSON.stringify({ a: 'A', nested: {}, c: '', d: 'D', e: null }),
      )
      expect(checkLocaleDir(tmp, tmp)).toEqual([
        'en-US.json is missing key "nested.b"',
        'en-US.json key "c" is not a non-empty string',
        'zh-CN.json is missing key "d"',
        'zh-CN.json is missing key "e"',
        'en-US.json key "e" is not a non-empty string',
      ])
      rmSync(join(tmp, 'en-US.json'))
      expect(checkLocaleDir(tmp, tmp)).toEqual(['en-US.json is missing'])
    } finally {
      rmSync(tmp, { recursive: true, force: true })
    }
  })
})
