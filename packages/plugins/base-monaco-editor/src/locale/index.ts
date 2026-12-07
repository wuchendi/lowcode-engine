import enUS from './en-US.json'
import zhCN from './zh-CN.json'

const messages: Record<string, typeof zhCN> = {
  'en-US': enUS,
  'zh-CN': zhCN,
}

/**
 * The designer language, stored by the engine under `lowcode-config`. The
 * package does not depend on the engine, and the designer reloads the page
 * when the language changes, so it is read once.
 */
function designerLocale(): string {
  try {
    const config = JSON.parse(
      window.localStorage.getItem('lowcode-config') || '',
    )
    if (typeof config?.locale === 'string') {
      return config.locale.replace('_', '-')
    }
  } catch {}
  return 'zh-CN'
}

const current = messages[designerLocale()] || zhCN

export function intl(key: keyof typeof zhCN): string {
  return current[key]
}
