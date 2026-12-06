import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (count-down); see https://vant-ui.github.io/vant/#/zh-CN/count-down
const meta = {
  componentName: 'VanCountDown',
  title: {
    type: 'i18n',
    'zh-CN': '倒计时',
    'en-US': 'CountDown',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于实时展示倒计时数值，支持毫秒精度。',
    'en-US':
      'Used to display the countdown value in real time, and precision supports milliseconds.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '展示组件',
    'en-US': 'Display Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/count-down',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'time',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '倒计时时长',
            'en-US': 'Total time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '倒计时时长，单位毫秒',
            'en-US': 'Total time, unit milliseconds',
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
        defaultValue: '0',
      },
      {
        name: 'format',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '时间格式',
            'en-US': 'Time format',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '时间格式',
            'en-US': 'Time format',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'autoStart',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否自动开始倒计时',
            'en-US': 'autoStart',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否自动开始倒计时',
            'en-US': 'Whether to auto start count down',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'millisecond',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启毫秒级渲染',
            'en-US': 'millisecond',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启毫秒级渲染',
            'en-US': 'Whether to enable millisecond render',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'zh-CN': '倒计时结束时触发',
            'en-US': 'Emitted when count down finished',
          },
          template:
            "onFinish(extParams) {\n  // Emitted when count down finished\n  console.log('onFinish', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '倒计时变化时触发',
            'en-US': 'Emitted when count down changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when count down changed\n  console.log('onChange', extParams)\n}",
        },
      ],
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
        'zh-CN': '倒计时',
        'en-US': 'CountDown',
      },
      screenshot: './screenshots/count-down.webp',
      schema: {
        componentName: 'VanCountDown',
        props: {},
        children: '倒计时',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
