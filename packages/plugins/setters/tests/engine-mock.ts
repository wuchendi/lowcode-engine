import type { Plugin, Setter } from '@cdlab996/lowcode-types'
import { createContext } from 'react'

/**
 * Stands in for `@cdlab996/lowcode-engine`: `engine` is the one whose
 * workbench the setters are in.
 */
export function engineMock(engine: object = {}, locale = () => 'zh-CN') {
  return {
    definePlugin: (plugin: object) => plugin,
    defineSetter: (setter: object) => setter,
    createIntl: (messages: Record<string, Record<string, string>>) => {
      const intl = (key: string, params: Record<string, unknown> = {}) =>
        messages[locale()][key].replace(/\{(\w+)\}/g, (_, name) =>
          String(params[name]),
        )
      return { intl, intlNode: intl, getLocale: locale }
    },
    intl: (data: any) => (data?.type === 'i18n' ? data[locale()] : data),
    getLocale: locale,
    Title: (): unknown => null,
    PopupContext: createContext<unknown>(null),
    EngineContext: createContext(engine),
  }
}

/** The field of a setter, holding `value`. */
export const fieldOf = (value?: unknown, name: string | number = 'prop') => ({
  name,
  path: [name],
  getValue: () => value,
  getDefaultValue: (): unknown => undefined,
})

/** The setters the plugin registers, by name. */
export function settersOf(plugin: Plugin): Record<string, Setter> {
  const setters: Record<string, Setter> = {}
  plugin.setup(
    {
      setters: {
        register(list: Setter[]) {
          for (const setter of list) setters[setter.name] = setter
        },
      },
      events: { emit() {} },
      workbench: { add() {} },
    } as never,
    undefined as never,
  )
  return setters
}
