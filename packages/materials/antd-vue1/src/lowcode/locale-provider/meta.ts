import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (locale-provider); see https://1x.antdv.com/components/locale-provider-cn/
const meta = {
  componentName: 'ALocaleProvider',
  title: {
    type: 'i18n',
    'zh-CN': '国际化',
    'en-US': 'LocaleProvider',
  },
  description: {
    type: 'i18n',
    'zh-CN': '为组件内建文案提供统一的国际化支持。',
    'en-US':
      'LocaleProvider provides a uniform localization support for built-in text of components.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Other',
  },
  docUrl: 'https://1x.antdv.com/components/locale-provider-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'locale',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '语言包配置',
            'en-US': 'Language package setting',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '语言包配置，语言包可到 ant-design-vue/lib/locale-provider/ 目录下寻找',
            'en-US':
              'language package setting, you can find the packages in this path: ant-design-vue/lib/locale-provider/',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '国际化',
        'en-US': 'LocaleProvider',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ALocaleProvider',
        children: [
          {
            componentName: 'div',
            props: {},
            children: [
              {
                componentName: 'AButton',
                props: {},
                children: '按钮',
              },
            ],
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
