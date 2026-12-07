import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (divider); see https://element-plus.org/zh-CN/component/divider.html
const meta = {
  componentName: 'ElDivider',
  title: {
    type: 'i18n',
    'zh-CN': '分割线',
    'en-US': 'Divider',
  },
  description: {
    type: 'i18n',
    'zh-CN': '区隔内容的分割线。',
    'en-US': 'The dividing line that separates the content.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Others',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/divider.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分割线方向',
            'en-US': "Divider's direction",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置分割线方向',
            'en-US': "Set divider's direction",
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'horizontal',
                value: 'horizontal',
              },
              {
                title: 'vertical',
                value: 'vertical',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'horizontal',
      },
      {
        name: 'borderStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分隔符样式',
            'en-US': 'The style of divider',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置分隔符样式',
            'en-US': 'Set the style of divider',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'none',
                value: 'none',
              },
              {
                title: 'solid',
                value: 'solid',
              },
              {
                title: 'hidden',
                value: 'hidden',
              },
              {
                title: 'dashed',
                value: 'dashed',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'solid',
      },
      {
        name: 'contentPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义分隔线内容的位置',
            'en-US': 'contentPosition',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义分隔线内容的位置',
            'en-US':
              'The position of the customized content on the divider line',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'center',
                value: 'center',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'center',
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '分割线',
        'en-US': 'Divider',
      },
      screenshot: './screenshots/divider.webp',
      schema: {
        componentName: 'ElDivider',
        props: {},
        children: '分割线',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
