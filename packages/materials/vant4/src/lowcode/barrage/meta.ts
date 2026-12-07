import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (barrage); see https://vant-ui.github.io/vant/#/zh-CN/barrage
const meta = {
  componentName: 'VanBarrage',
  title: {
    type: 'i18n',
    'zh-CN': '弹幕',
    'en-US': 'Barrage',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '实现观看视频时弹出的评论性字幕功能。请升级 vant 到 >= 4.4.0 版本来使用该组件。',
    'en-US':
      'To realize the critical subtitle function when watching the video. Please upgrade vant to >= v4.4.0 before using this component.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈组件',
    'en-US': 'Action Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/barrage',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹幕数据',
            'en-US': 'Barrage data',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹幕数据',
            'en-US': 'Barrage data',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'autoPlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否自动播放弹幕',
            'en-US': 'autoPlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否自动播放弹幕',
            'en-US': 'Whether to play the bullet screen automatically',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'rows',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹幕文字行数',
            'en-US': 'rows',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹幕文字行数',
            'en-US': 'The number of lines of text',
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
        defaultValue: '4',
      },
      {
        name: 'top',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹幕文字区域顶部间距',
            'en-US': 'top',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹幕文字区域顶部间距，单位 px',
            'en-US': 'Spacing between the top of the barrage area, unit px',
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
        defaultValue: '10',
      },
      {
        name: 'duration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹幕文字滑过容器的时间',
            'en-US': 'Text animation duration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹幕文字滑过容器的时间，单位 ms',
            'en-US': 'Text animation duration, unit ms',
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
        defaultValue: '4000',
      },
      {
        name: 'delay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹幕动画延时',
            'en-US': 'Barrage animation delay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹幕动画延时，单位 ms',
            'en-US': 'Barrage animation delay, unit ms',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 300,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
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
        'zh-CN': '弹幕',
        'en-US': 'Barrage',
      },
      screenshot: './screenshots/barrage.webp',
      schema: {
        componentName: 'VanBarrage',
        props: {},
        children: '弹幕',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
