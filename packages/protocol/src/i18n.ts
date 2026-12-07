/** Messages per locale: `{ 'zh-CN': { key: 'message' } }`. */
export type I18nMessages = {
  [locale: string]: Record<string, string>
}

/** The message of `key` in `locale`, `undefined` if there is none. */
export function getI18nMessage(
  messages: I18nMessages | undefined,
  locale: string,
  key: string,
): string | undefined {
  return messages?.[locale]?.[key] || undefined
}
