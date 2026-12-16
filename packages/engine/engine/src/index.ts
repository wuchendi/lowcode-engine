import { createIntl, globalLocale, intl } from '@cdlab996/lowcode-engine-core'

export * from './context'
export * from './create-engine'

// The locale is the page's: a module's texts belong to no engine
export { createIntl, intl }
export const getLocale = (): string => globalLocale.getLocale()
export const setLocale = (locale: string): void =>
  globalLocale.setLocale(locale)
export const onChangeLocale = (fn: (locale: string) => void): (() => void) =>
  globalLocale.onChangeLocale(fn)

export {
  definePlugin,
  defineSetter,
  Title,
} from '@cdlab996/lowcode-engine-core'
export { createSettingFieldView } from '@cdlab996/lowcode-shell'
// Parts of a setter that depend on no engine either
export { PopupContext } from '@cdlab996/lowcode-workbench'
