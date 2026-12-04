import { common } from '@cdlab996/lowcode-engine'
import enUS from './en-US.json'
import zhCN from './zh-CN.json'

const { intl, intlNode, getLocale, setLocale } = common.utils.createIntl({
  'en-US': enUS,
  'zh-CN': zhCN,
})

export { getLocale, intl, intlNode, setLocale }
