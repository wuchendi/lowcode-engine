import { describe, expect, it } from 'vitest'
import react from '../src/assets/assets-react.json'
import vue2 from '../src/assets/assets-vue2.json'
import vue3 from '../src/assets/assets-vue3.json'
import { withBaseElements } from '../src/assets/base-elements'

type Json = Record<string, any>

const CJK = /[一-鿿]/
const NAMES = [
  ...['div', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'img', 'a'],
  ...['video', 'audio', 'iframe', 'HtmlContent'],
]
const PROPS: Record<string, string[]> = {
  div: [],
  img: ['src', 'alt'],
  a: ['children', 'href', 'target'],
  video: ['src', 'poster', 'controls', 'loop'],
  audio: ['src', 'controls', 'loop'],
  iframe: ['src', 'title'],
  HtmlContent: ['html'],
}

const merge = (assets: Json) => withBaseElements(assets as never) as Json
const runtimes = Object.entries({ react, vue2, vue3 }) as [string, Json][]
const elementsOf = (assets: Json): Json[] =>
  assets.components.filter((item: Json) => item.group?.['zh-CN'] === '基础组件')
const elements = elementsOf(merge(react))

function walk(value: unknown, visit: (value: unknown) => void) {
  visit(value)
  if (value && typeof value === 'object') {
    for (const child of Object.values(value)) walk(child, visit)
  }
}

describe('base elements', () => {
  it.each(runtimes)('are the same on every runtime: %s', (_name, assets) => {
    const merged = merge(assets)
    expect(elementsOf(merged).map((item) => item.componentName)).toEqual(NAMES)
    expect(elementsOf(merged)).toEqual(elements)
    // Defined once, next to the runtime's own entries
    const names = merged.components.map((item: Json) => item.componentName)
    for (const name of NAMES) {
      expect(names.filter((item: string) => item === name)).toHaveLength(1)
    }
    expect(merged.components).toEqual(expect.arrayContaining(assets.components))
    expect(merged.packages).toEqual(assets.packages)
    // The first group and categories, before the runtime's own
    const [group, ...groups] = merged.sort.groupList
    expect(group).toEqual(elements[0].group)
    expect(groups).toEqual(assets.sort.groupList)
    const [basic, media, ...categories] = merged.sort.categoryList
    expect(basic['zh-CN']).toBe('基础元素')
    expect(media['zh-CN']).toBe('媒体元素')
    expect(categories).toEqual(assets.sort.categoryList)
  })

  it('have two categories', () => {
    expect(
      elements.map((item) => [item.group['en-US'], item.category['en-US']]),
    ).toEqual(
      NAMES.map((_, i) => [
        'Basic components',
        i < 11 ? 'Basic elements' : 'Media elements',
      ]),
    )
  })

  it.each(elements.map((item) => [item.componentName, item]))(
    'has texts in Chinese and English: %s',
    (_name, element) => {
      const texts: unknown[] = [element.title, element.group, element.category]
      for (const prop of element.configure.props) texts.push(prop.title)
      for (const event of element.configure.supports.events) {
        texts.push(event.description)
      }
      for (const snippet of element.snippets) texts.push(snippet.title)
      for (const text of texts) {
        expect(text).toEqual({
          type: 'i18n',
          'zh-CN': expect.stringMatching(CJK),
          'en-US': expect.stringMatching(/^[A-Z][^一-鿿]*$/),
        })
      }
      // No Chinese elsewhere, but in the page content of the snippets
      const { snippets, ...meta } = element
      const others = [meta, ...snippets.map((s: Json) => s.title)]
      walk(others, (value) => {
        if (value && typeof value === 'object') {
          for (const [key, text] of Object.entries(value)) {
            if (key !== 'zh-CN') expect(String(text)).not.toMatch(CJK)
          }
        }
      })
    },
  )

  it.each(elements.map((item) => [item.componentName, item]))(
    'is configurable and insertable: %s',
    (name, element) => {
      const { props, supports, component } = element.configure
      expect(props.map((prop: Json) => prop.name)).toEqual(
        PROPS[name] ?? ['children'],
      )
      expect(supports).toMatchObject({
        style: true,
        className: true,
        loop: true,
        condition: true,
      })
      expect(supports.events.length).toBeGreaterThan(0)
      for (const event of supports.events) {
        // One word: React and Vue spell the others differently
        expect(event.name).toMatch(/^on[A-Z][a-z]+$/)
      }
      expect(component.isContainer).toBe(name === 'div')
      expect(element.snippets).toHaveLength(1)
      const [snippet] = element.snippets
      expect(snippet.screenshot).toMatch(/^data:image\//)
      expect(snippet.schema.componentName).toBe(name)
      expect(snippet.schema.props).not.toHaveProperty('sandbox')
    },
  )

  it('request nothing remote', () => {
    walk(elements, (value) => {
      if (typeof value !== 'string') return
      // Data URIs are URL encoded; the SVG namespace is a name
      const text = value.startsWith('data:') ? decodeURIComponent(value) : value
      expect(
        text.replace(' xmlns="http://www.w3.org/2000/svg"', ''),
      ).not.toMatch(/(?:https?:)?\/\/|;base64/)
    })
  })
})
