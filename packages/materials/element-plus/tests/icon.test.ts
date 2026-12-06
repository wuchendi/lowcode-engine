// @vitest-environment jsdom
import * as icons from '@element-plus/icons-vue'
import * as library from 'element-plus'
import { ElIcon } from 'element-plus'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { VNode } from 'vue'
import { createApp, createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import codegen from '../src/codegen.json'
import { ElSvgIcon } from '../src/icon'

const metas = import.meta.glob<any>('../src/lowcode/*/meta.ts', {
  eager: true,
  import: 'default',
})

const html = (props: Record<string, unknown>) =>
  renderToString(createSSRApp({ render: () => h(ElSvgIcon, props) }))

/** Node's view of a CommonJS module. */
const names = Object.keys(icons)
  .filter((name) => !/^(default|__esModule|module\.exports)$/.test(name))
  .sort()

afterEach(() => {
  vi.restoreAllMocks()
})

describe('ElSvgIcon', () => {
  it('renders the icon of its name and forwards the other attributes', async () => {
    const markup = await html({
      name: 'Search',
      class: 'mine',
      style: { color: 'red' },
      'aria-label': 'find',
    })
    expect(markup).toMatch(/^<svg/)
    expect(markup).toContain('class="mine"')
    expect(markup).toContain('color:red')
    expect(markup).toContain('aria-label="find"')
    expect(markup).not.toContain('name=')
    expect(await html({ name: 'Search' })).not.toBe(
      await html({ name: 'Delete' }),
    )
  })

  it('renders nothing for an unknown name, with a warning', async () => {
    const warn = vi.spyOn(console, 'warn').mockReturnValue()
    for (const name of ['Nope', 'search', 'constructor', 'default']) {
      warn.mockClear()
      expect(await html({ name })).toBe('<!---->')
      expect(warn).toHaveBeenCalledTimes(1)
      expect(String(warn.mock.calls[0][0])).toContain(name)
    }
  })

  it('renders nothing without a name', async () => {
    const warn = vi.spyOn(console, 'warn').mockReturnValue()
    expect(await html({})).toBe('<!---->')
    expect(await html({ name: '' })).toBe('<!---->')
    expect(warn).not.toHaveBeenCalled()
  })

  it('declares every icon of the library for code generation', () => {
    expect(names.length).toBeGreaterThan(290)
    expect(codegen).toEqual({
      ElSvgIcon: {
        package: '@element-plus/icons-vue',
        exportProp: 'name',
        exportNames: names,
      },
    })
  })
})

const metaOf = (name: string) =>
  Object.values(metas).find((meta) => meta.componentName === name)

describe('icons in the designer', () => {
  it('names an icon by the setter, not by a variable', () => {
    const { title, description, configure, snippets } = metaOf('ElSvgIcon')
    for (const text of [title, description])
      expect(text).toMatchObject({
        'zh-CN': expect.stringMatching(/图标/),
        'en-US': expect.stringMatching(/icon/i),
      })
    expect(configure.props).toEqual([
      expect.objectContaining({
        name: 'name',
        setter: [
          { componentName: 'CIconSetter', props: { library: 'element-plus' } },
          { componentName: 'StringSetter' },
        ],
        supportVariable: false,
      }),
    ])
    // the icon of the components pane is the one of ElIcon
    expect(snippets).toEqual([])
  })

  it('drops an icon holding an svg', () => {
    const [{ schema }] = metaOf('ElIcon').snippets
    expect(schema).toEqual({
      componentName: 'ElIcon',
      props: { size: 24 },
      children: [
        { componentName: 'ElSvgIcon', props: { name: expect.any(String) } },
      ],
    })
    expect(names).toContain(schema.children[0].props.name)
  })

  it('takes an icon next to the text of a menu item', () => {
    for (const name of ['ElIcon', 'ElMenuItem', 'ElSubMenu'])
      expect(metaOf(name).configure.component.isContainer, name).toBe(true)
    for (const name of ['ElIcon', 'ElSvgIcon'])
      expect(metaOf(name).configure.component.nestingRule).toBeUndefined()
  })
})

/** The fields of the components that take an icon in their slot. */
const FIELDS: Record<string, string[]> = {
  ElAlert: ['icon'],
  ElAutocomplete: ['prefix', 'suffix'],
  ElButton: ['icon'],
  ElCascader: ['prefix'],
  ElCollapseItem: ['icon'],
  ElDatePicker: ['next-month', 'next-year', 'prev-month', 'prev-year'],
  ElDatePickerPanel: ['next-month', 'next-year', 'prev-month', 'prev-year'],
  ElDropdownItem: ['icon'],
  ElInput: ['password-icon', 'prefix', 'suffix'],
  ElInputNumber: ['decrease-icon', 'increase-icon', 'prefix', 'suffix'],
  ElInputTag: ['prefix', 'suffix'],
  ElLink: ['icon'],
  ElPageHeader: ['icon'],
  ElSelect: ['prefix'],
  ElSelectV2: ['prefix'],
  ElStep: ['icon'],
  ElSwitch: ['active', 'active-action', 'inactive', 'inactive-action'],
  ElTableColumn: ['filter-icon'],
  ElTabs: ['add-icon'],
  ElTreeSelect: ['prefix'],
}

const SETTER = {
  componentName: 'CIconSetter',
  props: {
    library: 'element-plus',
    component: 'ElSvgIcon',
    nameProp: 'name',
    wrapper: 'ElIcon',
  },
}

describe('icon fields', () => {
  it('take the icon setter where the component has the slot', () => {
    const found: Record<string, string[]> = {}
    for (const { componentName, configure } of Object.values(metas)) {
      const fields = configure.props
        .filter((prop: any) =>
          [prop.setter].flat().some((s: any) => s.props?.component),
        )
        .map((prop: any) => prop.name)
        .sort()
      if (fields.length) found[componentName] = fields
    }
    expect(found).toEqual(FIELDS)
  })

  for (const [component, fields] of Object.entries(FIELDS))
    for (const field of fields)
      it(`${component}.${field} shows the icon of its slot`, async () => {
        const { setter } = metaOf(component).configure.props.find(
          (prop: any) => prop.name === field,
        )
        expect(setter[0]).toEqual(SETTER)
        expect(setter[1].componentName).toBe('SlotSetter')

        // an icon no component draws itself
        const icon = (await html({ name: 'Apple' })).match(/ d="[^"]+"/)?.[0]
        const shown = await mounted((slots) => drawn(component, slots), field)
        expect(icon).toBeTruthy()
        expect(shown.without).not.toContain(icon)
        expect(shown.withSlot).toContain(icon)
      })
})

type Slots = Record<string, () => VNode>
const lib = library as unknown as Record<string, any>

/** A component in what it needs to show every icon of it. */
function drawn(component: string, slots: Slots): VNode[] {
  const node = (props?: object, name = component) => h(lib[name], props, slots)
  const within = (parent: string, props?: object) => [
    h(lib[parent], props, { default: () => node() }),
  ]
  switch (component) {
    case 'ElAlert':
      return [node({ title: 'title', showIcon: true })]
    case 'ElCollapseItem':
      return within('ElCollapse')
    case 'ElDatePicker':
      return [node({ modelValue: new Date(2026, 0, 1) })]
    case 'ElDropdownItem':
      return [
        h(
          lib.ElDropdown,
          { persistent: true, teleported: false },
          {
            default: () => h('button'),
            dropdown: () =>
              h(lib.ElDropdownMenu, null, { default: () => node() }),
          },
        ),
      ]
    case 'ElInput':
      return [node(), node({ modelValue: 'a', showPassword: true })]
    case 'ElStep':
      return within('ElSteps', { active: 0 })
    case 'ElSwitch':
      return [node({ modelValue: true }), node({ modelValue: false })]
    case 'ElTableColumn':
      return [
        h(
          lib.ElTable,
          { data: [{ a: 1 }] },
          {
            default: () =>
              node({
                prop: 'a',
                label: 'a',
                filters: [{ text: 'a', value: 1 }],
              }),
          },
        ),
      ]
    case 'ElTabs':
      return [node({ editable: true })]
    case 'ElSelectV2':
    case 'ElCascader':
      return [node({ options: [] })]
    case 'ElTreeSelect':
      return [node({ data: [] })]
    default:
      return [node()]
  }
}

/** The markup with the icon in a slot and without it. */
async function mounted(draw: (slots: Slots) => VNode[], slot: string) {
  const show = async (slots: Slots) => {
    const app = createApp({ render: () => draw(slots) })
    app.mount(document.body.appendChild(document.createElement('div')))
    await nextTick()
    // a popup shows its content
    for (const input of document.querySelectorAll<HTMLElement>(
      '.el-date-editor input',
    ))
      input.focus()
    await new Promise((resolve) => setTimeout(resolve, 100))
    const markup = document.body.innerHTML
    app.unmount()
    document.body.innerHTML = ''
    return markup
  }
  const icon = () =>
    h(ElIcon, null, { default: () => h(ElSvgIcon, { name: 'Apple' }) })
  return { without: await show({}), withSlot: await show({ [slot]: icon }) }
}
