import { createIntl } from '@cdlab996/lowcode-engine'
import enUS from './en-US.json'
import zhCN from './zh-CN.json'

export type MessageKey = keyof typeof zhCN

const texts = createIntl({ 'en-US': enUS, 'zh-CN': zhCN })

/** Text of `key` in the engine locale. */
export const intl = (
  key: MessageKey,
  params: Record<string, unknown> = {},
): string => texts.intl(key, params as never) as string

/** Whether the engine shows English. */
export const isEnglish = () => texts.getLocale() === 'en-US'
