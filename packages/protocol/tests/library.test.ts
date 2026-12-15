// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { componentSchemaOf, findComponent, getSubComponent } from '../src'

const Option = () => 'option'
const Select = Object.assign(() => 'select', { Option })

const globals = window as unknown as Record<string, unknown>
afterEach(() => {
  for (const name of ['Ui', 'Select']) delete globals[name]
})

describe('getSubComponent', () => {
  it('walks the path', () => {
    expect(getSubComponent({ Select }, ['Select', 'Option'])).toBe(Option)
    expect(getSubComponent(Select, [])).toBe(Select)
  })

  it('gives null for what is not there, never a part of the path', () => {
    expect(getSubComponent({ Select }, ['Select', 'Group'])).toBeNull()
    expect(getSubComponent({ Select: null }, ['Select', 'Option'])).toBeNull()
    expect(getSubComponent(undefined, ['Select'])).toBeNull()
    expect(getSubComponent('text', ['Select'])).toBeNull()
  })

  it('takes a library without a default export for its default', () => {
    expect(getSubComponent(Select, ['default'])).toBe(Select)
    expect(getSubComponent({ default: Select }, ['default', 'Option'])).toBe(
      Option,
    )
    expect(getSubComponent({ Select }, ['Select', 'default'])).toBeNull()
  })
})

describe('findComponent', () => {
  const libraryMap = { ui: 'Ui' }

  it('finds a named export and its parts', () => {
    globals.Ui = { Select }
    const npm = { package: 'ui', exportName: 'Select', destructuring: true }
    expect(findComponent(libraryMap, 'Select', npm)).toBe(Select)
    expect(
      findComponent(libraryMap, 'Select.Option', { ...npm, subName: 'Option' }),
    ).toBe(Option)
    expect(
      findComponent(libraryMap, 'Select', {
        package: 'ui',
        destructuring: true,
      }),
    ).toBe(Select)
  })

  it('finds the default export of a module, or the library itself', () => {
    globals.Ui = { __esModule: true, default: Select }
    expect(findComponent(libraryMap, 'Select', { package: 'ui' })).toBe(Select)
    globals.Ui = Select
    expect(findComponent(libraryMap, 'Select', { package: 'ui' })).toBe(Select)
  })

  it('finds a global by the name of the component', () => {
    globals.Select = Select
    expect(findComponent({}, 'Select')).toBe(Select)
    expect(findComponent({}, 'Select', { package: 'other' })).toBe(Select)
  })

  it('finds nothing in a library which is not loaded', () => {
    expect(
      findComponent(libraryMap, 'div', {
        package: 'ui',
        exportName: 'div',
        destructuring: true,
      }),
    ).toBeNull()
  })
})

describe('componentSchemaOf', () => {
  it('finds the root of a component or of its project', () => {
    const root = { componentName: 'Component', fileName: 'Greeting' }
    expect(componentSchemaOf(root)).toBe(root)
    expect(componentSchemaOf({ componentsTree: [root] })).toBe(root)
    expect(componentSchemaOf({ componentsTree: [] })).toBeUndefined()
    expect(
      componentSchemaOf({ componentsTree: [{ componentName: 'Page' }] }),
    ).toBeUndefined()
    expect(componentSchemaOf(null)).toBeUndefined()
  })

  it('ignores the componentsMap entries of exported schemas', () => {
    // exportSchema lists components without a package this way
    expect(
      componentSchemaOf({ devMode: 'lowCode', componentName: 'Component' }),
    ).toBeUndefined()
  })
})
