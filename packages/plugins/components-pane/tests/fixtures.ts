/** The locale the mocked engine resolves i18n data for. */
export const engineLocale = { current: 'zh-CN' }

/** A fresh i18n object on every call: metas never share instances. */
export const i18n = (zh: string, en: string) => ({
  type: 'i18n',
  'zh-CN': zh,
  'en-US': en,
})

/**
 * Assets whose texts are i18n objects. The components are listed in the
 * reverse of the sort lists so that ordering must come from those lists.
 */
export function i18nAssets() {
  return {
    sort: {
      groupList: [i18n('精选组件', 'Featured'), i18n('原子组件', 'Atomic')],
      categoryList: [i18n('通用', 'General'), i18n('表单', 'Form')],
    },
    components: [
      {
        componentName: 'Text',
        title: i18n('文本', 'Text'),
        group: i18n('原子组件', 'Atomic'),
        category: i18n('通用', 'General'),
        snippets: [{ schema: { componentName: 'Text' } }],
      },
      {
        componentName: 'Input',
        title: i18n('输入框', 'Input box'),
        group: i18n('精选组件', 'Featured'),
        category: i18n('表单', 'Form'),
        snippets: [
          {
            title: i18n('输入框', 'Input box'),
            schema: { componentName: 'Input' },
          },
        ],
      },
      {
        componentName: 'Button',
        title: i18n('按钮', 'Button'),
        group: i18n('精选组件', 'Featured'),
        category: i18n('通用', 'General'),
        snippets: [
          {
            title: i18n('主按钮', 'Primary button'),
            schema: { componentName: 'Button', props: { type: 'primary' } },
          },
          { schema: { componentName: 'Button' } },
        ],
      },
    ],
  }
}

/** The same assets with plain-string texts. */
export function plainAssets() {
  return {
    sort: {
      groupList: ['Featured', 'Atomic'],
      categoryList: ['General', 'Form'],
    },
    components: [
      {
        componentName: 'Text',
        title: 'Text',
        group: 'Atomic',
        category: 'General',
        snippets: [{ schema: { componentName: 'Text' } }],
      },
      {
        componentName: 'Input',
        title: 'Input box',
        group: 'Featured',
        category: 'Form',
        snippets: [{ title: 'Input box', schema: { componentName: 'Input' } }],
      },
      {
        componentName: 'Button',
        title: 'Button',
        group: 'Featured',
        category: 'General',
        snippets: [
          {
            title: 'Primary button',
            schema: { componentName: 'Button', props: { type: 'primary' } },
          },
          { schema: { componentName: 'Button' } },
        ],
      },
    ],
  }
}

/** The engine module: `intl` resolves i18n data for `engineLocale`. */
export function engineMock() {
  return {
    common: {
      utils: {
        intl: (data: any) =>
          data && typeof data === 'object' && data.type === 'i18n'
            ? (data[engineLocale.current] ?? data['zh-CN'])
            : data,
        getLocale: () => engineLocale.current,
      },
    },
  }
}
