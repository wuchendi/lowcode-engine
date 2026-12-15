import { beforeEach, describe, expect, it, vi } from 'vitest'

type Transducer = (metadata: any) => any

const transducers = vi.hoisted(() => [] as Transducer[])

vi.mock('@cdlab996/lowcode-engine', () => ({
  definePlugin: (plugin: object) => plugin,
  createIntl: () => ({ intl: (key: string) => key }),
}))

import SetRefPropPlugin from '../src/set-ref-prop'

/** The ref field the plugin adds to the settings of a component. */
function refField(configure?: object) {
  SetRefPropPlugin.setup(
    {
      material: {
        registerMetadataTransducer: (transducer: Transducer) =>
          transducers.push(transducer),
      },
    } as never,
    undefined,
  )
  const result = transducers[0]({ componentName: 'Button', configure })
  const advanced = result.configure.combined.find(
    (group: any) => group.name === '#advanced',
  )
  return advanced.items.find((item: any) => item.name === 'ref')
}

describe('SetRefPropPlugin', () => {
  beforeEach(() => {
    transducers.length = 0
  })

  it.each([
    ['without an advanced group', undefined],
    [
      'with an advanced group',
      { combined: [{ name: '#advanced', items: [{ name: 'loop' }] }] },
    ],
  ])('adds an editable ref field without a default, %s', (_, configure) => {
    const field = refField(configure)
    expect(field).not.toHaveProperty('defaultValue')
    expect(field.extraProps).not.toHaveProperty('defaultValue')
    expect(field.setter).toEqual({ componentName: 'StringSetter' })
  })
})
