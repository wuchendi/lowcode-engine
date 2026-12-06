import parseProps from '../../src/transducers/parse-props'

const fieldOf = (description: unknown) => {
  const { configure } = parseProps({
    componentName: 'Button',
    props: [{ name: 'size', propType: 'string', description }],
  } as any)
  return (configure.props as any[])[0]
}

describe('parse-props titles', () => {
  it('builds the title from a plain-string description', () => {
    expect(fieldOf('按钮的尺寸大小设置项').title).toEqual({
      label: { type: 'i18n', 'en-US': 'size', 'zh-CN': '按钮的尺寸大小设置项' },
      tip: 'size | 按钮的尺寸大小设置项',
    })
    expect(fieldOf(undefined).title).toEqual({
      label: { type: 'i18n', 'en-US': 'size', 'zh-CN': 'size' },
      tip: undefined,
    })
  })

  it('builds an i18n title from an i18n description', () => {
    expect(
      fieldOf({ type: 'i18n', 'zh-CN': '尺寸', 'en-US': 'Button size' }).title,
    ).toEqual({
      label: { type: 'i18n', 'en-US': 'size', 'zh-CN': '尺寸' },
      tip: {
        type: 'i18n',
        'zh-CN': 'size | 尺寸',
        'en-US': 'size | Button size',
      },
    })
  })

  it('keeps the locales an i18n description has', () => {
    expect(fieldOf({ type: 'i18n', 'en-US': 'Button size' }).title).toEqual({
      label: { type: 'i18n', 'en-US': 'size', 'zh-CN': 'size' },
      tip: { type: 'i18n', 'en-US': 'size | Button size' },
    })
  })
})
