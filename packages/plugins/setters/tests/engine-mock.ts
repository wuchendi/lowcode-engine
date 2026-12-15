import { createContext } from 'react'

/**
 * Stands in for `@cdlab996/lowcode-engine`: `engine` is the one whose
 * workbench the setters are in.
 */
export function engineMock(engine: object = {}, locale = () => 'zh-CN') {
  return {
    definePlugin: (plugin: object) => plugin,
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
