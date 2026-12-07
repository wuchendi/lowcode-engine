import { globalLocale, intl } from '@cdlab996/lowcode-editor-core'

let addonCombine: typeof import('../../src/transducers/addon-combine').default

beforeAll(async () => {
  // The locale messages are read when the locale module loads.
  globalLocale.setLocale('en-US')
  addonCombine = (await import('../../src/transducers/addon-combine')).default
})

function texts(value: unknown): string {
  return JSON.stringify(value, (_key, v) =>
    v && typeof v === 'object' && v.type === 'i18n' ? intl(v) : v,
  )
}

describe('addon-combine under en-US', () => {
  it('resolves the lifecycle and event titles to English', () => {
    const { configure } = addonCombine({
      componentName: 'Page',
      configure: {
        supports: { lifecycles: ['componentDidMount'], events: ['onClick'] },
      },
    } as any)
    const events = configure.combined?.find((g) => g.name === '#events')
    const definition = (events?.items?.[0] as any).setter.props.definition
    expect(definition.map((d: any) => intl(d.title))).toEqual([
      'Lifecycle',
      'Events',
    ])
  })

  it('binds events through a virtual field without value hooks', () => {
    const { configure } = addonCombine({
      componentName: 'Button',
      configure: { supports: { events: ['onClick'] } },
    } as any)
    const events = configure.combined?.find((g) => g.name === '#events')
    expect(events?.items).toHaveLength(1)
    const item = events?.items?.[0] as any
    expect(item.name).toBe('!events')
    expect(item.setter.componentName).toBe('EventsSetter')
    expect(item.getValue).toBeUndefined()
    expect(item.setValue).toBeUndefined()
  })

  it('resolves the slot title default to English', () => {
    const { configure } = addonCombine({
      componentName: 'Slot',
      configure: {},
    } as any)
    const props = configure.combined?.find((g) => g.name === '#props')
    expect((props?.items?.[0] as any).defaultValue).toBe('Slot Container')
  })

  it('resolves the key title and tip to English', () => {
    const { configure } = addonCombine({
      componentName: 'Button',
      configure: {},
    } as any)
    const advanced = configure.combined?.find((g) => g.name === '#advanced')
    const key = advanced?.items?.find((i) => i.name === 'key') as any
    expect(intl(key.title.label)).toBe('Render unique identifier (key)')
    expect(intl(key.title.tip)).toMatch(/^Used with/)
  })

  it('has no Chinese text left under en-US', () => {
    for (const componentName of ['Page', 'Slot', 'Button']) {
      const out = addonCombine({
        componentName,
        configure: {
          supports: { lifecycles: ['componentDidMount'], events: ['onClick'] },
        },
      } as any)
      expect(texts(out.configure)).not.toMatch(/[一-鿿]/)
    }
  })
})
