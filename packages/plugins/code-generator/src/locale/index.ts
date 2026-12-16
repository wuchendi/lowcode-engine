import { createIntl } from '@cdlab996/lowcode-engine'
import enUS from './en-US.json'
import zhCN from './zh-CN.json'

const instance = createIntl({ 'en-US': enUS, 'zh-CN': zhCN })

/** Text of `key` in the designer locale. */
export const intl = (
  key: keyof typeof zhCN,
  params?: Record<string, unknown>,
) => instance.intl(key, params)
