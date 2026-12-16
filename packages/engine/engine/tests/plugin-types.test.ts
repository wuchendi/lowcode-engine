import { definePlugin, defineSetter } from '@cdlab996/lowcode-engine-core'
import type {
  IPublicModelPluginContext,
  Plugin,
  SetterProps,
} from '@cdlab996/lowcode-types'
import { expectTypeOf, it } from 'vitest'

// Checked by `pnpm lint:type`: the calls below never run

declare module '@cdlab996/lowcode-types' {
  interface EngineEvents {
    'test:data': { id: string }
    'test:nothing': void
  }
}

const list = (_: Plugin[]) => {}
const plain = definePlugin({ name: 'plain', setup(_ctx) {} })
const required = definePlugin({
  name: 'required',
  setup(ctx, options: { size: number }) {
    expectTypeOf(ctx).toEqualTypeOf<IPublicModelPluginContext>()
    return { open: () => options.size }
  },
})
const optional = definePlugin({
  name: 'optional',
  async setup(_ctx, options: { size: number } | undefined) {
    return { size: options?.size }
  },
})

it('a plugin with required options cannot be listed without them', () => {
  list([
    plain,
    optional,
    optional.with({ size: 1 }),
    required.with({ size: 1 }),
  ])
  // @ts-expect-error
  list([required])
  // @ts-expect-error
  required.with({ size: '1' })
  // @ts-expect-error
  required.with({})
  // @ts-expect-error
  plain.with({ size: 1 })
})

it('plugins.get gives what the setup returns', () => {
  const read = ({ plugins }: IPublicModelPluginContext) => {
    expectTypeOf(plugins.get(required)).toEqualTypeOf<
      { open: () => number } | undefined
    >()
    expectTypeOf(plugins.get(required.with({ size: 1 }))).toEqualTypeOf<
      { open: () => number } | undefined
    >()
    expectTypeOf(plugins.get(optional)).toEqualTypeOf<
      { size: number | undefined } | undefined
    >()
    // @ts-expect-error no access by name
    plugins.required
  }
  expectTypeOf(read).toBeFunction()
})

it('an event has a name that is declared, and its data', () => {
  const use = ({ events }: IPublicModelPluginContext) => {
    events.on('test:data', (data) =>
      expectTypeOf(data).toEqualTypeOf<{ id: string }>(),
    )
    events.emit('test:data', { id: '1' })
    events.emit('test:nothing')
    events.emit('codeEditor:showFunction', { functionName: 'load' })
    // @ts-expect-error
    events.emit('test:data')
    // @ts-expect-error
    events.emit('test:data', { id: 1 })
    // @ts-expect-error
    events.emit('test:other')
    // @ts-expect-error
    events.on('test:other', () => {})
  }
  expectTypeOf(use).toBeFunction()
})

it('a setter takes the values and the props of its component', () => {
  const component = (_: SetterProps<number> & { max?: number }): null => null
  defineSetter({ name: 'a', component, initialValue: 1 })
  defineSetter({ name: 'a', component, defaultProps: { max: 5 } })
  // @ts-expect-error
  defineSetter({ name: 'a', component, initialValue: '1' })
  // @ts-expect-error
  defineSetter({ name: 'a', component, defaultProps: { max: '5' } })
  // @ts-expect-error
  defineSetter({ name: 'a', component, valueTypes: ['bool'] })
})
