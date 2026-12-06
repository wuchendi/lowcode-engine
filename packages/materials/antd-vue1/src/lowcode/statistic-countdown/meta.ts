import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (statistic); see https://1x.antdv.com/components/statistic-cn/
const meta = {
  componentName: 'AStatisticCountdown',
  title: {
    type: 'i18n',
    'zh-CN': '统计数值 Countdown',
    'en-US': 'Statistic Countdown',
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
        name: 'format',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '格式化倒计时展示',
            'en-US': 'Format as moment',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '格式化倒计时展示，参考 moment',
            'en-US': 'Format as moment',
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
            'en-US': 'Target countdown time',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数值内容',
            'en-US': 'Set target countdown time',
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
      events: [
        {
          name: 'onFinish',
          description: {
            type: 'i18n',
            'zh-CN': '倒计时完成时触发',
            'en-US': "Trigger when time's up",
          },
          template:
            "onFinish(extParams) {\n  // Trigger when time's up\n  console.log('onFinish', extParams)\n}",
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
        'zh-CN': '统计数值 Countdown',
        'en-US': 'Statistic Countdown',
      },
      screenshot: './screenshots/statistic-countdown.webp',
      schema: {
        componentName: 'AStatisticCountdown',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
