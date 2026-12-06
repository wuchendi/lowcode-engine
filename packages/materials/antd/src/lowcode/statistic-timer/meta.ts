import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (statistic); see https://ant.design/components/statistic-cn
const meta = {
  componentName: 'Statistic.Timer',
  title: {
    type: 'i18n',
    'zh-CN': '统计数值 Timer',
    'en-US': 'Statistic Timer',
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
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '计时类型',
            'en-US': 'Timer direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '计时类型，倒计时或者正计时',
            'en-US': 'Timer direction, count down or count up',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'countdown',
                value: 'countdown',
              },
              {
                title: 'countup',
                value: 'countup',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'format',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '格式化倒计时展示',
            'en-US': 'Format as dayjs',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '格式化倒计时展示，参考 dayjs',
            'en-US': 'Format as dayjs',
          },
        },
        setter: 'StringSetter',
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
            'zh-CN': 'value',
            'en-US': 'Target time for countdown',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'countdown 模式下为目标时间，countup 模式下为起始时间（毫秒时间戳）',
            'en-US':
              'Target time for countdown, or start time for countup (timestamp in ms)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'valueStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数值区域的样式',
            'en-US': 'Value section style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置数值区域的样式',
            'en-US': 'Set value section style',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onFinish',
          description: {
            type: 'i18n',
            'zh-CN': '倒计时完成时触发，指定为 countup 时此属性不生效',
            'en-US':
              "Trigger when time's up, only called when type is countdown",
          },
          template:
            "onFinish(...args) {\n  // Trigger when time's up, only called when type is countdown\n  console.log('onFinish', ...args)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '倒计时时间变化时触发',
            'en-US': "Trigger when time's changing",
          },
          template:
            "onChange(...args) {\n  // Trigger when time's changing\n  console.log('onChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '统计数值 Timer',
        'en-US': 'Statistic Timer',
      },
      screenshot: './screenshots/statistic-timer.webp',
      schema: {
        componentName: 'Statistic.Timer',
        props: {
          title: '倒计时',
          type: 'countdown',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
