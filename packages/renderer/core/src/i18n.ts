import type { I18nMessages } from '@cdlab996/lowcode-protocol'
import { getI18nMessage } from '@cdlab996/lowcode-protocol'
import IntlMessageFormat from 'intl-messageformat'

/**
 * The message of `key` in `locale`, formatted with `values` (ICU message
 * syntax); an empty string when there is none.
 */
export function formatMessage(
  messages: I18nMessages | undefined,
  locale: string,
  key: string,
  values: Record<string, unknown> = {},
): string {
  const message = getI18nMessage(messages, locale, key)
  if (!message) return ''
  return new IntlMessageFormat(message, locale).format(values) as string
}
