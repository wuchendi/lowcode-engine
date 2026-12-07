import { join } from 'node:path'
import * as icons from '@ant-design/icons'
import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'
import * as library from 'antd'
import { describe, expect, it } from 'vitest'
import { auditMetas } from '../../audit'

const metas = import.meta.glob<{ default: IPublicTypeComponentMetadata }>(
  '../src/lowcode/*/meta.ts',
  { eager: true },
)

describe('antd metas', () => {
  it('match the components of antd 6.7.2 and its docs', () => {
    expect(
      auditMetas({
        dir: join(import.meta.dirname, '..'),
        metas,
        library: library as Record<string, unknown>,
        named: { '@ant-design/icons': { library: icons } },
        docs: 'https://ant.design/components/',
      }),
    ).toEqual([])
  })
})

/** The props of a meta (generated metas configure an object). */
const propsOf = (meta: IPublicTypeComponentMetadata): any[] =>
  (meta.configure as { props?: any[] } | undefined)?.props ?? []

describe('antd meta setters', () => {
  const props = (name: string) =>
    Object.fromEntries(
      propsOf(metas[`../src/lowcode/${name}/meta.ts`].default).map((p) => [
        p.name,
        p,
      ]),
    )
  const setterNames = (prop: any) =>
    [prop.setter]
      .flat()
      .map((s: any) => (typeof s === 'string' ? s : s.componentName))

  it('gives choice setters to the literal unions of the docs', () => {
    const button = props('button')
    expect(setterNames(button.shape)[0]).toBe('RadioGroupSetter')
    expect(button.shape.setter.props.options.map((o: any) => o.value)).toEqual([
      'default',
      'circle',
      'round',
    ])
    expect(setterNames(button.type)[0]).toBe('SelectSetter')
    expect(setterNames(button.htmlType)[0]).toBe('RadioGroupSetter')
  })

  it('puts the declared type before the string a ReactNode allows', () => {
    // boolean | { delay, icon: ReactNode }
    expect(setterNames(props('button').loading)[0]).toBe('BoolSetter')
  })

  it('reads boolean and number defaults of props with several setters', () => {
    const button = props('button')
    expect(button.loading.defaultValue).toBe(false)
    for (const meta of Object.values(metas)) {
      for (const prop of propsOf(meta.default)) {
        const value = prop.defaultValue
        if (typeof value === 'string')
          expect(value).not.toMatch(/^(true|false)$/)
      }
    }
  })

  it('titles props without generic first clauses', () => {
    const button = props('button')
    expect(button.danger.title.label['zh-CN']).not.toBe('语法糖')
    expect(button.type.title.label['zh-CN']).not.toBe('语法糖')
  })
})
