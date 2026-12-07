import type { I18nMessages } from '@cdlab996/lowcode-protocol'
import { getI18nMessage } from '@cdlab996/lowcode-protocol'
import IntlMessageFormat from 'intl-messageformat'

/**
 * Formats an i18n message (ICU message syntax).
 * @param key - message key
 * @param values - values of the message placeholders
 * @param locale - locale, e.g. zh-CN, en-US
 * @param messages - messages per locale
 */
export function getI18n(
  key: string,
  values = {},
  locale = 'zh-CN',
  messages: I18nMessages = {},
) {
  const message = getI18nMessage(messages, locale, key)
  if (!message) {
    return ''
  }
  return new IntlMessageFormat(message, locale).format(values)
}
