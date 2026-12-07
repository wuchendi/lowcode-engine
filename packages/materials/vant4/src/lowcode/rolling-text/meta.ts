import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (rolling-text); see https://vant-ui.github.io/vant/#/zh-CN/rolling-text
const meta = {
  componentName: 'VanRollingText',
  title: {
    type: 'i18n',
    'zh-CN': '翻滚文本',
    'en-US': 'RollingText',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '文本翻滚动效，可以翻滚数字和其他类型文本。请升级 vant 到 >= 4.6.0 版本来使用该组件。',
    'en-US':
      'Rolling text animation, which can roll numbers and other types of text. Please upgrade vant to >= v4.6.0 before using this component.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/rolling-text',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'startNum',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '起始数值',
            'en-US': 'Start number',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '起始数值',
            'en-US': 'Start number',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'targetNum',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '目标数值',
            'en-US': 'Target number',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '目标数值',
            'en-US': 'Target number',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'textList',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '内容数组',
            'en-US': 'Text array',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '内容数组，用于翻转非数字内容',
            'en-US': 'Text array',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'duration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画时长',
            'en-US': 'Duration of the animation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画时长，单位为秒',
            'en-US': 'Duration of the animation, in seconds',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 2,
      },
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文本翻滚方向',
            'en-US': 'direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文本翻滚方向，值为 down 和 up',
            'en-US':
              'Rolling direction of the text, with down and up as the values',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'down',
      },
      {
        name: 'autoStart',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否自动开始动画',
            'en-US': 'autoStart',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否自动开始动画',
            'en-US': 'Whether to start the animation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'stopOrder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '各个数位动画停止先后顺序',
            'en-US': 'stopOrder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '各个数位动画停止先后顺序，值为 ltr 和 rtl',
            'en-US':
              'Order of stopping the animation of each digit, with ltr and rtl as the values',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'ltr',
      },
      {
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数字高度',
            'en-US': 'Height of digit',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数字高度，单位为 px',
            'en-US': 'Height of digit, px as unit',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 40,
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
        'zh-CN': '翻滚文本',
        'en-US': 'RollingText',
      },
      screenshot: './screenshots/rolling-text.webp',
      schema: {
        componentName: 'VanRollingText',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
