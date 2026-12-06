import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (statistic); see https://ant.design/components/statistic-cn
const meta = {
  componentName: 'Statistic',
  title: {
    type: 'i18n',
    'zh-CN': '统计数值',
    'en-US': 'Statistic',
  },
  description: {
    type: 'i18n',
    'zh-CN': '展示统计数值。',
    'en-US': 'Display statistic number.',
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
  docUrl: 'https://ant.design/components/statistic-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'decimalSeparator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '小数点',
            'en-US': 'The decimal separator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置小数点',
            'en-US': 'The decimal separator',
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
            'en-US': 'Customize value display logic',
          },
        },
        setter: [
          {
            componentName: 'FunctionSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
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
            'en-US': 'Group separator',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数值是否加载中',
            'en-US': 'Loading status of Statistic',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数值是否加载中',
            'en-US': 'Loading status of Statistic',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'precision',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数值精度',
            'en-US': 'precision',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数值精度',
            'en-US': 'The precision of input value',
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
            'en-US': 'prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置数值的前缀',
            'en-US': 'The prefix node of value',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'suffix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数值的后缀',
            'en-US': 'suffix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置数值的后缀',
            'en-US': 'The suffix node of value',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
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
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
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
        componentName: 'Statistic',
        props: {
          title: '用户数',
          value: 1128,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
