import { describe, expect, it } from 'vitest'
import { getI18nMessage, isI18nData } from '../src'

const messages = {
  'zh-CN': { hello: '你好' },
  'en-US': { hello: 'Hello' },
}

describe('getI18nMessage', () => {
  it('finds the message of a locale', () => {
    expect(getI18nMessage(messages, 'zh-CN', 'hello')).toBe('你好')
    expect(getI18nMessage(messages, 'en-US', 'hello')).toBe('Hello')
  })

  it('is undefined without a message', () => {
    expect(getI18nMessage(messages, 'en-US', 'missing')).toBeUndefined()
    expect(getI18nMessage(messages, 'fr-FR', 'hello')).toBeUndefined()
    expect(getI18nMessage(undefined, 'en-US', 'hello')).toBeUndefined()
  })
})

describe('isI18nData', () => {
  it('is true for i18n values only', () => {
    expect(isI18nData({ type: 'i18n', key: 'hello' })).toBe(true)
    expect(isI18nData({ type: 'JSExpression', value: 'a' })).toBe(false)
    expect(isI18nData('hello')).toBe(false)
  })
})
