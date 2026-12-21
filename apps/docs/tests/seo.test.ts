import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { DESCRIPTIONS, pageUrl, summary } from '../.vitepress/seo'

describe('summary', () => {
  it('is the first paragraph, without its Markdown', () => {
    expect(
      summary(
        '# Title\n\n![shot](/a.png)\n\nUse **the** `engine` and\n[a link](/b).\n\nMore.',
      ),
    ).toBe('Use the engine and a link.')
  })

  it('skips what is not text', () => {
    expect(
      summary(
        '---\nlayout: doc\n---\n\n# T\n\n```ts\nconst a = 1\n\nconst b = 2\n```\n\n::: tip\nHint\n:::\n\n- item\n\n| a |\n\n<<< @/x.ts\n\nText：',
      ),
    ).toBe('Text。')
  })

  it('keeps names with underscores, and generics of code', () => {
    expect(summary('a_b_c is `Map<string>` <br>here')).toBe(
      'a_b_c is Map<string> here',
    )
  })

  it('keeps the code in the text of a link', () => {
    expect(summary('Use [`get()` and `set()`](./node#x).')).toBe(
      'Use get() and set().',
    )
  })

  it('is empty without a paragraph', () => {
    expect(summary('# Title\n\n- item')).toBe('')
  })

  it('is shortened', () => {
    const text = summary('字'.repeat(300))
    expect(text).toHaveLength(160)
    expect(text.endsWith('…')).toBe(true)
  })
})

describe('pageUrl', () => {
  it.each([
    ['index.md', 'https://lowcode-engine-docs.pages.dev/'],
    ['api/index.md', 'https://lowcode-engine-docs.pages.dev/api/'],
    ['faq.md', 'https://lowcode-engine-docs.pages.dev/faq'],
  ])('%s', (path, url) => {
    expect(pageUrl(path)).toBe(url)
  })
})

it.each(Object.keys(DESCRIPTIONS))(
  '%s, which has a description, exists',
  (path) => {
    expect(existsSync(new URL(`../${path}`, import.meta.url))).toBe(true)
  },
)
