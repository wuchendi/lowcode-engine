import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (statistic); see https://element-plus.org/zh-CN/component/statistic.html
const meta = {
  componentName: 'ElCountdown',
  title: {
    type: 'i18n',
    'zh-CN': '统计组件 Countdown',
    'en-US': 'Statistic Countdown',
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
            'zh-CN': '目标时间',
            'en-US': 'Target time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '目标时间',
            'en-US': 'target time',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'format',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '格式化倒计时',
            'en-US': 'format',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '格式化倒计时',
            'en-US': 'Formatting the countdown display',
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
            'zh-CN': '倒计时前缀',
            'en-US': 'prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置倒计时前缀',
            'en-US': 'Sets the prefix of a countdown',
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
            'zh-CN': '倒计时的后缀',
            'en-US': 'suffix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置倒计时的后缀',
            'en-US': 'Sets the suffix of a countdown',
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
            'zh-CN': '倒计时标题',
            'en-US': 'Countdown titles',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '倒计时标题',
            'en-US': 'countdown titles',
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
            'zh-CN': '倒计时值的样式',
            'en-US': 'Styles countdown values',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '倒计时值的样式',
            'en-US': 'Styles countdown values',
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
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '时间差改变事件',
            'en-US': 'Time difference change event',
          },
          template:
            "onChange(...args, extParams) {\n  // Time difference change event\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onFinish',
          description: {
            type: 'i18n',
            'zh-CN': '倒计时结束事件',
            'en-US': 'countdown end event',
          },
          template:
            "onFinish(...args, extParams) {\n  // countdown end event\n  console.log('onFinish', ...args)\n}",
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
        'zh-CN': '统计组件 Countdown',
        'en-US': 'Statistic Countdown',
      },
      screenshot: './screenshots/countdown.webp',
      schema: {
        componentName: 'ElCountdown',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
