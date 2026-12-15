import { getLocale } from '@cdlab996/lowcode-engine'
import enUS from './en-US.json'
import zhCN from './zh-CN.json'

const intlLocal = () => {
  const locale = getLocale()
  const localeSource: Record<string, typeof zhCN> = {
    'en-US': enUS,
    'zh-CN': zhCN,
  }
  return localeSource[locale] ?? zhCN
}

export { intlLocal }
