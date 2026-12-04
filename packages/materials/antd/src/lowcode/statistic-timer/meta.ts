import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (statistic); see https://ant.design/components/statistic-cn
const meta = {
  componentName: 'Statistic.Timer',
  title: '统计数值 Timer',
  group: 'Ant Design 组件',
  category: '数据展示',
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
            'en-US': 'type',
          },
          tip: '计时类型，倒计时或者正计时',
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
            'en-US': 'format',
          },
          tip: '格式化倒计时展示，参考 dayjs',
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
          tip: '设置数值的前缀',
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
          tip: '设置数值的后缀',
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
            'en-US': 'title',
          },
          tip: '数值的标题',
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
            'en-US': 'value',
          },
          tip: 'countdown 模式下为目标时间，countup 模式下为起始时间（毫秒时间戳）',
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
            'en-US': 'valueStyle',
          },
          tip: '设置数值区域的样式',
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
          description: '倒计时完成时触发，指定为 countup 时此属性不生效',
          template:
            "onFinish(...args) {\n  // 倒计时完成时触发，指定为 countup 时此属性不生效\n  console.log('onFinish', ...args)\n}",
        },
        {
          name: 'onChange',
          description: '倒计时时间变化时触发',
          template:
            "onChange(...args) {\n  // 倒计时时间变化时触发\n  console.log('onChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '统计数值 Timer',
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
