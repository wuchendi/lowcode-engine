import enUS from './en-US.json'
import zhCN from './zh-CN.json'

const instance: Record<string, Record<string, string>> = {
  'zh-CN': zhCN,
  'en-US': enUS,
}

export function createIntl(locale: string = 'zh-CN') {
  return (id: string) => instance[locale]?.[id] || id
}
