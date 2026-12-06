import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (notice-bar); see https://vant-ui.github.io/vant/#/zh-CN/notice-bar
const meta = {
  componentName: 'VanNoticeBar',
  title: {
    type: 'i18n',
    'zh-CN': '通知栏',
    'en-US': 'NoticeBar',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于循环播放展示一组消息通知。',
    'en-US':
      'Used to display a group of message notifications in a continuons loop.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/notice-bar',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'mode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '通知栏模式',
            'en-US': 'Mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '通知栏模式，可选值为 closeable link',
            'en-US': 'Mode, can be set to closeable link',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'closeable',
                value: 'closeable',
              },
              {
                title: 'link',
                value: 'link',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'text',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '通知文本内容',
            'en-US': 'Notice text content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '通知文本内容',
            'en-US': 'Notice text content',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '通知文本颜色',
            'en-US': 'Text color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '通知文本颜色',
            'en-US': 'Text color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#ed6a0c',
      },
      {
        name: 'background',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滚动条背景',
            'en-US': 'Background color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滚动条背景',
            'en-US': 'Background color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#fffbe8',
      },
      {
        name: 'leftIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '左侧图标名称或图片链接',
            'en-US': 'Left Icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧图标名称或图片链接，等同于 Icon 组件的 name 属性',
            'en-US': 'Left Icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'delay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '动画延迟时间',
            'en-US': 'Animation delay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '动画延迟时间 (s)',
            'en-US': 'Animation delay (s)',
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
        defaultValue: '1',
      },
      {
        name: 'speed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滚动速率',
            'en-US': 'Scroll speed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滚动速率 (px/s)',
            'en-US': 'Scroll speed (px/s)',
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
        defaultValue: '60',
      },
      {
        name: 'scrollable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启滚动播放',
            'en-US': 'Whether to scroll content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启滚动播放，内容长度溢出时默认开启',
            'en-US': 'Whether to scroll content',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'wrapable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启文本换行',
            'en-US': 'wrapable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启文本换行，只在禁用滚动时生效',
            'en-US': 'Whether to enable text wrap',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'left-icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'left-icon',
            'en-US': 'Custom left icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'left-icon',
            'en-US': 'Custom left icon',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'right-icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'right-icon',
            'en-US': 'Custom right icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'right-icon',
            'en-US': 'Custom right icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
              component: 'VanIcon',
              nameProp: 'name',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击通知栏时触发',
            'en-US': 'Emitted when NoticeBar is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when NoticeBar is clicked\n  console.log('onClick', extParams)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭通知栏时触发',
            'en-US': 'Emitted when NoticeBar is closed',
          },
          template:
            "onClose(extParams) {\n  // Emitted when NoticeBar is closed\n  console.log('onClose', extParams)\n}",
        },
        {
          name: 'onReplay',
          description: {
            type: 'i18n',
            'zh-CN': '每当滚动栏重新开始滚动时触发',
            'en-US': 'Emitted when NoticeBar is replayed',
          },
          template:
            "onReplay(extParams) {\n  // Emitted when NoticeBar is replayed\n  console.log('onReplay', extParams)\n}",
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
        'zh-CN': '通知栏',
        'en-US': 'NoticeBar',
      },
      screenshot: './screenshots/notice-bar.webp',
      schema: {
        componentName: 'VanNoticeBar',
        props: {
          text: '通知栏',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
