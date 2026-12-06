import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (statistic); see https://element-plus.org/zh-CN/component/statistic.html
const meta = {
  componentName: 'ElStatistic',
  title: {
    type: 'i18n',
    'zh-CN': '统计组件',
    'en-US': 'Statistic',
  },
  description: {
    type: 'i18n',
    'zh-CN': '显示统计数据。',
    'en-US': 'Display statistics.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/statistic.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数字内容',
            'en-US': 'Numerical content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数字内容',
            'en-US': 'Numerical content',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'decimalSeparator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '小数点符号',
            'en-US': 'The decimal point',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置小数点符号',
            'en-US': 'Setting the decimal point',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: '.',
      },
      {
        name: 'formatter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义数字格式化',
            'en-US': 'Custom numerical presentation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义数字格式化',
            'en-US': 'Custom numerical presentation',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'groupSeparator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '千分位标识符',
            'en-US': 'The thousandth identifier',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置千分位标识符',
            'en-US': 'Sets the thousandth identifier',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'precision',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数字精度',
            'en-US': 'Numerical precision',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数字精度',
            'en-US': 'numerical precision',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'prefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数字的前缀',
            'en-US': 'prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置数字的前缀',
            'en-US': 'Sets the prefix of a number',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'suffix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数字的后缀',
            'en-US': 'suffix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置数字的后缀',
            'en-US': 'Sets the suffix of a number',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数字标题',
            'en-US': 'Numeric titles',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数字标题',
            'en-US': 'Numeric titles',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'valueStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数字样式',
            'en-US': 'Styles numeric values',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数字样式',
            'en-US': 'Styles numeric values',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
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
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '统计组件',
        'en-US': 'Statistic',
      },
      screenshot: './screenshots/statistic.webp',
      schema: {
        componentName: 'ElStatistic',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
