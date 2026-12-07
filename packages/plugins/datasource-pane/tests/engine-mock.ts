/** The engine's `createIntl`, enough for the pane's locale module. */
export const state = { locale: 'zh-CN' }

export const common = {
  utils: {
    createIntl: (messages: Record<string, Record<string, string>>) => ({
      intl: (key: string, params: Record<string, unknown> = {}) =>
        (messages[state.locale][key] ?? `##intl@${key}##`).replace(
          /\{(\w+)\}/g,
          (_, name: string) => String(params[name]),
        ),
      intlNode: () => null,
      getLocale: () => state.locale,
      setLocale: (locale: string) => {
        state.locale = locale
      },
    }),
  },
}
