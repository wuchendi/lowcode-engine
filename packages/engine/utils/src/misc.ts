import { get } from 'lodash'
import { isI18NObject } from './is-object'
export function isUseI18NSetter(prototype: any, propName: string) {
  const configure = prototype?.options?.configure
  if (Array.isArray(configure)) {
    return configure.some((c) => {
      return (
        c.name === propName && c?.setter?.type?.displayName === 'I18nSetter'
      )
    })
  }
  return false
}

export function convertToI18NObject(v: string | any, locale: string = 'zh-CN') {
  if (isI18NObject(v)) return v
  return { type: 'i18n', use: locale, [locale]: v }
}

export function isString(v: any): v is string {
  return typeof v === 'string'
}

function _innerWaitForThing(obj: any, path: string): Promise<any> {
  const timeGap = 200
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const thing = get(obj, path)
      if (thing) {
        return resolve(thing)
      }
      reject()
    }, timeGap)
  }).catch(() => {
    return _innerWaitForThing(obj, path)
  })
}

export function waitForThing(obj: any, path: string): Promise<any> {
  const thing = get(obj, path)
  if (thing) {
    return Promise.resolve(thing)
  }
  return _innerWaitForThing(obj, path)
}

export function arrShallowEquals(arr1: any[], arr2: any[]): boolean {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) return false
  if (arr1.length !== arr2.length) return false
  return arr1.every((item) => arr2.includes(item))
}

/**
 * Whether the meta was converted from a vc prototype
 * @param meta
 */
export function executePendingFn(fn: () => void, timeout: number = 2000) {
  return setTimeout(fn, timeout)
}

export function invariant(check: any, message: string, thing?: any) {
  if (!check) {
    throw new Error(
      `Invariant failed: ${message}${thing ? ` in '${thing}'` : ''}`,
    )
  }
}

export function isRegExp(obj: any): obj is RegExp {
  if (!obj || typeof obj !== 'object') {
    return false
  }
  return 'test' in obj && 'exec' in obj && 'compile' in obj
}

/**
 * The prop supportVariable SHOULD take precedence over default global supportVariable.
 * @param propSupportVariable prop supportVariable
 * @param globalSupportVariable global supportVariable
 * @returns
 */
export function shouldUseVariableSetter(
  propSupportVariable: boolean | undefined,
  globalSupportVariable: boolean,
) {
  if (propSupportVariable === false) return false
  return propSupportVariable || globalSupportVariable
}
