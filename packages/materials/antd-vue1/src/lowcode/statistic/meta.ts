import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (statistic); see https://1x.antdv.com/components/statistic-cn/
const meta = {
  componentName: 'AStatistic',
  title: {
    type: 'i18n',
    'zh-CN': '统计数值',
    'en-US': 'Statistic',
  },
  description: {
    type: 'i18n',
    'zh-CN': '展示统计数值。',
    'en-US':
      'Statistics can be used to represent people or objects. It supports images, ‘Icon’s, or letters.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
  docUrl: 'https://1x.antdv.com/components/statistic-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'decimalSeparator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '小数点',
            'en-US': 'Decimal separator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置小数点',
            'en-US': 'decimal separator',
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
            'zh-CN': '自定义数值展示',
            'en-US': 'Customize value display logic',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义数值展示',
            'en-US': 'customize value display logic',
          },
        },
        setter: [
          {
            componentName: 'JsonSetter',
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
            'en-US': 'Group separator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置千分位标识符',
            'en-US': 'group separator',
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
            'zh-CN': '数值精度',
            'en-US': 'Precision of input value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数值精度',
            'en-US': 'precision of input value',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'prefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数值的前缀',
            'en-US': 'Prefix node of value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置数值的前缀',
            'en-US': 'prefix node of value',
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
            'zh-CN': '数值的后缀',
            'en-US': 'Suffix node of value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置数值的后缀',
            'en-US': 'suffix node of value',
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
            'zh-CN': '数值的标题',
            'en-US': 'Display title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数值的标题',
            'en-US': 'Display title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数值内容',
            'en-US': 'Display value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数值内容',
            'en-US': 'Display value',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'valueStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数值的样式',
            'en-US': 'Value css style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置数值的样式',
            'en-US': 'Set value css style',
          },
        },
        setter: 'StringSetter',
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
        'zh-CN': '统计数值',
        'en-US': 'Statistic',
      },
      screenshot: './screenshots/statistic.webp',
      schema: {
        componentName: 'AStatistic',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
