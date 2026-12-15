import { observer } from '@cdlab996/lowcode-shared/react'
import type { IPublicTypeI18nData } from '@cdlab996/lowcode-types'
import { isI18nData } from '@cdlab996/lowcode-utils'
import { IntlMessageFormat } from 'intl-messageformat'
import type { ReactNode } from 'react'
import { Component, createElement } from 'react'
import { globalLocale } from './global-locale'

function generateTryLocales(locale: string) {
  const tries = [locale, locale.replace('-', '_')]
  if (locale === 'zh-TW' || locale === 'en-US') {
    tries.push('zh-CN')
    tries.push('zh_CN')
  } else {
    tries.push('en-US')
    tries.push('en_US')
    if (locale !== 'zh-CN') {
      tries.push('zh-CN')
      tries.push('zh_CN')
    }
  }
  return tries
}

function injectVars(msg: string, params: any, locale: string): string {
  if (!msg || !params) {
    return msg
  }
  const formater = new IntlMessageFormat(msg, locale)
  return formater.format(params as any) as string
}

export function intl(
  data: IPublicTypeI18nData | ReactNode,
  params?: object,
): ReactNode {
  if (!isI18nData(data)) {
    return data
  }
  if (data.intl) {
    return data.intl
  }
  const locale = globalLocale.getLocale()
  const tries = generateTryLocales(locale)
  let msg: string | undefined
  for (const lan of tries) {
    msg = data[lan]
    if (msg != null) {
      break
    }
  }
  if (msg == null) {
    return `##intl@${locale}##`
  }
  return injectVars(msg, params, locale)
}

export function shallowIntl(data: any): any {
  if (!data || typeof data !== 'object') {
    return data
  }
  const maps: any = {}
  Object.keys(data).forEach((key) => {
    maps[key] = intl(data[key])
  })
  return maps
}

export function intlNode(data: any, params?: object): ReactNode {
  if (isI18nData(data)) {
    if (data.intlNode) {
      return data.intlNode
    }

    return createElement(IntlElement, { data, params })
  }
  return data
}

class IntlElement extends Component<{ data: any; params?: object }> {
  render() {
    const { data, params } = this.props
    return intl(data, params)
  }
}
observer(IntlElement)

export function createIntl(instance: string | object): {
  intlNode(id: string, params?: object): ReactNode
  intl(id: string, params?: object): string
  getLocale(): string
  setLocale(locale: string): void
} {
  /** The texts of a locale: its own object, or a global of the page */
  const textsOf = (locale: string): Record<string, string> => {
    if (typeof instance !== 'string') return (instance as any)?.[locale] ?? {}
    const page = window as any
    return (
      (page[instance]
        ? page[instance][locale]
        : page[`${instance}_${locale.toLocaleLowerCase()}`]) ?? {}
    )
  }

  function intl(key: string, params?: object): string {
    const locale = globalLocale.getLocale()
    const str = textsOf(locale)[key]
    return str == null ? `##intl@${key}##` : injectVars(str, params, locale)
  }

  class IntlElement extends Component<{ id: string; params?: object }> {
    render() {
      const { id, params } = this.props
      return intl(id, params)
    }
  }
  observer(IntlElement)

  return {
    intlNode(id: string, params?: object) {
      return createElement(IntlElement, { id, params })
    },
    intl,
    getLocale() {
      return globalLocale.getLocale()
    },
    setLocale(locale: string) {
      globalLocale.setLocale(locale)
    },
  }
}

export { globalLocale }
